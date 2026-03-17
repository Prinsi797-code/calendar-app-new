import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  BannerAdSize,
  GAMBannerAd
} from 'react-native-google-mobile-ads';
import { useTheme } from '../contexts/ThemeContext';
import AdsManager from '../services/adsManager';
import NotificationService from '../services/NotificationService';

const COUNTRY_CALENDAR_IDS: Record<string, string> = {
  'Afghanistan': 'en.af#holiday@group.v.calendar.google.com',
  'Albania': 'en.al#holiday@group.v.calendar.google.com',
  'Algeria': 'en.dz#holiday@group.v.calendar.google.com',
  'Angola': 'en.ao#holiday@group.v.calendar.google.com',
  'Andorra': 'en.ad#holiday@group.v.calendar.google.com',
  // 'Andorra': 'en.andorran#holiday@group.v.calendar.google.com',
  'Anguilla': 'en.ai#holiday@group.v.calendar.google.com',
  'Argentina': 'en.ar#holiday@group.v.calendar.google.com',
  'Australia': 'en.australian#holiday@group.v.calendar.google.com',
  'Bahamas': 'en.bs#holiday@group.v.calendar.google.com',
  'Bangladesh': 'en.bd#holiday@group.v.calendar.google.com',
  'Barbados': 'en.bb#holiday@group.v.calendar.google.com',
  'Belarus': 'en.by#holiday@group.v.calendar.google.com',
  'Belgium': 'en.be#holiday@group.v.calendar.google.com',
  'Belize': 'en.bz#holiday@group.v.calendar.google.com',
  'Benin': 'en.bj#holiday@group.v.calendar.google.com',
  'Bermuda': 'en.bm#holiday@group.v.calendar.google.com',
  'Bhutan': 'en.bt#holiday@group.v.calendar.google.com',
  'Bolivia': 'en.bo#holiday@group.v.calendar.google.com',


  'Botswana': 'en.bw#holiday@group.v.calendar.google.com',
  'Brazil': 'en.brazilian#holiday@group.v.calendar.google.com',
  'Bulgaria': 'en.bulgarian#holiday@group.v.calendar.google.com',
  'Burundi': 'en.bi#holiday@group.v.calendar.google.com',
  'Cambodia': 'en.kh#holiday@group.v.calendar.google.com',

  'Cameroon': 'en.cm#holiday@group.v.calendar.google.com',
  'Canada': 'en.canadian#holiday@group.v.calendar.google.com',
  'Cape Verde': 'en.cv#holiday@group.v.calendar.google.com',
  'Cayman Islands': 'en.ky#holiday@group.v.calendar.google.com',
  'Central African Republic': 'en.cf#holiday@group.v.calendar.google.com',
  'Chad': 'en.td#holiday@group.v.calendar.google.com',
  'Chile': 'en.cl#holiday@group.v.calendar.google.com',
  'China': 'en.china#holiday@group.v.calendar.google.com',
  'Colombia': 'en.co#holiday@group.v.calendar.google.com',
  'Comoros': 'en.km#holiday@group.v.calendar.google.com',
  'Congo - Brazzaville': 'en.cg#holiday@group.v.calendar.google.com',
  'Congo - Kinshasa': 'en.cd#holiday@group.v.calendar.google.com',
  'Cook Islands': 'en.ck#holiday@group.v.calendar.google.com',
  'Costa Rica': 'en.cr#holiday@group.v.calendar.google.com',
  'Croatia': 'en.croatian#holiday@group.v.calendar.google.com',

  'Cuba': 'en.cu#holiday@group.v.calendar.google.com',
  'Curaçao': 'en.cw#holiday@group.v.calendar.google.com',
  'Cyprus': 'en.cy#holiday@group.v.calendar.google.com',
  'Czechia': 'en.czech#holiday@group.v.calendar.google.com',
  'Côte d’Ivoire': 'en.cote_d_ivoire#holiday@group.v.calendar.google.com', //ddede
  'Denmark': 'en.danish#holiday@group.v.calendar.google.com',
  'Djibouti': 'en.dj#holiday@group.v.calendar.google.com',
  'Dominica': 'en.dm#holiday@group.v.calendar.google.com',
  'Dominican Republic': 'en.do#holiday@group.v.calendar.google.com',
  'Ecuador': 'en.ec#holiday@group.v.calendar.google.com',
  'Egypt': 'en.eg#holiday@group.v.calendar.google.com',
  'El Salvador': 'en.sv#holiday@group.v.calendar.google.com',
  'Equatorial Guinea': 'en.gq#holiday@group.v.calendar.google.com',
  'Eritrea': 'en.er#holiday@group.v.calendar.google.com',
  'Estonia': 'en.ee#holiday@group.v.calendar.google.com',
  'Eswatini': 'en.sz#holiday@group.v.calendar.google.com',

  'Ethiopia': 'en.et#holiday@group.v.calendar.google.com',
  'Falkland Islands (Islas Malvinas)': 'en.fk#holiday@group.v.calendar.google.com',
  'Faroe Islands': 'en.fo#holiday@group.v.calendar.google.com',
  'Fiji': 'en.fj#holiday@group.v.calendar.google.com',
  'Finland': 'en.finnish#holiday@group.v.calendar.google.com',
  'France': 'en.french#holiday@group.v.calendar.google.com',
  'French Guiana': 'en.gf#holiday@group.v.calendar.google.com',
  'French Polynesia': 'en.pf#holiday@group.v.calendar.google.com',
  'Gabon': 'en.ga#holiday@group.v.calendar.google.com',
  'Gambia': 'en.gm#holiday@group.v.calendar.google.com',
  'Georgia': 'en.ge#holiday@group.v.calendar.google.com',
  'Germany': 'en.german#holiday@group.v.calendar.google.com',
  'Ghana': 'en.gh#holiday@group.v.calendar.google.com',
  'Gibraltar': 'en.gi#holiday@group.v.calendar.google.com',
  'Greece': 'en.greek#holiday@group.v.calendar.google.com',

  'Greenland': 'en.gl#holiday@group.v.calendar.google.com',
  'Grenada': 'en.gd#holiday@group.v.calendar.google.com',
  'Guadeloupe': 'en.gp#holiday@group.v.calendar.google.com',
  'Guam': 'en.gu#holiday@group.v.calendar.google.com',
  'Guatemala': 'en.gt#holiday@group.v.calendar.google.com',
  'Guernsey': 'en.gg#holiday@group.v.calendar.google.com',

  'Guinea': 'en.gn#holiday@group.v.calendar.google.com',
  'Guinea-Bissau': 'en.gw#holiday@group.v.calendar.google.com',
  'Guyana': 'en.gy#holiday@group.v.calendar.google.com',
  'Haiti': 'en.ht#holiday@group.v.calendar.google.com',
  'Honduras': 'en.hn#holiday@group.v.calendar.google.com',
  'Hong Kong': 'en.hong_kong#holiday@group.v.calendar.google.com',
  'Hungary': 'en.hungarian#holiday@group.v.calendar.google.com',

  'Iceland': 'en.is#holiday@group.v.calendar.google.com',
  'India': 'en.indian#holiday@group.v.calendar.google.com',
  'Indonesia': 'en.indonesian#holiday@group.v.calendar.google.com',
  'Iran': 'en.ir#holiday@group.v.calendar.google.com',
  'Iraq': 'en.iq#holiday@group.v.calendar.google.com',
  'Ireland': 'en.irish#holiday@group.v.calendar.google.com',
  'Isle of Man': 'en.im#holiday@group.v.calendar.google.com',
  'Israel': 'en.jewish#holiday@group.v.calendar.google.com',
  'Italy': 'en.italian#holiday@group.v.calendar.google.com',
  'Jamaica': 'en.jm#holiday@group.v.calendar.google.com',

  'Japan': 'en.japanese#holiday@group.v.calendar.google.com',
  'Jersey': 'en.je#holiday@group.v.calendar.google.com',
  'Jordan': 'en.jo#holiday@group.v.calendar.google.com',
  'Kazakhstan': 'en.kz#holiday@group.v.calendar.google.com',
  'Kenya': 'en.ke#holiday@group.v.calendar.google.com',
  'Kiribati': 'en.ki#holiday@group.v.calendar.google.com',
  'Kosovo': 'en.xk#holiday@group.v.calendar.google.com',
  'Kuwait': 'en.kw#holiday@group.v.calendar.google.com',

  'Kyrgyzstan': 'en.kg#holiday@group.v.calendar.google.com',
  'Laos': 'en.la#holiday@group.v.calendar.google.com',
  'Latvia': 'en.latvian#holiday@group.v.calendar.google.com',
  'Lebanon': 'en.lb#holiday@group.v.calendar.google.com',
  'Lesotho': 'en.ls#holiday@group.v.calendar.google.com',
  'Liberia': 'en.lr#holiday@group.v.calendar.google.com',
  'Libya': 'en.ly#holiday@group.v.calendar.google.com',
  'Liechtenstein': 'en.li#holiday@group.v.calendar.google.com',
  'Lithuania': 'en.lithuanian#holiday@group.v.calendar.google.com',
  'Luxembourg': 'en.lu#holiday@group.v.calendar.google.com',
  'Macao': 'en.mo#holiday@group.v.calendar.google.com',
  'Madagascar': 'en.mg#holiday@group.v.calendar.google.com',
  'Malawi': 'en.mw#holiday@group.v.calendar.google.com',

  'Malaysia': 'en.malaysia#holiday@group.v.calendar.google.com',
  'Maldives': 'en.mv#holiday@group.v.calendar.google.com',
  'Mali': 'en.ml#holiday@group.v.calendar.google.com',
  'Malta': 'en.mt#holiday@group.v.calendar.google.com',
  'Marshall Islands': 'en.mh#holiday@group.v.calendar.google.com',
  'Martinique': 'en.mq#holiday@group.v.calendar.google.com',
  'Mauritania': 'en.mr#holiday@group.v.calendar.google.com',
  'Mauritius': 'en.mu#holiday@group.v.calendar.google.com',
  'Mayotte': 'en.yt#holiday@group.v.calendar.google.com',
  'Mexico': 'en.mexican#holiday@group.v.calendar.google.com',
  'Micronesia': 'en.fm#holiday@group.v.calendar.google.com',
  'Moldova': 'en.md#holiday@group.v.calendar.google.com',
  'Monaco': 'en.mc#holiday@group.v.calendar.google.com',
  'Mongolia': 'en.mn#holiday@group.v.calendar.google.com',
  'Montenegro': 'en.me#holiday@group.v.calendar.google.com',
  'Montserrat': 'en.ms#holiday@group.v.calendar.google.com',
  'Morocco': 'en.ma#holiday@group.v.calendar.google.com',
  'Mozambique': 'en.mz#holiday@group.v.calendar.google.com',
  'Myanmar (Burma)': 'en.mm#holiday@group.v.calendar.google.com',
  'Namibia': 'en.na#holiday@group.v.calendar.google.com',
  'Nauru': 'en.nr#holiday@group.v.calendar.google.com',
  'Nepal': 'en.np#holiday@group.v.calendar.google.com',
  'Netherlands': 'en.dutch#holiday@group.v.calendar.google.com',
  'New Caledonia': 'en.nc#holiday@group.v.calendar.google.com',

  'New Zealand': 'en.new_zealand#holiday@group.v.calendar.google.com',
  'Nicaragua': 'en.ni#holiday@group.v.calendar.google.com',
  'Niger': 'en.ne#holiday@group.v.calendar.google.com',
  'Nigeria': 'en.ng#holiday@group.v.calendar.google.com',
  'Northern Mariana Islands': 'en.mp#holiday@group.v.calendar.google.com',
  'North Korea': 'en.kp#holiday@group.v.calendar.google.com',
  'North Macedonia': 'en.mk#holiday@group.v.calendar.google.com',
  'Norway': 'en.norwegian#holiday@group.v.calendar.google.com',
  'Oman': 'en.om#holiday@group.v.calendar.google.com',
  'Pakistan': 'en.pk#holiday@group.v.calendar.google.com',
  'Palau': 'en.pw#holiday@group.v.calendar.google.com',
  'Panama': 'en.pa#holiday@group.v.calendar.google.com',
  'Papua New Guinea': 'en.pg#holiday@group.v.calendar.google.com',
  'Paraguay': 'en.py#holiday@group.v.calendar.google.com',
  'Peru': 'en.pe#holiday@group.v.calendar.google.com',
  'Philippines': 'en.philippines#holiday@group.v.calendar.google.com',
  'Poland': 'en.polish#holiday@group.v.calendar.google.com',
  'Portugal': 'en.portuguese#holiday@group.v.calendar.google.com',
  'Puerto Rico': 'en.pr#holiday@group.v.calendar.google.com',
  'Qatar': 'en.qa#holiday@group.v.calendar.google.com',
  'Romania': 'en.romanian#holiday@group.v.calendar.google.com',
  'Russia': 'en.russian#holiday@group.v.calendar.google.com',
  'Rwanda': 'en.rw#holiday@group.v.calendar.google.com',
  'Réunion': 'en.re#holiday@group.v.calendar.google.com',
  'Samoa': 'en.ws#holiday@group.v.calendar.google.com',
  'San Marino': 'en.sm#holiday@group.v.calendar.google.com',
  'Saudi Arabia': 'en.saudiarabian#holiday@group.v.calendar.google.com',
  'Senegal': 'en.sn#holiday@group.v.calendar.google.com',
  'Serbia': 'en.rs#holiday@group.v.calendar.google.com',
  'Seychelles': 'en.sc#holiday@group.v.calendar.google.com',

  'Sierra Leone': 'en.sl#holiday@group.v.calendar.google.com',
  'Singapore': 'en.singapore#holiday@group.v.calendar.google.com',
  'Sint Maarten': 'en.sx#holiday@group.v.calendar.google.com',
  'Slovakia': 'en.slovakofficial#holiday@group.v.calendar.google.com',
  'Slovenia': 'en.slovenian#holiday@group.v.calendar.google.com',
  'Solomon Islands': 'en.sb#holiday@group.v.calendar.google.com',
  'Somalia': 'en.so#holiday@group.v.calendar.google.com',
  'South Africa': 'en.sa#holiday@group.v.calendar.google.com',
  'South Korea': 'en.south_korea#holiday@group.v.calendar.google.com',
  'South Sudan': 'en.ss#holiday@group.v.calendar.google.com',
  'Spain': 'en.spain#holiday@group.v.calendar.google.com',
  'Sri Lanka': 'en.lk#holiday@group.v.calendar.google.com',
  'St. Barthélemy': 'en.bl#holiday@group.v.calendar.google.com',
  'St. Helena': 'en.sh#holiday@group.v.calendar.google.com',
  'St. Kitts & Nevis': 'en.kn#holiday@group.v.calendar.google.com',
  'St. Lucia': 'en.lc#holiday@group.v.calendar.google.com',
  'St. Martin': 'en.mf#holiday@group.v.calendar.google.com',
  'St. Pierre & Miquelon': 'en.pm#holiday@group.v.calendar.google.com',
  'St. Vincent & Grenadines': 'en.vc#holiday@group.v.calendar.google.com',
  'Sudan': 'en.sd#holiday@group.v.calendar.google.com',
  'Suriname': 'en.sr#holiday@group.v.calendar.google.com',
  'Sweden': 'en.swedish#holiday@group.v.calendar.google.com',
  'Switzerland': 'en.ch#holiday@group.v.calendar.google.com',
  'Syria': 'en.sy#holiday@group.v.calendar.google.com',
  'São Tomé & Príncipe': 'en.st#holiday@group.v.calendar.google.com',
  'Taiwan': 'en.taiwan#holiday@group.v.calendar.google.com',
  'Tajikistan': 'en.tj#holiday@group.v.calendar.google.com',
  'Tanzania': 'en.tz#holiday@group.v.calendar.google.com',
  'Thailand': 'en.th#holiday@group.v.calendar.google.com',
  'Timor-Leste': 'en.tl#holiday@group.v.calendar.google.com',
  'Togo': 'en.tg#holiday@group.v.calendar.google.com',
  'Tonga': 'en.to#holiday@group.v.calendar.google.com',
  'Trinidad & Tobago': 'en.tt#holiday@group.v.calendar.google.com',
  'Tunisia': 'en.tn#holiday@group.v.calendar.google.com',
  'Turkey': 'en.turkish#holiday@group.v.calendar.google.com',
  'Turkmenistan': 'en.tm#holiday@group.v.calendar.google.com',
  'Turks & Caicos Islands': 'en.tc#holiday@group.v.calendar.google.com',
  'Tuvalu': 'en.tv#holiday@group.v.calendar.google.com',
  'U.S. Virgin Islands': 'en.vi#holiday@group.v.calendar.google.com',
  'Uganda': 'en.ug#holiday@group.v.calendar.google.com',
  'Ukraine': 'en.ukrainian#holiday@group.v.calendar.google.com',
  'United Arab Emirates': 'en.ae#holiday@group.v.calendar.google.com',
  'United Kingdom': 'en.uk#holiday@group.v.calendar.google.com',
  'United States': 'en.usa#holiday@group.v.calendar.google.com',
  'Uruguay': 'en.uy#holiday@group.v.calendar.google.com',
  'Uzbekistan': 'en.uz#holiday@group.v.calendar.google.com',
  'Vanuatu': 'en.vu#holiday@group.v.calendar.google.com',
  'Venezuela': 'en.ve#holiday@group.v.calendar.google.com',
  'Vietnam': 'en.vietnamese#holiday@group.v.calendar.google.com',
  'Wallis & Futuna': 'en.wf#holiday@group.v.calendar.google.com',
  'Yemen': 'en.ye#holiday@group.v.calendar.google.com',
  'Zambia': 'en.zm#holiday@group.v.calendar.google.com',
  'Zimbabwe': 'en.zw#holiday@group.v.calendar.google.com',
};
const SELECTED_COUNTRY_KEY = 'selectedCountry';
const HOLIDAYS_CACHE_KEY = 'holidays_cache_';
const LAST_FETCH_KEY = 'holidays_last_fetch_';
const CACHED_YEAR_KEY = 'holidays_cached_year_';

interface Holiday {
  date: string;
  name: string;
  country: string;
  rawDate: string;
}

interface CachedHolidayData {
  holidays: Holiday[];
  timestamp: number;
  year: number;
}

export default function Holidays() {
  const router = useRouter();
  const { colors } = useTheme();
  const params = useLocalSearchParams();
  const { t, i18n } = useTranslation();

  // MAIN FIX: Initialize as null to prevent premature loading
  const [selectedCountries, setSelectedCountries] = useState<string[] | null>(null);
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const currentYear = new Date().getFullYear();

  const [bannerConfig, setBannerConfig] = useState<{
    show: boolean;
    id: string;
    position: string;
  } | null>(null);

  // Load countries first
  useEffect(() => {
    const loadCountries = async () => {
      try {
        const savedCountry = await AsyncStorage.getItem(SELECTED_COUNTRY_KEY);
        console.log('Holidays - Loading saved country:', savedCountry);

        if (savedCountry) {
          try {
            const parsed = JSON.parse(savedCountry);
            const countries = Array.isArray(parsed) ? parsed : [parsed];
            console.log('Setting countries from storage:', countries);
            setSelectedCountries(countries);
          } catch {
            console.log('Setting single country:', savedCountry);
            setSelectedCountries([savedCountry]);
          }
        } else {
          console.log('No saved country found, using default: United Kingdom');
          setSelectedCountries(['United Kingdom']);
        }
      } catch (error) {
        console.log('Error loading countries:', error);
        setSelectedCountries(['United Kingdom']);
      }
    };

    loadCountries();
  }, []);

  useEffect(() => {
      const config = AdsManager.getBannerConfig('search');
      console.log('📋 Language screen banner config:', config);
      setBannerConfig(config);
    }, []);

  const handleBackPress = async () => {
    try {
      console.log('Attempting to show language back ad...');
      const adShown = await AdsManager.showSettingScreenInterstitialAd('back');
      if (adShown) {
        console.log('Language back ad shown, navigating after ad closes');
      }
      router.push({
        pathname: '/',
        params: {
          refresh: Date.now().toString(),
          resetToToday: 'true'
        }
      });
    } catch (error) {
      console.error("Back ad error:", error);
      router.push({
        pathname: '/',
        params: {
          refresh: Date.now().toString(),
          resetToToday: 'true'
        }
      });
    }
  };

  const API_KEY = "AIzaSyCbk3aJTWGqJZVHtb3SR7OqzUFEc9Cewe0";

  const formatDate = (rawDate: string, lang: string) => {
    const date = new Date(rawDate);
    return date.toLocaleDateString(
      lang === 'hi' ? 'hi-IN' : 'en-IN',
      {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }
    );
  };

  const loadCachedHolidays = async (country: string, year: number): Promise<Holiday[] | null> => {
    try {
      const cachedData = await AsyncStorage.getItem(`${HOLIDAYS_CACHE_KEY}${country}`);
      const cachedYear = await AsyncStorage.getItem(`${CACHED_YEAR_KEY}${country}`);

      if (cachedData && cachedYear) {
        const parsed: CachedHolidayData = JSON.parse(cachedData);

        if (parsed.year === year || parseInt(cachedYear) === year) {
          console.log(`Loaded ${parsed.holidays.length} cached holidays for ${country} (Year: ${year})`);
          return parsed.holidays;
        } else {
          console.log(`Cache year mismatch. Cached: ${parsed.year || cachedYear}, Current: ${year}`);
          return null;
        }
      }
    } catch (error) {
      console.log(`Error loading cached holidays for ${country}:`, error);
    }
    return null;
  };

  const saveCachedHolidays = async (country: string, holidays: Holiday[], year: number) => {
    try {
      const cacheData: CachedHolidayData = {
        holidays,
        timestamp: Date.now(),
        year: year
      };
      await AsyncStorage.setItem(`${HOLIDAYS_CACHE_KEY}${country}`, JSON.stringify(cacheData));
      await AsyncStorage.setItem(`${CACHED_YEAR_KEY}${country}`, year.toString());
      console.log(`Saved ${holidays.length} holidays to cache for ${country} (Year: ${year})`);
    } catch (error) {
      console.log(`Error saving holidays cache for ${country}:`, error);
    }
  };

  const shouldFetchCountry = async (country: string, year: number): Promise<boolean> => {
    try {
      const cachedYear = await AsyncStorage.getItem(`${CACHED_YEAR_KEY}${country}`);
      if (!cachedYear || parseInt(cachedYear) !== year) {
        console.log(`Year changed or no cache. Need to fetch ${country} for ${year}`);
        return true;
      }

      const cachedData = await AsyncStorage.getItem(`${HOLIDAYS_CACHE_KEY}${country}`);
      if (!cachedData) return true;

      return false;
    } catch (error) {
      return true;
    }
  };

  const markCountryFetched = async (country: string) => {
    try {
      await AsyncStorage.setItem(`${LAST_FETCH_KEY}${country}`, Date.now().toString());
    } catch (error) {
      console.log(`Error marking country as fetched:`, error);
    }
  };

  const cleanupUnselectedCountries = async (currentCountries: string[]) => {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      const cacheKeys = allKeys.filter(key =>
        key.startsWith(HOLIDAYS_CACHE_KEY) ||
        key.startsWith(LAST_FETCH_KEY) ||
        key.startsWith(CACHED_YEAR_KEY)
      );

      for (const key of cacheKeys) {
        const country = key
          .replace(HOLIDAYS_CACHE_KEY, '')
          .replace(LAST_FETCH_KEY, '')
          .replace(CACHED_YEAR_KEY, '');
        if (!currentCountries.includes(country)) {
          await AsyncStorage.removeItem(key);
          console.log(`Removed cache for unselected country: ${country}`);
        }
      }
    } catch (error) {
      console.log('Error cleaning up cache:', error);
    }
  };

  // MAIN FIX: Only run when selectedCountries is loaded (not null)
  useEffect(() => {
    // Don't run if countries haven't loaded yet
    if (selectedCountries === null) {
      console.log('⏳ Waiting for countries to load...');
      return;
    }

    if (selectedCountries.length === 0) {
      console.log('⚠️ No countries selected');
      setLoading(false);
      return;
    }

    const fetchAllHolidays = async () => {
      setLoading(true);
      setError(null);

      try {
        console.log('Starting holiday fetch for countries:', selectedCountries);
        const allHolidaysData: Holiday[] = [];

        await cleanupUnselectedCountries(selectedCountries);

        const lastCleanup = await AsyncStorage.getItem('last_notification_cleanup');
        const nowMs = Date.now();
        const oneDayMs = 24 * 60 * 60 * 1000;

        if (!lastCleanup || nowMs - parseInt(lastCleanup) > oneDayMs) {
          console.log('Running daily notification cleanup...');
          const allScheduled = await Notifications.getAllScheduledNotificationsAsync();
          console.log(`Found ${allScheduled.length} total scheduled notifications`);

          let cancelledCount = 0;

          for (const notif of allScheduled) {
            if (notif.content.data?.type === 'festival') {
              const festivalDateStr = notif.content.data?.festivalDate;
              if (festivalDateStr) {
                const [year, month, day] = festivalDateStr.split('-').map(Number);
                const festivalDate = new Date(year, month - 1, day, 23, 59, 59, 999);

                if (festivalDate.getTime() + oneDayMs < nowMs) {
                  await Notifications.cancelScheduledNotificationAsync(notif.identifier);
                  cancelledCount++;
                  console.log(`Cleaned up old: ${notif.content.title} from ${festivalDateStr}`);

                  const festivalId = notif.content.data?.festivalId;
                  if (festivalId) {
                    await AsyncStorage.removeItem(`festival_${festivalId}_notif`);
                  }
                }
              }
            }
          }

          console.log(`Cleaned up ${cancelledCount} old notifications`);
          await AsyncStorage.setItem('last_notification_cleanup', nowMs.toString());
        } else {
          console.log('Skipping cleanup - already done today');
        }

        for (const country of selectedCountries) {
          console.log(`Processing country: ${country}`);

          const calendarId = COUNTRY_CALENDAR_IDS[country];

          if (!calendarId) {
            console.error(`Calendar ID not found for ${country}`);
            console.log('Available calendar IDs:', Object.keys(COUNTRY_CALENDAR_IDS));
            continue;
          }

          console.log(`Calendar ID found for ${country}: ${calendarId}`);

          const needsFetch = await shouldFetchCountry(country, currentYear);

          if (!needsFetch) {
            console.log(`Loading ${country} holidays from cache for year ${currentYear}...`);
            const cachedHolidays = await loadCachedHolidays(country, currentYear);

            if (cachedHolidays) {
              console.log(`Loaded ${cachedHolidays.length} cached holidays for ${country}`);
              allHolidaysData.push(...cachedHolidays);

              let scheduledCount = 0;
              let skippedCount = 0;

              for (const holiday of cachedHolidays) {
                try {
                  if (!holiday.rawDate || !holiday.rawDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
                    continue;
                  }
                  const [year, month, day] = holiday.rawDate.split('-').map(Number);
                  if (!year || !month || !day || year !== currentYear) {
                    continue;
                  }
                  const festivalDate = new Date(year, month - 1, day, 0, 1, 0, 0);
                  const festivalTimeMs = festivalDate.getTime();
                  if (festivalTimeMs - nowMs > 120000) {
                    const festivalId = `festival_${holiday.rawDate}_${holiday.name}_${country}`;
                    const existingNotifId = await AsyncStorage.getItem(`festival_${festivalId}_notif`);

                    if (!existingNotifId) {
                      const notificationId = await NotificationService.scheduleFestivalNotification(
                        festivalId,
                        holiday.name,
                        holiday.rawDate,
                        country
                      );
                      if (notificationId) {
                        scheduledCount++;
                      }
                    } else {
                      skippedCount++;
                    }
                  }
                } catch (error) {
                  console.error(`Error scheduling cached ${holiday.name}:`, error);
                }
              }

              if (scheduledCount > 0) {
                console.log(`Scheduled ${scheduledCount} new notifications for ${country}`);
              }
              if (skippedCount > 0) {
                console.log(`Skipped ${skippedCount} already scheduled for ${country}`);
              }

              console.log(`Finished processing ${country} from cache`);
              continue;
            } else {
              console.log(`No cached holidays found for ${country}, will fetch from API`);
            }
          }

          console.log(`Fetching ${country} holidays from API for year ${currentYear}...`);
          const encodedCalendarId = encodeURIComponent(calendarId);
          const API_URL =
            `https://www.googleapis.com/calendar/v3/calendars/${encodedCalendarId}/events` +
            `?key=${API_KEY}` +
            `&timeMin=${currentYear}-01-01T00:00:00Z` +
            `&timeMax=${currentYear}-12-31T23:59:59Z` +
            `&maxResults=2000` +
            `&singleEvents=true` +
            `&orderBy=startTime` +
            `&hl=${i18n.language === 'hi' ? 'hi' : 'en'}`;

          try {
            const res = await fetch(API_URL);
            const data = await res.json();

            if (data.error) {
              console.error(`API Error for ${country}:`, data.error);
              continue;
            }

            if (data.items && data.items.length > 0) {
              console.log(`Found ${data.items.length} holidays for ${country} in ${currentYear}`);

              const formatted = data.items.map((item: any) => ({
                date: formatDate(item.start.date, i18n.language),
                name: item.summary,
                country: country,
                rawDate: item.start.date
              }));

              allHolidaysData.push(...formatted);
              console.log(`Added ${formatted.length} holidays for ${country} to total list`);

              await saveCachedHolidays(country, formatted, currentYear);
              await markCountryFetched(country);

              let scheduledCount = 0;
              let skippedCount = 0;

              for (const item of data.items) {
                try {
                  if (!item.start.date || !item.start.date.match(/^\d{4}-\d{2}-\d{2}$/)) {
                    continue;
                  }
                  const [year, month, day] = item.start.date.split('-').map(Number);

                  if (!year || !month || !day || year !== currentYear) {
                    continue;
                  }

                  const festivalDate = new Date(year, month - 1, day, 0, 1, 0, 0);
                  const festivalTimeMs = festivalDate.getTime();

                  if (festivalTimeMs - nowMs > 120000) {
                    const festivalId = `festival_${item.id}_${country}`;
                    const existingNotifId = await AsyncStorage.getItem(`festival_${festivalId}_notif`);

                    if (!existingNotifId) {
                      const notificationId = await NotificationService.scheduleFestivalNotification(
                        festivalId,
                        item.summary,
                        item.start.date,
                        country
                      );

                      if (notificationId) {
                        scheduledCount++;
                      }
                    } else {
                      skippedCount++;
                    }
                  }
                } catch (error) {
                  console.error(`Error scheduling ${item.summary}:`, error);
                }
              }

              if (scheduledCount > 0) {
                console.log(`Scheduled ${scheduledCount} new festival notifications for ${country}`);
              }
              if (skippedCount > 0) {
                console.log(`Skipped ${skippedCount} already scheduled for ${country}`);
              }
            } else {
              console.log(`No holidays found in API response for ${country}`);
            }

            console.log(`Finished processing ${country} from API`);
          } catch (error) {
            console.error(`Error fetching holidays for ${country}:`, error);
          }
        }

        console.log(`\n📊 Total holidays collected from all countries: ${allHolidaysData.length}`);

        allHolidaysData.sort((a, b) => {
          const dateA = new Date(a.rawDate).getTime();
          const dateB = new Date(b.rawDate).getTime();
          return dateA - dateB;
        });

        setHolidays(allHolidaysData);

        if (allHolidaysData.length === 0) {
          setError(`No holidays found for ${currentYear}`);
        } else {
          console.log(`Successfully loaded ${allHolidaysData.length} holidays for ${currentYear}`);
        }
      } catch (err) {
        console.error("Critical error fetching holidays:", err);
        setError("Failed to load holidays. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchAllHolidays();
  }, [selectedCountries, i18n.language, currentYear]);


  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
            <Text style={[styles.backIcon, { color: colors.textPrimary }]}>←</Text>
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
            {t("holiday")} {currentYear}
          </Text>
        </View>
      </View>

      {loading ? (
        <ActivityIndicator color={colors.textPrimary} size="large" style={{ marginTop: 20 }} />
      ) : error ? (
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: colors.textPrimary }]}>{error}</Text>
        </View>
      ) : holidays.length === 0 ? (
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: colors.textPrimary }]}>
            No holidays found for {currentYear}
          </Text>
        </View>
      ) : (
        <ScrollView style={styles.content}>
          {holidays.map((holiday, index) => (
            <View key={`${holiday.country}_${index}`} style={[styles.card, { backgroundColor: colors.cardBackground }]}>
              <View style={[styles.redBar, { backgroundColor: '#FF433A' }]} />
              <View style={styles.textSection}>
                <Text style={[styles.date, { color: '#FF433A' }]}>{holiday.date}</Text>
                <Text style={[styles.name, { color: colors.textPrimary }]}>{holiday.name}</Text>
                <Text style={[styles.country, { color: colors.textSecondary, fontSize: 13, marginTop: 2 }]}>
                  {holiday.country}
                </Text>
                <Text style={[styles.subText, { color: colors.textTertiary }]}>{t("allday")}</Text>
              </View>
              <Text style={[styles.never, { color: colors.textTertiary }]}>{t("never")}</Text>
            </View>
          ))}
        </ScrollView>
      )}

      {bannerConfig?.show && (
        <View style={styles.stickyAdContainer}>
          <GAMBannerAd
            unitId={bannerConfig.id}
            sizes={[BannerAdSize.BANNER]}
            requestOptions={{ requestNonPersonalizedAdsOnly: true }}
          />
        </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 50,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  backIcon: {
    fontSize: 24,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  card: {
    flexDirection: 'row',
    marginVertical: 8,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  redBar: {
    width: 4,
  },
  textSection: {
    flex: 1,
    padding: 16,
  },
  date: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  country: {
    fontSize: 13,
    marginTop: 2,
  },
  subText: {
    fontSize: 12,
  },
  never: {
    fontSize: 12,
    padding: 16,
    alignSelf: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
  },
  stickyAdContainer: {
    marginBottom: 10,
    alignItems: 'center',
    paddingVertical: 8,
  },
});