// เมื่อกดปุ่มเข้าสู่ระบบ
document.getElementById("loginBtn").addEventListener("click", function () {
    const email = document.getElementById("adminEmail").value;
    const password = document.getElementById("adminPassword").value;
    const errorText = document.getElementById("loginError");

    // เคลียร์ข้อความ error
    errorText.textContent = "";

    // ตรวจช่องว่าง
    if (email === "" || password === "") {
        errorText.textContent = "กรุณากรอกอีเมลและรหัสผ่าน";
        return;
    }

    // Firebase Login
    auth.signInWithEmailAndPassword(email, password)
        .then(() => {
            // สำเร็จ → ไปหน้า dashboard
            window.location.href = "dashboard.html";
        })
        .catch((error) => {
            // แสดงข้อความผิดพลาด
            errorText.textContent = "อีเมลหรือรหัสผ่านไม่ถูกต้อง";
            console.log(error.message);
        });
});
