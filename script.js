const downloadUrl = "https://github.com/shefo25597/stockflowpos-website/releases/download/v1.0.0/Stock-Flow-POS-v1.0.0.apk"; // ضع هنا رابط ملف APK أو صفحة GitHub Releases.
const whatsappNumber = "201154545262"; // عدّل الرقم بصيغة دولية بدون علامة + إذا لزم الأمر.

const downloadLink = document.getElementById("downloadLink");
downloadLink.href = downloadUrl;

const whatsappLink = document.getElementById("whatsappLink");
whatsappLink.href = `https://wa.me/${whatsappNumber}`;

let currentLanguage = "ar";
const langToggle = document.getElementById("langToggle");

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  langToggle.textContent = language === "ar" ? "English" : "العربية";
}

langToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "ar" ? "en" : "ar");
});
