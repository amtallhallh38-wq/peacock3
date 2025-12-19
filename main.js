// ===== تسجيل الدخول =====
document.getElementById("loginBtn")?.addEventListener("click", () => {
  window.location.href = "login/login.html";
});

// ===== صورة البروفايل =====
document.getElementById("profileIcon")?.addEventListener("click", () => {
  window.location.href = "profile/profile.html";
});

// ===== عرض التصميم =====
document.querySelectorAll(".view-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    window.location.href = "design/design.html";
  });
});

// ===== المفضل =====
document.querySelectorAll(".fav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");
   // ===== حفظ التصميم في المفضل =====
document.querySelectorAll(".fav-btn").forEach((btn, index) => {
  btn.addEventListener("click", () => {

    // شكل القلب (يتلون)
    btn.classList.toggle("active");

    // بيانات التصميم
    const card = btn.closest(".design-card");
    const img = card.querySelector(".design-img").src;
    const name = card.querySelector(".designer-details h3").innerText;

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    const exists = favorites.find(item => item.img === img);

    if (exists) {
      // إزالة من المفضل
      favorites = favorites.filter(item => item.img !== img);
    } else {
      // إضافة للمفضل
      favorites.push({ img, name });
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
  });
});
  });
});

// ===== الإرسال (واتساب) =====
document.querySelectorAll(".send-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    window.open(
      "https://wa.me/201027524168?text=أعجبني هذا التصميم",
      "_blank"
    );
  });
});

// ===== الشريط السفلي =====
document.getElementById("homeBtn")?.addEventListener("click", () => {
  window.location.href = "index.html";
});

document.getElementById("favPageBtn")?.addEventListener("click", () => {
  window.location.href = "favorite/favorite.html";
});

document.getElementById("profileBtn")?.addEventListener("click", () => {
  window.location.href = "profile/profile.html";
});


