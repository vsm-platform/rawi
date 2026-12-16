// ================= إعدادات راوي =================
// 1) الصق إعدادات مشروع Firebase هنا (من Project settings > Your apps > Web app).
//    إذا تُركت فارغة يعمل الموقع في "وضع العرض المحلي": البيانات تُحفظ في المتصفح
//    وتتزامن بين تبويبات المتصفح نفسه (مفيد للعرض على لابتوب واحد).
export const FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

// 2) رابط وظيفة Claude بعد نشرها (functions/index.js). اتركه فارغًا لاستخدام الإجابات المحاكاة.
export const CLAUDE_ENDPOINT = "https://rawi.nshplan11.workers.dev/";

// 3) بريد المسؤولين المسموح لهم بدخول لوحة التحكم (بحساب Google).
export const ADMINS = ["nshplan11@gmail.com"];
