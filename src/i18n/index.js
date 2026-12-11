import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import fr from "./fr.json";
import en from "./en.json";

let saved = null;
try { saved = localStorage.getItem("lang"); } catch (e) {}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: { ...en } },
    fr: { translation: { ...fr } },
  },
  lng: saved || "fr",
  fallbackLng: "fr",
  interpolation: { escapeValue: false },
});
export default i18n;
