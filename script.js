// Contador de clics para comprobar que el JavaScript se carga
let clics = 0;
const btn = document.getElementById("btn");
const contador = document.getElementById("contador");

btn.addEventListener("click", () => {
  clics++;
  contador.textContent = "Clics: " + clics;
});

// Fecha actual en el pie de página
const hoy = new Date().toLocaleDateString("es-ES", {
  weekday: "long", year: "numeric", month: "long", day: "numeric"
});
document.getElementById("fecha").textContent =
  "WebStream Solutions · Desplegado en Vercel · " + hoy;
