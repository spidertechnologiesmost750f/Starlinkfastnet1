const translations = {
  en: {
    title: "Starlink DRC - Choose Your Package",
    heroTitle: "High-Speed Internet",
    heroSubtitle: "Choose your Starlink plan and renew it instantly with Airtel Money.",
    sectionTitle: "Choose Your Package",
    otpButton: "Enter OTP to connect",
    basicName: "Basic Package",
    basicTagline: "Ideal for light use",
    standardName: "Standard Package",
    standardTagline: "Perfect for streaming",
    premiumName: "Premium Package",
    premiumTagline: "For the whole family",
    ultraName: "Ultra Package",
    ultraTagline: "High performance",
    businessName: "Business Package",
    businessTagline: "Professional use",
    unlimitedName: "Unlimited Plan",
    unlimitedTagline: "Unlimited data",
    period: "/month",
    footerHeading1: "STARLINK DRC",
    footerText1: "Authorized reseller of data packages for Starlink services in the DRC. Fast, reliable and secure payments via Airtel Money.",
    footerHeading2: "SUPPORT",
    footerText2: "Email: starlinksupport245@gmail.com<br />Available 24/7 for technical support.",
    footerHeading3: "PAYMENT",
    footerText3: "Pay securely with Airtel Money. Make sure you have sufficient funds for your selected plan.",
    footerBottom: "© 2026 Starlink DRC Reseller. All rights reserved.",
  },
  fr: {
    title: "Starlink RDC - Choisissez votre forfait",
    heroTitle: "Internet haute vitesse",
    heroSubtitle: "Choisissez votre forfait Starlink et renouvelez-le instantanément avec Airtel Money.",
    sectionTitle: "Choisissez votre forfait",
    otpButton: "Entrer l'OTP pour se connecter",
    basicName: "Forfait Basic",
    basicTagline: "Idéal pour une utilisation légère",
    standardName: "Forfait Standard",
    standardTagline: "Parfait pour le streaming",
    premiumName: "Forfait Premium",
    premiumTagline: "Pour toute la famille",
    ultraName: "Forfait Ultra",
    ultraTagline: "Haute performance",
    businessName: "Forfait Business",
    businessTagline: "Usage professionnel",
    unlimitedName: "Forfait Illimité",
    unlimitedTagline: "Données illimitées",
    period: "/mois",
    footerHeading1: "STARLINK RDC",
    footerText1: "Revendeur agréé de forfaits de données pour les services Starlink en RDC. Paiements rapides, fiables et sécurisés via Airtel Money.",
    footerHeading2: "ASSISTANCE",
    footerText2: "Email : starlinksupport245@gmail.com<br />Disponible 24h/24 pour l'assistance technique.",
    footerHeading3: "PAIEMENT",
    footerText3: "Payez en toute sécurité avec Airtel Money. Assurez-vous d'avoir des fonds suffisants pour votre forfait sélectionné.",
    footerBottom: "© 2026 Revendeur Starlink RDC. Tous droits réservés.",
  },
};

let currentLang = localStorage.getItem("lang") || "en";

function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;

  const t = translations[lang];
  document.title = t.title;

  const elements = {
    "[data-i18n='heroTitle']": t.heroTitle,
    "[data-i18n='heroSubtitle']": t.heroSubtitle,
    "[data-i18n='sectionTitle']": t.sectionTitle,
    "[data-i18n='otpButton']": t.otpButton,
    "[data-i18n='basicName']": t.basicName,
    "[data-i18n='basicTagline']": t.basicTagline,
    "[data-i18n='standardName']": t.standardName,
    "[data-i18n='standardTagline']": t.standardTagline,
    "[data-i18n='premiumName']": t.premiumName,
    "[data-i18n='premiumTagline']": t.premiumTagline,
    "[data-i18n='ultraName']": t.ultraName,
    "[data-i18n='ultraTagline']": t.ultraTagline,
    "[data-i18n='businessName']": t.businessName,
    "[data-i18n='businessTagline']": t.businessTagline,
    "[data-i18n='unlimitedName']": t.unlimitedName,
    "[data-i18n='unlimitedTagline']": t.unlimitedTagline,
    "[data-i18n='period']": t.period,
    "[data-i18n='footerHeading1']": t.footerHeading1,
    "[data-i18n='footerText1']": t.footerText1,
    "[data-i18n='footerHeading2']": t.footerHeading2,
    "[data-i18n='footerText2']": t.footerText2,
    "[data-i18n='footerHeading3']": t.footerHeading3,
    "[data-i18n='footerText3']": t.footerText3,
    "[data-i18n='footerBottom']": t.footerBottom,
  };

  for (const [selector, text] of Object.entries(elements)) {
    const els = document.querySelectorAll(selector);
    els.forEach((el) => {
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.placeholder = text;
      } else {
        el.innerHTML = text;
      }
    });
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("lang-btn--active", btn.dataset.lang === lang);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setLanguage(currentLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
});
