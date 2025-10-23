// Firebase importları
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getDatabase, ref, get, child } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-database.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAYLN9eA9CzD1AQ-fUVGrHuYkNs1tDAPP4",
  authDomain: "quiz-d8cd7.firebaseapp.com",
  databaseURL: "https://quiz-d8cd7-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "quiz-d8cd7",
  storageBucket: "quiz-d8cd7.firebasestorage.app",
  messagingSenderId: "799086632549",
  appId: "1:799086632549:web:de5e5658232758edef308c",
  measurementId: "G-BWQQWWB67E"
};

// Firebase başlat
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Ortalama puanları getir
function loadAverages() {
  const dbRef = ref(db);
  get(child(dbRef, "ratings")).then((snapshot) => {
    if (snapshot.exists()) {
      const data = snapshot.val();
      updateTeacherAverage("ogretmen1", data.ogretmen1);
      updateTeacherAverage("ogretmen2", data.ogretmen2);
    } else {
      console.log("Veri yok");
    }
  });
}

// Ortalama hesaplama fonksiyonu
function updateTeacherAverage(teacherId, ratingsObj) {
  if (!ratingsObj) return;
  const ratings = Object.values(ratingsObj);
  const avg = (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1);
  document.getElementById(`avg-${teacherId}`).innerText = avg;
}

// Öğretmen seçimi
window.selectTeacher = function (teacherId) {
  localStorage.setItem("selectedTeacher", teacherId);
  window.location.href = "questions.html";
};

// Sayfa yüklendiğinde ortalama puanları çek
loadAverages();
