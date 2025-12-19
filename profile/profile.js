
// ===== تغيير صورة البروفايل =====
const changeImageBtn = document.getElementById("changeImageBtn");
const imageInput = document.getElementById("imageInput");
const profileImage = document.getElementById("profileImage");

changeImageBtn.onclick = () => {
  imageInput.click();
};

imageInput.onchange = () => {
  const file = imageInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      profileImage.src = reader.result;
      // حفظ مؤقت
      localStorage.setItem("profileImage", reader.result);
    };
    reader.readAsDataURL(file);
  }
};

// تحميل الصورة المحفوظة
const savedImage = localStorage.getItem("profileImage");
if (savedImage) {
  profileImage.src = savedImage;
}

// ===== زر النشر بالباسورد =====
const PUBLISH_PASSWORD = "peacock2025";

document.getElementById("publishBtn").onclick = () => {
  const pass = prompt("ادخل باسورد النشر");

  if (pass === PUBLISH_PASSWORD) {
    window.location.href = "../send/send.html";
  } else if (pass !== null) {
    alert("❌ باسورد غلط");
  }
};
