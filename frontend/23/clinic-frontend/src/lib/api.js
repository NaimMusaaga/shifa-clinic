// عنوان الـ API. فاضي = نفس الموقع اللي عليه الواجهة، فبيشتغل مع أي دومين.
// لاستخدام سيرفر تاني وقت التطوير: حط REACT_APP_API_URL بملف .env
export const API = process.env.REACT_APP_API_URL || "";
