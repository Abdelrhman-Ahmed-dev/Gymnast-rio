document.querySelectorAll("nav a").forEach(a => {
  if (a.href === location.href) a.classList.add("active");
});

document.querySelectorAll("input, select, textarea").forEach(el => {
  el.addEventListener("focus", () => el.style.borderColor = "#d4f236");
  el.addEventListener("blur",  () => el.style.borderColor = "#eee");
});

document.querySelector(".contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const btn = this.querySelector(".submit-btn");
  btn.textContent = "Message Sent ✓";
  btn.style.background = "#25d366";
  setTimeout(() => { btn.textContent = "Send Message"; btn.style.background = "#000"; this.reset(); }, 3000);
});
