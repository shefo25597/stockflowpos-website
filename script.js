
// رابط تحميل تطبيق StockFlow POS.
const downloadUrl =
  "https://github.com/shefo25597/stockflowpos-website/releases/download/v1.0.0/Stock-Flow-POS-v1.0.0.apk";

// ربط زر تحميل التطبيق.
const downloadButton = document.getElementById("downloadButton");

if (downloadButton) {
  downloadButton.addEventListener("click", () => {
    window.location.href = downloadUrl;
  });
}

// روابط التواصل.
const facebookUrl = "https://www.facebook.com/StockFlowPOS";
const whatsappNumber = "201154546957";

// ربط زر Facebook.
const facebookLink = document.getElementById("facebookLink");

if (facebookLink) {
  facebookLink.href = facebookUrl;
}

// ربط زر WhatsApp.
const whatsappLink = document.getElementById("whatsappLink");

if (whatsappLink) {
  whatsappLink.href = `https://wa.me/${whatsappNumber}`;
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
