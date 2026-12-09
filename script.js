
// رابط تحميل تطبيق StockFlow POS.
const downloadUrl =
  "https://github.com/shefo25597/stockflowpos-website/releases/download/v1.0.0/Stock-Flow-POS-v1.0.0.apk";

// رابط صفحة StockFlow على Facebook.
const facebookUrl = "https://www.facebook.com/StockFlowPOS";

// ربط زر تحميل التطبيق.
const downloadLink = document.getElementById("downloadLink");

if (downloadLink) {
  downloadLink.href = downloadUrl;
}

// ربط زر Facebook.
const facebookLink = document.getElementById("facebookLink");

if (facebookLink) {
  facebookLink.href = facebookUrl;
}

// اللغة الافتراضية.
let currentLanguage = "ar";

const langToggle = document.getElementById("langToggle");

// تغيير لغة الموقع.
function setLanguage(language) {
  currentLanguage = language;

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
    element.innerHTML = element.dataset[language];
  });

  if (langToggle) {
    langToggle.textContent = language === "ar" ? "English" : "العربية";
  }
}

// التبديل بين العربية والإنجليزية.
if (langToggle) {
  langToggle.addEventListener("click", () => {
    setLanguage(currentLanguage === "ar" ? "en" : "ar");
  });
}
