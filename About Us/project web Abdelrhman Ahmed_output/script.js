console.log("Gymnastirio — Page Loaded");

// Highlight active nav link
const links = document.querySelectorAll("nav ul li a");
links.forEach(link => {
  if (link.href === location.href) link.style.color = "#9cff00";
});
