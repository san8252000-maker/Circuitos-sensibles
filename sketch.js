
/*
  CIRCUITOS SENSIBLES
  p5.js - Animación e interacciones
*/

// VARIABLES

let pulso = 0;
let puntos = [];


// INICIO

function setup() {

  const contenedor = document.getElementById("circuit-canvas");

  if (contenedor) {
    let lienzo = createCanvas(
      contenedor.clientWidth,
      contenedor.clientHeight
    );

    lienzo.parent("circuit-canvas");
  }

  puntos = [
    [0.05, 0.75],
    [0.22, 0.75],
    [0.22, 0.55],
    [0.42, 0.55],
    [0.42, 0.30],
    [0.68, 0.30],
    [0.68, 0.48],
    [0.88, 0.48]
  ];

  noFill();
}


// ANIMACIÓN

function draw() {

  clear();

  if (width === 0 || height === 0) return;

  pulso += 0.012;

  // CIRCUITO PRINCIPAL

  drawingContext.shadowBlur = 12;
  drawingContext.shadowColor = "#c9ff35";

  stroke(201, 255, 53, 210);
  strokeWeight(2);
  noFill();

  beginShape();

  for (let i = 0; i < puntos.length; i++) {

    let x = puntos[i][0] * width;
    let y = puntos[i][1] * height;

    vertex(x, y);

  }

  endShape();

  // NODOS DEL CIRCUITO

  drawingContext.shadowBlur = 15;

  for (let i = 0; i < puntos.length; i++) {

    let x = puntos[i][0] * width;
    let y = puntos[i][1] * height;

    let brillo = 150 + sin(pulso * 2 + i) * 90;

    fill(201, 255, 53, brillo);
    noStroke();

    circle(x, y, 7);

  }

  // PUNTO LUMINOSO EN MOVIMIENTO

  let recorrido = (pulso * 0.13) % 1;
  let posicion = recorrido * (puntos.length - 1);

  let indice = floor(posicion);
  let fraccion = posicion - indice;

  let siguiente = min(indice + 1, puntos.length - 1);

  let x1 = puntos[indice][0] * width;
  let y1 = puntos[indice][1] * height;

  let x2 = puntos[siguiente][0] * width;
  let y2 = puntos[siguiente][1] * height;

  let px = lerp(x1, x2, fraccion);
  let py = lerp(y1, y2, fraccion);

  drawingContext.shadowBlur = 25;
  drawingContext.shadowColor = "#ffffff";

  fill(255);
  noStroke();

  circle(px, py, 8);

  // RESTAURAR SOMBRA

  drawingContext.shadowBlur = 0;

}


// ADAPTACIÓN RESPONSIVE

function windowResized() {

  const contenedor = document.getElementById("circuit-canvas");

  if (contenedor) {

    resizeCanvas(
      contenedor.clientWidth,
      contenedor.clientHeight
    );

  }

}


// MENÚ PARA CELULARES

document.addEventListener("DOMContentLoaded", () => {

  const boton = document.querySelector(".menu-toggle");
  const navbar = document.querySelector(".navbar");
  const enlaces = document.querySelectorAll(".nav-links a");

  if (boton && navbar) {

    boton.addEventListener("click", () => {

      navbar.classList.toggle("menu-open");

      boton.textContent =
        navbar.classList.contains("menu-open") ? "✕" : "☰";

    });

    enlaces.forEach(enlace => {

      enlace.addEventListener("click", () => {

        navbar.classList.remove("menu-open");
        boton.textContent = "☰";

      });

    });

  }

});
