import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// TODO:Add Translation to all 
i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        lang: 'العربية',
        welcome: "Welcome",
        max: 'Max',
        min: 'Min',
        

      }
    },
    ar: {
      translation: {
        lang: 'English',
        welcome: "أهلاً بك",
        max: 'الكبرى',
        min: 'الصغرى',
      }
    }
  },
  lng: localStorage.getItem("lang") || "en", // default Arabic
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;