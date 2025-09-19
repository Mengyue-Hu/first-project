const LANGS = {
  ja: {
    hero: "次世代サービスへようこそ",
    lead: "シンプル・安全・はやい。今すぐ体験をはじめましょう。",
    cta: "無料で登録",
  },
  en: {
    hero: "Welcome to the next-gen service",
    lead: "Simple. Secure. Fast. Start your journey today.",
    cta: "Get started free",
  }
};
let lang = "ja";
const $ = (sel) => document.querySelector(sel);
const apply = () => {
  $("#hero-title").textContent = LANGS[lang].hero;
  document.querySelector(".lead").textContent = LANGS[lang].lead;
  document.querySelector(".cta").textContent = LANGS[lang].cta;
  $("#langToggle").setAttribute("aria-pressed", lang === "en");
};
$("#langToggle").addEventListener("click", () => {
  lang = lang === "ja" ? "en" : "ja";
  apply();
});
apply();
