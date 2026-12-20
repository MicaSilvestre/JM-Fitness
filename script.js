const pista = document.querySelector(".pista");
const carrusel = document.querySelector(".carrusel");
const total = pista.children.length;
let actual = 0;
let timer;

function mostrar(i) {
  actual = (i + total) % total;
  pista.style.transform = `translateX(-${actual * 100}%)`;
}

function iniciar() {
  clearInterval(timer);
  timer = setInterval(() => mostrar(actual + 1), 4000);
}

function frenar() {
  clearInterval(timer);
}

document.querySelector(".izquierda").addEventListener("click", () => mostrar(actual - 1));
document.querySelector(".derecha").addEventListener("click", () => mostrar(actual + 1));

// Frena con el mouse encima
carrusel.addEventListener("mouseenter", frenar);
carrusel.addEventListener("mouseleave", iniciar);

// Deslizar con el dedo en el celular
let inicioX = 0;
carrusel.addEventListener("touchstart", (e) => {
  inicioX = e.touches[0].clientX;
  frenar();
});
carrusel.addEventListener("touchend", (e) => {
  const diferencia = e.changedTouches[0].clientX - inicioX;
  if (diferencia > 50) mostrar(actual - 1);
  if (diferencia < -50) mostrar(actual + 1);
  iniciar();
});

iniciar();