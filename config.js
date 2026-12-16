// ================= إعدادات راوي =================
// 1) الصق إعدادات مشروع Firebase هنا (من Project settings > Your apps > Web app).
//    إذا تُركت فارغة يعمل الموقع في "وضع العرض المحلي": البيانات تُحفظ في المتصفح
//    وتتزامن بين تبويبات المتصفح نفسه (مفيد للعرض على لابتوب واحد).
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCWwDHJvPaZJMFB0HVv6Azw8EzyejlAnF0",
  authDomain: "rawi-81d19.firebaseapp.com",
  projectId: "rawi-81d19",
  storageBucket: "rawi-81d19.firebasestorage.app",
  messagingSenderId: "13046568796",
  appId: "1:13046568796:web:8e5d62f40409697cdd1399"
};

// 2) رابط وظيفة Claude بعد نشرها (functions/index.js). اتركه فارغًا لاستخدام الإجابات المحاكاة.
export const CLAUDE_ENDPOINT = "https://rawi.nshplan11.workers.dev/";

// 3) بريد المسؤولين المسموح لهم بدخول لوحة التحكم (بحساب Google).
export const ADMINS = ["nshplan11@gmail.com"];
