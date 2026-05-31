import { db, storage } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";

const addBookForm = document.getElementById("add-book-form");
const statusMessage = document.getElementById("status-message");

addBookForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = document.getElementById("book-title").value;
    const author = document.getElementById("book-author").value;
    const category = document.getElementById("book-category").value;
    const description = document.getElementById("book-desc").value;
    const coverFile = document.getElementById("book-cover").files[0];
    const bookFile = document.getElementById("book-file").files[0];

    if (!coverFile || !bookFile) {
        statusMessage.style.color = "red";
        statusMessage.innerText = "الرجاء اختيار الملفات أولاً!";
        return;
    }

    try {
        statusMessage.style.color = "#2b6cb0";
        statusMessage.innerText = "⏳ جاري رفع البيانات... فضلاً انتظر ثواني.";

        // 1. رفع الغلاف
        const coverRef = ref(storage, `covers/${Date.now()}_${coverFile.name}`);
        const coverSnapshot = await uploadBytes(coverRef, coverFile);
        const coverUrl = await getDownloadURL(coverSnapshot.ref);

        // 2. رفع ملف الـ PDF
        const fileRef = ref(storage, `books/${Date.now()}_${bookFile.name}`);
        const fileSnapshot = await uploadBytes(fileRef, bookFile);
        const fileUrl = await getDownloadURL(fileSnapshot.ref);

        // 3. الحفظ في Firestore
        await addDoc(collection(db, "books"), {
            title: title,
            author: author,
            category: category,
            description: description,
            coverUrl: coverUrl,
            fileUrl: fileUrl,
            viewsCount: 0,
            downloadsCount: 0,
            createdAt: serverTimestamp()
        });

        statusMessage.style.color = "green";
        statusMessage.innerText = "🎉 تم نشر الكتاب بنجاح كفووو!";
        addBookForm.reset();

    } catch (error) {
        console.error(error);
        statusMessage.style.color = "red";
        statusMessage.innerText = "❌ فشل الرفع، تأكد من فتح الحماية (Rules) في الفايربيز.";
    }
});