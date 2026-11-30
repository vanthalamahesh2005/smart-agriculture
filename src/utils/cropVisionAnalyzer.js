// Real Client-Side Crop & Leaf Disease Analyzer using TensorFlow.js (MobileNet) + HSV Pixel Pathology

let mobilenetModelPromise = null;

/**
 * Lazy-loads TensorFlow.js and MobileNet v2 once and caches the model instance.
 */
export async function loadVisionModel() {
  if (!mobilenetModelPromise) {
    mobilenetModelPromise = (async () => {
      const tf = await import('@tensorflow/tfjs');
      await tf.ready();
      const mobilenet = await import('@tensorflow-models/mobilenet');
      return await mobilenet.load({ version: 2, alpha: 1.0 });
    })();
  }
  return mobilenetModelPromise;
}

// Known crop pest / insect classes in ImageNet-1000
const PEST_KEYWORDS = [
  'caterpillar', 'monarch', 'cabbage butterfly', 'sulphur butterfly', 'lycaenid',
  'weevil', 'beetle', 'ladybug', 'leafhopper', 'grasshopper', 'cricket', 'mantis',
  'walking stick', 'cicada', 'lacewing', 'dragonfly', 'fly', 'moth', 'bug'
];

// Known non-crop / unrelated object keywords from ImageNet-1000
const INVALID_OBJECT_KEYWORDS = [
  'bear', 'dog', 'cat', 'retriever', 'terrier', 'poodle', 'spaniel', 'shepherd', 'husky',
  'pug', 'beagle', 'lion', 'tiger', 'leopard', 'cheetah', 'wolf', 'fox', 'deer', 'elk',
  'horse', 'zebra', 'cow', 'ox', 'bull', 'sheep', 'goat', 'pig', 'boar', 'elephant',
  'monkey', 'ape', 'gorilla', 'chimpanzee', 'bird', 'eagle', 'owl', 'duck', 'goose',
  'chicken', 'hen', 'rooster', 'parrot', 'peacock', 'penguin', 'swan', 'fish', 'shark',
  'whale', 'dolphin', 'turtle', 'frog', 'snake', 'lizard', 'crocodile', 'spider',
  'person', 'man', 'woman', 'boy', 'girl', 'face', 'suit', 'shirt', 'jean', 'dress',
  'shoe', 'sneaker', 'sunglasses', 'hat', 'helmet', 'jersey',
  'car', 'sedan', 'convertible', 'limousine', 'cab', 'taxi', 'truck', 'pickup', 'van',
  'bus', 'train', 'locomotive', 'bicycle', 'motorcycle', 'scooter', 'airplane', 'airliner',
  'boat', 'ship', 'yacht', 'canoe', 'tractor',
  'laptop', 'computer', 'keyboard', 'mouse', 'monitor', 'screen', 'phone', 'cellular',
  'television', 'camera', 'watch', 'clock', 'chair', 'couch', 'sofa', 'table', 'desk',
  'bed', 'lamp', 'bottle', 'cup', 'mug', 'plate', 'bowl', 'fork', 'spoon', 'knife',
  'building', 'house', 'church', 'castle', 'bridge', 'street', 'highway', 'book'
];

// Known plant, crop, leaf, fruit, and vegetation keywords from ImageNet-1000
const PLANT_CROP_KEYWORDS = [
  { keyword: 'corn', crop: 'Maize / Corn' },
  { keyword: 'ear', crop: 'Maize / Paddy Grain' },
  { keyword: 'bell pepper', crop: 'Chilli / Bell Pepper' },
  { keyword: 'cucumber', crop: 'Cucumber / Gourd' },
  { keyword: 'zucchini', crop: 'Zucchini / Squash' },
  { keyword: 'squash', crop: 'Squash / Pumpkin' },
  { keyword: 'head cabbage', crop: 'Cabbage' },
  { keyword: 'broccoli', crop: 'Broccoli' },
  { keyword: 'cauliflower', crop: 'Cauliflower' },
  { keyword: 'artichoke', crop: 'Artichoke / Leafy Crop' },
  { keyword: 'cardoon', crop: 'Leafy Crop' },
  { keyword: 'strawberry', crop: 'Strawberry' },
  { keyword: 'orange', crop: 'Citrus / Orange' },
  { keyword: 'lemon', crop: 'Citrus / Lemon' },
  { keyword: 'banana', crop: 'Banana' },
  { keyword: 'pineapple', crop: 'Pineapple' },
  { keyword: 'pomegranate', crop: 'Pomegranate' },
  { keyword: 'fig', crop: 'Fig' },
  { keyword: 'rapeseed', crop: 'Mustard / Rapeseed' },
  { keyword: 'daisy', crop: 'Flowering Crop' },
  { keyword: 'sunflower', crop: 'Sunflower' },
  { keyword: 'hay', crop: 'Paddy / Grain Stalks' },
  { keyword: 'pot', crop: 'Potted Plant / Crop' },
  { keyword: 'greenhouse', crop: 'Greenhouse Crop' },
  { keyword: 'leaf', crop: 'Crop Leaf' },
  { keyword: 'plant', crop: 'Crop Foliage' },
  { keyword: 'vine', crop: 'Vine Crop' },
  { keyword: 'tree', crop: 'Orchard / Tree Crop' },
  { keyword: 'mushroom', crop: 'Mushroom / Fungi' },
  { keyword: 'buckeye', crop: 'Leafy Crop' },
  { keyword: 'acorn', crop: 'Orchard Crop' },
  { keyword: 'hip', crop: 'Tomato / Rosehip Foliage' },
];

/**
 * Converts RGB [0-255] to HSV (H: 0-360, S: 0-1, V: 0-1).
 */
function rgbToHsv(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : d / max;
  return { h, s, v: max };
}

/**
 * Analyzes actual pixel RGB/HSV distribution on an offscreen canvas
 * to measure healthy chlorophyll vs. chlorosis, necrotic lesions, and powdery mildew.
 */
function analyzeLeafPixels(imgElement) {
  const canvas = document.createElement('canvas');
  const size = 160;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(imgElement, 0, 0, size, size);

  const { data } = ctx.getImageData(0, 0, size, size);
  const totalPixels = size * size;

  let greenCount = 0;
  let yellowCount = 0;
  let brownCount = 0;
  let whiteSpotCount = 0;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const { h, s, v } = rgbToHsv(r, g, b);

    // Healthy chlorophyll green
    if (h >= 65 && h <= 165 && s >= 0.18 && v >= 0.15) {
      greenCount++;
    }
    // Yellowing / chlorosis
    else if (h >= 36 && h < 65 && s >= 0.25 && v >= 0.25) {
      yellowCount++;
    }
    // Brown / dark necrotic spots / rust
    else if (h >= 5 && h < 36 && s >= 0.22 && v >= 0.10 && v <= 0.65) {
      brownCount++;
    }
    // Powdery white / ash lesions
    else if (s < 0.14 && v > 0.78) {
      whiteSpotCount++;
    }
  }

  const greenRatio = greenCount / totalPixels;
  const yellowRatio = yellowCount / totalPixels;
  const brownRatio = brownCount / totalPixels;
  const whiteRatio = whiteSpotCount / totalPixels;
  const foliageTotal = greenRatio + yellowRatio + brownRatio;

  return {
    greenRatio,
    yellowRatio,
    brownRatio,
    whiteRatio,
    foliageTotal
  };
}

/**
 * Runs TensorFlow.js MobileNet classification + leaf pathology analysis on an HTMLImageElement.
 */
export async function analyzeCropImage(imgElement) {
  const model = await loadVisionModel();
  const predictions = await model.classify(imgElement, 5);

  if (!predictions || predictions.length === 0) {
    return {
      isValidCrop: false,
      errorType: 'LOW_CONFIDENCE',
      message: 'Unable to classify this image. Please upload a clearer, well-lit crop leaf photo.',
      predictions: []
    };
  }

  const top = predictions[0];
  const topLabel = top.className.toLowerCase();
  const topConfidence = +(top.probability * 100).toFixed(1);

  // Check if MobileNet detected a clearly non-plant object (animal, human, vehicle, etc.)
  const isInvalidObject = INVALID_OBJECT_KEYWORDS.some((kw) =>
    topLabel.includes(kw)
  );

  // Check if any top-3 predictions match known plant/crop classes
  let matchedCrop = null;
  let matchedPlantPrediction = null;
  for (const pred of predictions.slice(0, 3)) {
    const label = pred.className.toLowerCase();
    const found = PLANT_CROP_KEYWORDS.find((p) => label.includes(p.keyword));
    if (found) {
      matchedCrop = found.crop;
      matchedPlantPrediction = pred;
      break;
    }
  }

  // Run real pixel foliage analysis
  let pixelStats;
  try {
    pixelStats = analyzeLeafPixels(imgElement);
  } catch {
    return {
      isValidCrop: false,
      errorType: 'UNSUPPORTED_IMAGE',
      message: 'Unsupported or CORS-restricted image format. Please upload a local JPG, PNG, or WebP leaf photo.',
      predictions
    };
  }

  // Check if MobileNet detected a crop pest / insect on foliage
  const matchedPestPred = predictions.slice(0, 3).find((pred) =>
    PEST_KEYWORDS.some((kw) => pred.className.toLowerCase().includes(kw))
  );

  // Reject if MobileNet identified an animal, human, vehicle, or unrelated object
  if (isInvalidObject && !matchedPlantPrediction && !matchedPestPred) {
    return {
      isValidCrop: false,
      errorType: 'INVALID_OBJECT',
      message: 'Invalid Image. Please upload a valid crop leaf photo.',
      detectedLabel: top.className,
      confidence: topConfidence,
      predictions
    };
  }

  // Reject if image has neither plant/pest classification nor sufficient green/leaf foliage pixels
  if (!matchedCrop && !matchedPestPred && pixelStats.greenRatio < 0.22) {
    return {
      isValidCrop: false,
      errorType: 'NOT_A_LEAF',
      message: 'Invalid Image. Please upload a valid crop leaf photo.',
      detectedLabel: top.className,
      confidence: topConfidence,
      predictions
    };
  }

  // Low-confidence guard when neither model nor foliage signal is clear
  if (topConfidence < 20 && pixelStats.foliageTotal < 0.25) {
    return {
      isValidCrop: false,
      errorType: 'LOW_CONFIDENCE',
      message: 'Low confidence prediction. Please upload a sharper, close-up photo of a single crop leaf.',
      detectedLabel: top.className,
      confidence: topConfidence,
      predictions
    };
  }

  // If a crop pest was detected on plant foliage
  if (matchedPestPred && pixelStats.foliageTotal >= 0.12) {
    const pestConfidence = +(matchedPestPred.probability * 100).toFixed(1);
    return {
      isValidCrop: true,
      isHealthy: false,
      isPest: true,
      cropName: matchedCrop || 'Crop Foliage',
      diseaseName: `Pest Attack: ${matchedPestPred.className.split(',')[0]}`,
      severity: pestConfidence >= 50 ? 'High Risk (Active Pest)' : 'Moderate Pest Risk',
      symptoms: 'Visible pest presence, leaf chewing / scraping marks, or sap-sucking damage on crop foliage.',
      causes: `Infestation by ${matchedPestPred.className.split(',')[0]} favored by warm weather, dense canopy, or lack of natural predators.`,
      organicTreatment: 'Spray 5% Neem Seed Kernel Extract (NSKE) or Bacillus thuringiensis (Bt) @ 2g/Litre water; install pheromone/sticky traps.',
      chemicalTreatment: 'Apply Emamectin benzoate 5% SG @ 0.4g/Litre or Chlorantraniliprole 18.5% SC @ 0.4ml/Litre as advised by an agricultural officer.',
      prevention: 'Install pheromone traps @ 5/acre, remove egg masses manually, and encourage beneficial predators.',
      confidence: pestConfidence,
      healthScore: 52,
      pixelStats,
      predictions
    };
  }

  // Valid crop / plant leaf confirmed!
  const cropName = matchedCrop || 'Crop Foliage (Plant Leaf)';
  const modelConfidence = matchedPlantPrediction
    ? +(matchedPlantPrediction.probability * 100).toFixed(1)
    : topConfidence;

  // Compute real lesion ratio relative to foliage pixels
  const leafBase = Math.max(0.15, pixelStats.foliageTotal);
  const lesionRatio =
    (pixelStats.brownRatio + pixelStats.yellowRatio * 0.85 + pixelStats.whiteRatio * 0.4) /
    leafBase;

  const healthScore = Math.max(18, Math.min(98, Math.round(100 - lesionRatio * 115)));

  // Healthy vs. Diseased threshold based on actual pixel lesion ratio
  if (lesionRatio < 0.16 && pixelStats.greenRatio >= 0.22) {
    return {
      isValidCrop: true,
      isHealthy: true,
      cropName,
      status: 'Healthy',
      message: 'No visible disease detected.',
      confidence: modelConfidence,
      healthScore,
      pixelStats,
      predictions
    };
  }

  // Diseased: determine pathology profile from actual dominant lesion color signature
  let diseaseProfile;
  if (pixelStats.brownRatio >= pixelStats.yellowRatio && pixelStats.brownRatio >= pixelStats.whiteRatio * 0.5) {
    diseaseProfile = {
      diseaseName: 'Leaf Blight / Necrotic Brown Spot',
      symptoms: 'Irregular brown-to-dark necrotic lesions and dry margins detected across the leaf lamina.',
      causes: 'Fungal pathogens (e.g., Alternaria, Helminthosporium, or Magnaporthe) triggered by high humidity, rain splash, or leaf wetness.',
      organicTreatment: 'Spray 5% Neem Seed Kernel Extract (NSKE) or Pseudomonas fluorescens @ 10g/Litre water at 7-day intervals.',
      chemicalTreatment: 'Apply Mancozeb 75% WP @ 2.5g/Litre or Tricyclazole 75% WP @ 0.6g/Litre (for rice blast) as advised by an agricultural officer.',
      prevention: 'Avoid overhead irrigation, remove severely infected lower leaves, and maintain balanced N-P-K fertilization.'
    };
  } else if (pixelStats.yellowRatio > pixelStats.brownRatio) {
    diseaseProfile = {
      diseaseName: 'Leaf Chlorosis / Yellow Rust & Mosaic Stress',
      symptoms: 'Noticeable yellowing (chlorosis) across interveinal tissue and leaf blades indicating chlorophyll breakdown.',
      causes: 'Possible fungal rust, viral mosaic transmitted by sucking pests (whiteflies/aphids), or nitrogen/iron deficiency.',
      organicTreatment: 'Spray fermented buttermilk or Neem oil (Azadirachtin 1500 ppm @ 3ml/Litre) to control sucking vectors and boost immunity.',
      chemicalTreatment: 'If rust pustules are present, apply Propiconazole 25% EC @ 1ml/Litre; for nutrient chlorosis, apply foliar Urea/Chelated Iron.',
      prevention: 'Install yellow sticky traps for pest vectors, test soil NPK levels, and ensure proper field drainage.'
    };
  } else {
    diseaseProfile = {
      diseaseName: 'Powdery Mildew / Fungal Surface Mold',
      symptoms: 'Whitish-gray powdery patches detected on the upper leaf surface reducing photosynthesis.',
      causes: 'Erysiphales fungal spores thriving in warm days, cool nights, and shaded dense canopies.',
      organicTreatment: 'Spray Wettable Sulphur 80% WP @ 2g/Litre or Potassium Bicarbonate solution early in the morning.',
      chemicalTreatment: 'Apply Hexaconazole 5% EC @ 2ml/Litre or Azoxystrobin 23% SC @ 1ml/Litre water.',
      prevention: 'Prune overcrowded foliage to improve airflow and avoid excessive nitrogen application.'
    };
  }

  const severity =
    lesionRatio >= 0.42
      ? 'High Risk (Severe)'
      : lesionRatio >= 0.25
      ? 'Moderate Risk'
      : 'Mild / Early Stage';

  return {
    isValidCrop: true,
    isHealthy: false,
    cropName,
    ...diseaseProfile,
    severity,
    confidence: modelConfidence,
    healthScore,
    pixelStats,
    predictions
  };
}
