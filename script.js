// Animação suave ao carregar
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Log de clique no botão
document.querySelectorAll(".btn").forEach(button => {
  button.addEventListener("click", () => {
    console.log("Botão de checkout clicado");
  });
});