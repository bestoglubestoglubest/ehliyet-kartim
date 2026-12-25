(() => {
  'use strict';

  const ADMOB_CONFIG = {
    IS_TESTING: false,
    BANNER_ID: 'ca-app-pub-6384334913403199/8765964498',
    INTERSTITIAL_ID: 'ca-app-pub-6384334913403199/4283794003',
    INTERSTITIAL_EVERY_N_TESTS: 2
  };

  let initialized = false;
  let bannerVisible = false;
  let isProUser = false;
  let completedTestCounter = 0;

  const isNativeAndroid = () =>
    Boolean(
      window.Capacitor &&
      typeof window.Capacitor.isNativePlatform === 'function' &&
      window.Capacitor.isNativePlatform()
    );

  const getAdMobPlugin = () =>
    window.Capacitor &&
    window.Capacitor.Plugins &&
    window.Capacitor.Plugins.AdMob
      ? window.Capacitor.Plugins.AdMob
      : null;

  const showNativeBanner = async () => {
    const AdMob = getAdMobPlugin();
    if (!AdMob || isProUser || bannerVisible) return;
    try {
      await AdMob.showBanner({
        adId: ADMOB_CONFIG.BANNER_ID,
        adSize: 'ADAPTIVE_BANNER',
        position: 'BOTTOM_CENTER',
        margin: 62, // Alt menü çubuğunun hemen üstünde oturur
        isTesting: ADMOB_CONFIG.IS_TESTING
      });
      bannerVisible = true;
      document.body.classList.add('has-native-banner');
    } catch {
      // Çevrimdışıysa sessizce devam et
    }
  };

  const hideNativeBanner = async () => {
    const AdMob = getAdMobPlugin();
    if (!AdMob || !bannerVisible) return;
    try {
      await AdMob.hideBanner();
      bannerVisible = false;
      document.body.classList.remove('has-native-banner');
    } catch {
      // ignore
    }
  };

  const prepareInterstitial = async () => {
    const AdMob = getAdMobPlugin();
    if (!AdMob || isProUser) return;
    try {
      await AdMob.prepareInterstitial({
        adId: ADMOB_CONFIG.INTERSTITIAL_ID,
        isTesting: ADMOB_CONFIG.IS_TESTING
      });
    } catch {
      // ignore
    }
  };

  window.AdManager = {
    async init(isPro = false) {
      isProUser = Boolean(isPro);
      if (!isNativeAndroid()) return;

      const AdMob = getAdMobPlugin();
      if (!AdMob || initialized) return;

      try {
        await AdMob.initialize({
          initializeForTesting: ADMOB_CONFIG.IS_TESTING
        });
        initialized = true;
        if (!isProUser) {
          await showNativeBanner();
          await prepareInterstitial();
        }
      } catch {
        // ignore offline init failure
      }
    },

    async setPro(isPro) {
      isProUser = Boolean(isPro);
      if (!isNativeAndroid()) return;
      if (isProUser) {
        await hideNativeBanner();
      } else if (initialized) {
        await showNativeBanner();
      }
    },

    async onExamCompleted() {
      if (!isNativeAndroid() || isProUser || !initialized) return;
      completedTestCounter += 1;
      if (completedTestCounter % ADMOB_CONFIG.INTERSTITIAL_EVERY_N_TESTS !== 0) return;

      const AdMob = getAdMobPlugin();
      if (!AdMob) return;
      try {
        await AdMob.showInterstitial();
        prepareInterstitial();
      } catch {
        prepareInterstitial();
      }
    }
  };
})();
