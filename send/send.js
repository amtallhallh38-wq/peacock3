/* 
  حماية الصفحة
  لو المستخدم مش مسجل دخول يرجعه لصفحة تسجيل الدخول
*/
if (!localStorage.getItem("loggedIn")) {
  window.location.href = "login.html";
}

/*
  جلب اسم التصميم من التخزين
*/
const designName = localStorage.getItem("selectedDesign") || "تصميم موقع";
document.getElementById("designName").innerText = designName;

/*
  فتح واتساب وإرسال التصميم
*/
function sendToWhatsApp() {
  const phone = "201027524168";
  const message = `مهتم بتصميم: ${designName}`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank");
}