import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import {
  BannerAdSize,
  GAMBannerAd
} from 'react-native-google-mobile-ads';
import { useTheme } from '../../contexts/ThemeContext';
import AdsManager from '../../services/adsManager';
import OnboardingService from '../../services/OnboardingService';
import PurchaseManager from '../../services/purchaseManager';
import { initializeI18n } from '../../utils/i18n';

export default function TabLayout() {
  const { colors } = useTheme();
  const { t, i18n, ready } = useTranslation();
  const BANNER_HEIGHT = 70;

  const [bannerConfig, setBannerConfig] = useState<{
    show: boolean;
    id: string;
  } | null>(null);

  const [isAdsReady, setIsAdsReady] = useState(false);
  const [isI18nReady, setIsI18nReady] = useState(false);
  const [onboardingComplete, setOnboardingComplete] = useState<boolean | null>(null);
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    const checkOnboarding = async () => {
      const completed = await OnboardingService.isOnboardingCompleted();
      console.log('📋 Tabs Layout - Onboarding status:', completed);
      setOnboardingComplete(completed);
    };

    checkOnboarding();

    const interval = setInterval(async () => {
      const completed = await OnboardingService.isOnboardingCompleted();
      if (completed && !onboardingComplete) {
        console.log('Tabs Layout - Onboarding just completed!');
        setOnboardingComplete(completed);
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [onboardingComplete]);

  useEffect(() => {
    const init = async () => {
      try {
        await initializeI18n();
        console.log('i18n initialized in TabLayout');
        setIsI18nReady(true);
      } catch (error) {
        console.error('Error initializing i18n:', error);
        setIsI18nReady(true);
      }
    };
    init();
  }, []);

  useEffect(() => {
    if (!isI18nReady) return;
    console.log('🔍 i18n ready:', ready);
    console.log('🔍 Current language:', i18n.language);
    console.log('🔍 Translation test:', {
      calendar: t('calendar'),
      Challenge: t('Challenge'),
      Memo: t('Memo'),
      Diary: t('Diary'),
    });
  }, [ready, i18n.language, isI18nReady]);

  useEffect(() => {
    if (!isI18nReady) return;
    const onLanguageChanged = (lng: string) => {
      console.log('🌍 Language changed to:', lng);
    };
    i18n.on('languageChanged', onLanguageChanged);
    return () => {
      i18n.off('languageChanged', onLanguageChanged);
    };
  }, [i18n, isI18nReady]);

  const checkPremiumStatus = async () => {
    const premiumStatus = await PurchaseManager.isPremium();
    console.log("👑 Premium status:", premiumStatus);
    setIsPremium(premiumStatus);
    if (premiumStatus) {
      setBannerConfig(null);
    }
  };

  useEffect(() => {
    const initAds = async () => {
      await checkPremiumStatus();

      const premiumStatus = await PurchaseManager.isPremium();
      if (premiumStatus) {
        console.log("✅ Premium user — ads skipped");
        setIsAdsReady(true);
        return;
      }

      if (!AdsManager.isConfigReady()) {
        await AdsManager.initializeAds();
      }

      const bannerCfg = AdsManager.getBannerConfig("main");
      setBannerConfig(bannerCfg);
      setIsAdsReady(true);
    };

    initAds();
  }, []);

  if (onboardingComplete === null) {
    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.background
      }}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{
          color: colors.textSecondary,
          marginTop: 16,
          fontSize: 16
        }}>
          Checking onboarding...
        </Text>
      </View>
    );
  }

  if (!onboardingComplete) {
    console.log('Tabs Layout - Blocking tabs, onboarding not complete');
    return null;
  }

  console.log('Tabs Layout - Onboarding complete, rendering tabs');

  if (!ready || !isI18nReady) {
    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.background
      }}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{
          color: colors.textSecondary,
          marginTop: 16,
          fontSize: 16
        }}>
          Loading translations...
        </Text>
      </View>
    );
  }

  const showBanner = !isPremium && bannerConfig?.show;

  return (

    <View style={{ flex: 1 }}>
      {/* <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textTertiary,
          headerShown: false,
          tabBarStyle: {
            backgroundColor: colors.background,
            paddingBottom: showBanner ? BANNER_HEIGHT : 0,
            height: 70 + (showBanner ? BANNER_HEIGHT : 0),
            borderTopWidth: 0,
            elevation: 0,
            shadowOpacity: 0.5,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: t("calendar"),
            tabBarIcon: ({ focused }) => (
              <Feather
                name="calendar"
                size={20}
                color={focused ? colors.primary : colors.textSecondary}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="challenge"
          options={{
            title: t("Challenge"),
            tabBarIcon: ({ focused }) => (
              <Feather
                name="edit"
                size={20}
                color={focused ? colors.primary : colors.textSecondary}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="memo"
          options={{
            title: t("Memo"),
            tabBarIcon: ({ focused }) => (
              <Feather
                name="file-text"
                size={20}
                color={focused ? colors.primary : colors.textSecondary}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="diary"
          options={{
            title: t("Diary"),
            tabBarIcon: ({ focused }) => (
              <Feather
                name="book"
                size={20}
                color={focused ? colors.primary : colors.textSecondary}
              />
            ),
          }}
        />
      </Tabs> */}
      <NativeTabs
        appearance={{
          backgroundColor: colors.isDark
            ? 'rgb(28, 28, 30)'
            : 'rgb(255, 255, 255)',
          blurEffect: 'none',
          shadowColor: 'transparent',
          tabBarStyle: {
            backgroundColor: colors.background,
          }
        }}
      >
        {/* Calendar */}
        <NativeTabs.Trigger name="index">
          <NativeTabs.Trigger.Icon sf={{ default: 'calendar', selected: 'calendar' }} selectedColor={colors.primary} tintColor={colors.textTertiary} />
          <NativeTabs.Trigger.Label>{t("calendar")}</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>

        {/* Challenge */}
        <NativeTabs.Trigger name="challenge">
          <NativeTabs.Trigger.Icon sf={{ default: 'pencil', selected: 'pencil.circle.fill' }} selectedColor={colors.primary} tintColor={colors.textTertiary} />
          <NativeTabs.Trigger.Label>{t("Challenge")}</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>

        {/* Memo */}
        <NativeTabs.Trigger name="memo">
          <NativeTabs.Trigger.Icon sf={{ default: 'doc.text', selected: 'doc.text.fill' }} selectedColor={colors.primary} tintColor={colors.textTertiary} />
          <NativeTabs.Trigger.Label>{t("Memo")}</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>

        {/* Diary */}
        <NativeTabs.Trigger name="diary">
          <NativeTabs.Trigger.Icon sf={{ default: 'book', selected: 'book.fill' }} selectedColor={colors.primary} tintColor={colors.textTertiary} />
          <NativeTabs.Trigger.Label>{t("Diary")}</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      </NativeTabs>

      {showBanner && (
        <View style={styles.stickyAdContainer}>
          <GAMBannerAd
            unitId={bannerConfig!.id}
            sizes={[BannerAdSize.ANCHORED_ADAPTIVE_BANNER]}
            requestOptions={{ requestNonPersonalizedAdsOnly: true }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  stickyAdContainer: {
    position: 'absolute',
    bottom: 20,
    width: '100%',
    alignItems: 'center',
  },
});