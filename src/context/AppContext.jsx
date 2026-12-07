import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialCrops, defaultFarmerProfile, irrigationScheduleData } from '../data/mockData';
import { translations } from '../translations/translations';

const AppContext = createContext();

export function AppProvider({ children }) {
  // 1. Language state
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('agri_lang') || 'en';
  });

  // 2. Dark/Light Theme state (defaults to dark emerald glassmorphic theme)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('agri_theme');
    return saved || 'dark';
  });

  // 3. User Authentication & Profile
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('agri_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed?.name === 'Ramesh Varma') {
        return { ...parsed, name: 'YTC Pedabayalu', teluguName: 'YTC పెదబయలు' };
      }
      return parsed;
    }
    return defaultFarmerProfile;
  });

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const saved = localStorage.getItem('agri_logged_in');
    return saved !== null ? JSON.parse(saved) : true; // Default logged in for instant rich demo
  });

  // 4. Crops management state
  const [crops, setCrops] = useState(() => {
    const saved = localStorage.getItem('agri_crops');
    return saved ? JSON.parse(saved) : initialCrops;
  });

  // 5. Smart Irrigation State
  const [irrigation, setIrrigation] = useState(() => {
    const saved = localStorage.getItem('agri_irrigation');
    return saved ? JSON.parse(saved) : {
      isPumpActive: false,
      autoMode: true,
      moistureTarget: 70,
      activeDuration: 30,
      zones: irrigationScheduleData,
      dailyWaterLiters: 1240,
      totalSavedLiters: 48500
    };
  });

  // 6. Notifications State
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('agri_notifications');
    return saved ? JSON.parse(saved) : [
      {
        id: 'notif-1',
        title: 'Precipitation Alert: Friday Showers',
        teluguTitle: 'వర్షపాతం హెచ్చరిక: శుక్రవారం వర్షాలు',
        message: 'High probability of moderate rain (65%). Delay planned foliar pesticide spraying.',
        category: 'weather',
        timestamp: '10 minutes ago',
        isRead: false,
        link: '/weather'
      },
      {
        id: 'notif-2',
        title: 'Soil Moisture Threshold Triggered',
        teluguTitle: 'నేల తేమ పరిమితి చేరుకుంది',
        message: 'Zone B (Maize Field) moisture dropped to 48%. Auto-irrigation is scheduled for 5:30 PM.',
        category: 'irrigation',
        timestamp: '1 hour ago',
        isRead: false,
        link: '/irrigation'
      },
      {
        id: 'notif-3',
        title: 'Chilli Mandi Price Surge (+5.4%)',
        teluguTitle: 'ఎండు మిర్చి ధరల పెరుగుదల (+5.4%)',
        message: 'Guntur APMC Yard modal price for Teja Chilli surged to ₹19,800/Quintal.',
        category: 'market',
        timestamp: '4 hours ago',
        isRead: true,
        link: '/market'
      },
      {
        id: 'notif-4',
        title: 'PM-KISAN 17th Installment Credited',
        teluguTitle: 'పీఎం-కిసాన్ 17వ విడత జమ చేయబడింది',
        message: 'Direct benefit transfer of ₹2,000 processed to your Aadhaar-linked account.',
        category: 'scheme',
        timestamp: 'Yesterday',
        isRead: true,
        link: '/schemes'
      }
    ];
  });

  // 7. Bookmarked Schemes
  const [bookmarkedSchemes, setBookmarkedSchemes] = useState(() => {
    const saved = localStorage.getItem('agri_bookmarks');
    return saved ? JSON.parse(saved) : ['sch-1', 'sch-4'];
  });

  // 8. Toast notification system
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Apply theme class to HTML element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('agri_theme', theme);
  }, [theme]);

  // Persist language
  useEffect(() => {
    localStorage.setItem('agri_lang', language);
  }, [language]);

  // Persist user
  useEffect(() => {
    localStorage.setItem('agri_user', JSON.stringify(user));
  }, [user]);

  // Persist loggedIn
  useEffect(() => {
    localStorage.setItem('agri_logged_in', JSON.stringify(isLoggedIn));
  }, [isLoggedIn]);

  // Persist crops
  useEffect(() => {
    localStorage.setItem('agri_crops', JSON.stringify(crops));
  }, [crops]);

  // Persist irrigation
  useEffect(() => {
    localStorage.setItem('agri_irrigation', JSON.stringify(irrigation));
  }, [irrigation]);

  // Persist notifications
  useEffect(() => {
    localStorage.setItem('agri_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Persist bookmarks
  useEffect(() => {
    localStorage.setItem('agri_bookmarks', JSON.stringify(bookmarkedSchemes));
  }, [bookmarkedSchemes]);

  // Translation helper
  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'success' });
    }, 3500);
  };

  // State actions
  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  const toggleLanguage = () => setLanguage(prev => prev === 'en' ? 'te' : 'en');

  const addCrop = (newCrop) => {
    const item = {
      ...newCrop,
      id: `crop-${Date.now()}`,
      stageProgress: Number(newCrop.stageProgress) || 10,
      healthStatus: newCrop.healthStatus || 'Optimal',
      color: newCrop.color || '#16a34a',
      icon: newCrop.icon || '🌱'
    };
    setCrops(prev => [item, ...prev]);
    showToast(language === 'te' ? 'పంట విజయవంతంగా జోడించబడింది!' : 'Crop registered successfully!');
  };

  const updateCrop = (id, updatedFields) => {
    setCrops(prev => prev.map(c => c.id === id ? { ...c, ...updatedFields } : c));
    showToast(language === 'te' ? 'పంట వివరాలు నవీకరించబడ్డాయి!' : 'Crop details updated!');
  };

  const deleteCrop = (id) => {
    setCrops(prev => prev.filter(c => c.id !== id));
    showToast(language === 'te' ? 'పంట తొలగించబడింది.' : 'Crop removed from records.', 'info');
  };

  const togglePump = () => {
    setIrrigation(prev => {
      const nextState = !prev.isPumpActive;
      showToast(
        nextState
          ? (language === 'te' ? 'నీటి పంపు ప్రారంభించబడింది!' : 'Smart Irrigation Pump Activated!')
          : (language === 'te' ? 'నీటి పంపు నిలిపివేయబడింది.' : 'Smart Irrigation Pump Switched Off.'),
        nextState ? 'success' : 'info'
      );
      return { ...prev, isPumpActive: nextState };
    });
  };

  const toggleAutoIrrigation = () => {
    setIrrigation(prev => {
      const next = !prev.autoMode;
      showToast(
        next
          ? (language === 'te' ? 'స్వయంచాలక నీటిపారుదల ఆన్ చేయబడింది' : 'Auto-trigger Irrigation Enabled')
          : (language === 'te' ? 'స్వయంచాలక నీటిపారుదల ఆఫ్ చేయబడింది' : 'Manual Irrigation Mode Enabled')
      );
      return { ...prev, autoMode: next };
    });
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    showToast(language === 'te' ? 'అన్ని నోటిఫికేషన్లు చదివినట్లు గుర్తించబడ్డాయి' : 'All notifications marked as read');
  };

  const toggleBookmarkScheme = (schemeId) => {
    setBookmarkedSchemes(prev => {
      const exists = prev.includes(schemeId);
      const updated = exists ? prev.filter(id => id !== schemeId) : [...prev, schemeId];
      showToast(
        exists
          ? (language === 'te' ? 'పథకం సేవ్ నుండి తీసివేయబడింది' : 'Scheme removed from bookmarks')
          : (language === 'te' ? 'పథకం బుక్‌మార్క్ చేయబడింది!' : 'Scheme bookmarked successfully!')
      );
      return updated;
    });
  };

  const loginUser = (credentials) => {
    setIsLoggedIn(true);
    if (credentials?.name) {
      setUser(prev => ({ ...prev, name: credentials.name, phone: credentials.phone || prev.phone }));
    }
    showToast(language === 'te' ? `స్వాగతం, ${user.name}!` : `Welcome back, ${user.name}!`);
  };

  const logoutUser = () => {
    setIsLoggedIn(false);
    showToast(language === 'te' ? 'మీరు లాగౌట్ అయ్యారు.' : 'Logged out successfully.', 'info');
  };

  const resetDemoData = () => {
    localStorage.removeItem('agri_crops');
    localStorage.removeItem('agri_irrigation');
    localStorage.removeItem('agri_notifications');
    localStorage.removeItem('agri_bookmarks');
    localStorage.removeItem('agri_user');
    setCrops(initialCrops);
    setIrrigation({
      isPumpActive: false,
      autoMode: true,
      moistureTarget: 70,
      activeDuration: 30,
      zones: irrigationScheduleData,
      dailyWaterLiters: 1240,
      totalSavedLiters: 48500
    });
    setUser(defaultFarmerProfile);
    setBookmarkedSchemes(['sch-1', 'sch-4']);
    showToast(language === 'te' ? 'డెమో సమాచారం పునరుద్ధరించబడింది.' : 'Demo data reset to initial values.');
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        theme,
        setTheme,
        toggleTheme,
        user,
        setUser,
        isLoggedIn,
        loginUser,
        logoutUser,
        crops,
        addCrop,
        updateCrop,
        deleteCrop,
        irrigation,
        setIrrigation,
        togglePump,
        toggleAutoIrrigation,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        unreadCount,
        bookmarkedSchemes,
        toggleBookmarkScheme,
        resetDemoData,
        t,
        toast,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
