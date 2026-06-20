// Firebase Config 
const firebaseConfig = {
  apiKey: "AIzaSyA9NVWKA1V1VGRvqs7H-mSA2NjY-G6WC30",
  authDomain: "pim-course-selector.firebaseapp.com",
  databaseURL: "https://pim-course-selector-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "pim-course-selector",
  storageBucket: "pim-course-selector.appspot.com",
  messagingSenderId: "399684136564",
  appId: "1:399684136564:web:8ef4e9bdf5062563b72b21",
  measurementId: "G-3597MTCM5X"
};

// เริ่มต้น Firebase
firebase.initializeApp(firebaseConfig);

// เชื่อมบริการที่ต้องใช้
const auth = firebase.auth();
const db = firebase.database();
