const $ = (s) => document.querySelector(s);
const cfg = window.GYM_CONFIG || {};
const cleanPhone = (cfg.whatsapp || "212666082574").replace(/\D/g, "");
const waUrl = `https://wa.me/${cleanPhone}`;

$("#year").textContent = new Date().getFullYear();
$("#addressText").textContent = cfg.address || "أضف عنوان الجيم بالتفصيل هنا";
$("#mapLink").href = cfg.mapUrl || "https://share.google/82eM1njkcpxrOh0Wp";
$("#phoneLink").href = `tel:${cleanPhone}`;
$("#phoneLink").textContent = '📞 ${cfg.phoneDisplay || "+212 666 082 574"}';
$("#emailLink").href = `mailto:${cfg.email || "midoxgym@gmail.com"}`;
$("#emailLink").textContent = `✉️ ${cfg.email || "midoxgym@gmail.com"}`;
$("#whatsappLink").href = waUrl;
$("#floatWhatsApp").href = waUrl;

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menu.addEventListener("click", function () {
    nav.classList.toggle("open");

    const opened = nav.classList.contains("open");

    menu.textContent = opened ? "✕" : "☰";
    menu.setAttribute("aria-expanded", opened);
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function () {
        nav.classList.remove("open");
        menu.textContent = "☰";
        menu.setAttribute("aria-expanded", "false");
    });
});

document.querySelectorAll("[data-plan]").forEach(btn => btn.addEventListener("click", () => {
  const select = document.querySelector('select[name="plan"]');
  select.value = btn.dataset.plan;
}));

$("#bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get("name").trim();
  const phone = data.get("phone").trim();
  const plan = data.get("plan");
  const date = data.get("date") || "لم يتم تحديده";
  const email = data.get("email") || "غير مضاف";
  const message = `مرحباً MIDO X GYM، أرغب في حجز عضوية.%0Aالاسم: ${encodeURIComponent(name)}%0Aالهاتف: ${encodeURIComponent(phone)}%0Aالاشتراك: ${encodeURIComponent(plan)}%0Aموعد الزيارة: ${encodeURIComponent(date)}%0Aالبريد: ${encodeURIComponent(email)}`;
  window.open(`${waUrl}?text=${message}`, "_blank", "noopener");
});
