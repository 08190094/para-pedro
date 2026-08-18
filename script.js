function decirSi() {
  // Pequeña animación antes de pasar a la siguiente página
  document.querySelector(".tarjeta").style.transform = "scale(0.9)";
  document.querySelector(".tarjeta").style.opacity = "0";

  setTimeout(() => {
    window.location.href = "amor.html";
  }, 500);
}

function decirNo() {
  const botonNo = document.getElementById("btnNo");
  const mensaje = document.getElementById("mensaje");

  mensaje.textContent = "Mmm... inténtalo otra vez 🤨💜";

  // El botón cambia de posición
  const x = Math.random() * 120 - 60;
  const y = Math.random() * 80 - 40;

  botonNo.style.transform = `translate(${x}px, ${y}px)`;
}

/* =====================================
   PARTÍCULAS
===================================== */

const contenedorParticulas = document.getElementById("particulas");

if (contenedorParticulas) {
  for (let i = 0; i < 35; i++) {
    const particula = document.createElement("span");

    particula.classList.add("particula");

    particula.style.left = Math.random() * 100 + "%";

    particula.style.top = Math.random() * 100 + "%";

    particula.style.animationDelay = Math.random() * 5 + "s";

    contenedorParticulas.appendChild(particula);
  }
}

/* =====================================
   BOTÓN DE MÚSICA
===================================== */

let musica = new Audio("musica/Yiruma.mp3");
musica.loop = true;

function activarMusica() {
  if (musica.paused) {
    musica.play();
  } else {
    musica.pause();
  }
}

window.addEventListener("load", () => {
  musica.play().catch(() => {
    console.log("El navegador bloqueó el inicio automático de la música.");
  });
});



function abrirCarta() {
  const modal = document.getElementById("modalCarta");

  modal.classList.add("mostrar");
}

function cerrarCarta() {
  const modal = document.getElementById("modalCarta");

  modal.classList.remove("mostrar");
}
