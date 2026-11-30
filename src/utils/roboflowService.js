// Frontend service for converting leaf images to Base64 and calling the secure Roboflow backend proxy

/**
 * Converts an uploaded image File/Blob into a raw Base64 string (without data URL prefix).
 */
export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

// Agronomic treatment knowledge base keyed by tomato disease class keywords
const TOMATO_DISEASE_GUIDES = [
  {
    match: ['early blight', 'alternaria'],
    symptoms: 'Dark brown concentric rings ("target spots") on older lower leaves with yellow halos.',
    causes: 'Fungus Alternaria solani spread by warm temperatures (24–29°C), rain splash, and overhead watering.',
    organicTreatment: 'Spray Copper oxychloride 50% WP @ 2.5g/Litre or Bacillus subtilis bio-fungicide.',
    chemicalTreatment: 'Apply Mancozeb 75% WP @ 2.5g/Litre or Azoxystrobin 23% SC @ 1ml/Litre water.',
    prevention: 'Use drip irrigation, prune infected lower leaves, and rotate crops every 2–3 seasons.',
  },
  {
    match: ['late blight', 'phytophthora'],
    symptoms: 'Water-soaked dark green to purplish-black lesions on leaves and stems with white mold underneath.',
    causes: 'Oomycete Phytophthora infestans thriving in cool, wet, high-humidity weather.',
    organicTreatment: 'Spray Copper hydroxide @ 2g/Litre preventively and remove infected plants immediately.',
    chemicalTreatment: 'Apply Metalaxyl + Mancozeb @ 2.5g/Litre or Cymoxanil + Mancozeb @ 2g/Litre.',
    prevention: 'Ensure good air circulation, avoid evening irrigation, and plant resistant varieties.',
  },
  {
    match: ['septoria', 'leaf spot'],
    symptoms: 'Small circular spots with dark brown borders and light gray centers on lower leaves.',
    causes: 'Fungus Septoria lycopersici splashing from soil onto lower foliage during rain or watering.',
    organicTreatment: 'Apply Copper-based organic fungicide or Neem oil @ 3ml/Litre at 7-day intervals.',
    chemicalTreatment: 'Spray Chlorothalonil 75% WP @ 2g/Litre or Mancozeb 75% WP @ 2.5g/Litre.',
    prevention: 'Mulch soil base to prevent splash, stake plants upright, and sanitize garden tools.',
  },
  {
    match: ['bacterial spot', 'bacterial speck'],
    symptoms: 'Small water-soaked dark greasy spots on leaves that turn black and may drop out.',
    causes: 'Bacteria Xanthomonas or Pseudomonas spread by wind-driven rain and contaminated seeds.',
    organicTreatment: 'Spray Copper oxychloride @ 2.5g/Litre + Streptocycline (where permitted) or bio-copper.',
    chemicalTreatment: 'Apply Copper hydroxide + Mancozeb tank mix as recommended by an agricultural officer.',
    prevention: 'Use certified disease-free seeds and avoid working in fields while foliage is wet.',
  },
  {
    match: ['leaf mold', 'mold'],
    symptoms: 'Pale green/yellow spots on upper leaf surface with olive-green velvety mold underneath.',
    causes: 'Fungus Passalora fulva favored by greenhouse/polyhouse humidity above 85%.',
    organicTreatment: 'Improve ventilation and apply Neem oil or Potassium bicarbonate spray.',
    chemicalTreatment: 'Apply Difenoconazole 25% EC @ 0.5ml/Litre or Azoxystrobin @ 1ml/Litre.',
    prevention: 'Reduce greenhouse humidity, increase plant spacing, and water at root zone only.',
  },
  {
    match: ['yellow leaf curl', 'mosaic', 'virus', 'tylcv'],
    symptoms: 'Upward curling of leaf margins, yellowing, stunted growth, and reduced fruit set.',
    causes: 'Viral infection transmitted by whiteflies (Bemisia tabaci) or aphids.',
    organicTreatment: 'Install yellow sticky traps @ 10/acre and spray Neem oil (1500 ppm @ 3ml/Litre) to control vectors.',
    chemicalTreatment: 'Control whitefly vectors with Imidacloprid 17.8% SL @ 0.5ml/Litre or Thiamethoxam 25% WG @ 0.3g/Litre.',
    prevention: 'Use insect-proof net nurseries, rogue out infected plants early, and grow resistant hybrids.',
  },
  {
    match: ['spider mite', 'mite', 'pest'],
    symptoms: 'Fine yellow stippling on leaves, bronzing, and delicate webbing on undersides.',
    causes: 'Two-spotted spider mites multiplying rapidly in hot, dry, dusty conditions.',
    organicTreatment: 'Spray Wettable Sulphur 80% WP @ 2g/Litre or Neem oil @ 3ml/Litre.',
    chemicalTreatment: 'Apply Abamectin 1.9% EC @ 0.5ml/Litre or Spiromesifen 22.9% SC @ 0.8ml/Litre.',
    prevention: 'Keep plants well-irrigated to reduce dust stress and conserve predatory mites.',
  },
];

function getGuideForDisease(diseaseName) {
  const lower = diseaseName.toLowerCase();
  const matched = TOMATO_DISEASE_GUIDES.find((g) =>
    g.match.some((kw) => lower.includes(kw))
  );
  return (
    matched || {
      symptoms: `Visual symptoms associated with ${diseaseName} detected on the uploaded tomato leaf.`,
      causes: 'Fungal, bacterial, or environmental stress detected by the trained Roboflow tomato model.',
      organicTreatment: 'Apply 5% Neem Seed Kernel Extract (NSKE) or Pseudomonas fluorescens @ 10g/Litre water.',
      chemicalTreatment: 'Consult your local agricultural extension officer for targeted fungicide/bactericide dosage.',
      prevention: 'Use drip irrigation, maintain balanced NPK nutrition, and remove affected lower leaves.',
    }
  );
}

/**
 * Checks whether the backend Roboflow proxy has an API key configured.
 */
export async function checkRoboflowHealth() {
  const res = await fetch('/api/health');
  if (!res.ok) throw new Error('Backend proxy not reachable.');
  return res.json();
}

/**
 * Sends a Base64-encoded tomato leaf image to the secure backend Roboflow proxy
 * and returns parsed prediction results without any hardcoded fallback.
 */
export async function analyzeWithRoboflow(imageFile, mode = 'disease') {
  const imageBase64 = await fileToBase64(imageFile);

  const response = await fetch('/api/roboflow-detect', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imageBase64, mode }),
  });

  const payload = await response.json();
  if (!response.ok) {
    throw new Error(payload?.error || `API request failed with status ${response.status}`);
  }

  const rfData = payload.data || {};

  if (payload.mode === 'pest') {
    const detections = Array.isArray(rfData.predictions) ? rfData.predictions : [];
    const pests = detections
      .filter((prediction) => prediction?.class && (prediction.confidence || 0) >= 0.3)
      .map((prediction) => ({
        name: prediction.class.replace(/[_-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
        confidence: +(prediction.confidence * 100).toFixed(1),
      }));

    if (pests.length === 0) {
      return {
        isValidCrop: true,
        isHealthy: true,
        isPestScan: true,
        cropName: 'Crop image',
        status: 'No target pest detected',
        message: 'The model did not detect a target pest. This does not confirm the crop is pest-free.',
        confidence: 0,
        healthScore: null,
        pestCount: 0,
        modelId: payload.modelId,
      };
    }

    const primary = [...pests].sort((a, b) => b.confidence - a.confidence)[0];
    const uniqueNames = [...new Set(pests.map((pest) => pest.name))];
    const confidence = primary.confidence;
    return {
      isValidCrop: true,
      isHealthy: false,
      isPest: true,
      isPestScan: true,
      cropName: 'Crop image',
      diseaseName: uniqueNames.join(', '),
      severity: `${pests.length} pest detection${pests.length === 1 ? '' : 's'} in image`,
      confidence,
      healthScore: null,
      pestCount: pests.length,
      pests,
      symptoms: `The model detected ${pests.length} possible pest instance${pests.length === 1 ? '' : 's'}: ${uniqueNames.join(', ')}. Verify the insects on the plant before taking action.`,
      causes: 'This result is based on visual similarity from the configured pest detection model.',
      organicTreatment: 'Inspect both sides of leaves and nearby plants. For a small infestation, remove visible pests by hand and use locally recommended integrated pest management practices.',
      chemicalTreatment: 'If treatment is needed, use only a product registered for this crop and pest, following its label and local agricultural guidance.',
      prevention: 'Scout plants regularly, remove heavily infested plant debris, and protect beneficial insects.',
      modelId: payload.modelId,
    };
  }

  let topClass = '';
  let confidence = 0;

  // Support both Roboflow Object Detection (`predictions: [{ class, confidence }]`)
  // and Roboflow Classification (`predictions: { class: { confidence } }` or `top`)
  if (Array.isArray(rfData.predictions) && rfData.predictions.length > 0) {
    const sorted = [...rfData.predictions].sort((a, b) => (b.confidence || 0) - (a.confidence || 0));
    topClass = sorted[0].class || '';
    confidence = +((sorted[0].confidence || 0) * 100).toFixed(1);
  } else if (rfData.top && typeof rfData.confidence === 'number') {
    topClass = rfData.top;
    confidence = +(rfData.confidence * 100).toFixed(1);
  } else if (rfData.predicted_classes && rfData.predicted_classes.length > 0) {
    const first = rfData.predicted_classes[0];
    topClass = first;
    confidence = +((rfData.predictions?.[first]?.confidence || 0) * 100).toFixed(1);
  }

  if (!topClass || confidence < 30) {
    return {
      isValidCrop: false,
      message: 'Invalid Image or Low Confidence. Please upload a clear tomato leaf photo.',
      detectedLabel: topClass || 'No tomato leaf disease pattern detected',
      confidence,
    };
  }

  const formattedName = topClass
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const isHealthy = topClass.toLowerCase().includes('healthy');

  if (isHealthy) {
    return {
      isValidCrop: true,
      isHealthy: true,
      cropName: 'Tomato (Solanum lycopersicum)',
      status: 'Healthy',
      message: 'No visible disease detected.',
      confidence,
      healthScore: Math.min(99, Math.max(85, Math.round(confidence))),
      modelId: payload.modelId,
    };
  }

  const guide = getGuideForDisease(formattedName);
  const severity =
    confidence >= 80
      ? 'High Risk (Immediate action needed)'
      : confidence >= 55
      ? 'Moderate Risk'
      : 'Mild / Early Detection';

  return {
    isValidCrop: true,
    isHealthy: false,
    cropName: 'Tomato (Solanum lycopersicum)',
    diseaseName: formattedName,
    severity,
    confidence,
    healthScore: Math.max(25, Math.round(100 - confidence * 0.55)),
    modelId: payload.modelId,
    ...guide,
  };
}
