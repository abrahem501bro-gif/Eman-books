// استيراد الحزم الأساسية لـ Firebase من السيرفر مباشرة (CDN) ليعمل الموقع على GitHub Pages
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";

// إعدادات مشروعك الخاصة (Eman Books)
const firebaseConfig = {
  apiKey: "AIzaSyCWWAM7W6qsewDJs9qMZVb12SBDcrCfjZg",
  authDomain: "eman-books-4c528.firebaseapp.com",
  projectId: "eman-books-4c528",
  storageBucket: "eman-books-4c528.firebasestorage.app",
  messagingSenderId: "22175778616",
  appId: "1:22175778616:web:a72d361b4d1fbc4e8423cd",
  measurementId: "G-BH6961ZEZ1"
};

// تهيئة تطبيق Firebase وربطه برمجياً
const app = initializeApp(firebaseConfig);

// تصدير الأدوات لكي نستخدمها في باقي صفحات الموقع (المكتبة، لوحة التحكم، القارئ)
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);