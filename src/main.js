import Circle from "./class/Circle";
import Keyboard from "./class/Keyboard";

const keyboard = new Keyboard();

//Générez ~300 cercles de positions et de couleurs pseudo-aléatoires. Pour que vos couleurs ne soient pas trop ternes, vous pouvez utiliser HSL. Pour les rayons, essayez de trouver une astuce pour que votre code génère plus de petits cercles que de grands cercles

// function qui génère une couleur aléatoire en HSL
function randomColor() {
  const h = Math.floor(Math.random() * 360);
  const s = Math.floor(Math.random() * 100);
  const l = Math.floor(Math.random() * 100);
  return `hsl(${h}, ${s}%, ${l}%)`;
}

// function qui génère un rayon aléatoire avec plus de petits cercles que de grands cercles
function randomRadius() {
  return Math.floor(Math.random() * 50) + 10;
}

// function qui génère une position aléatoire
function randomPosition() {
  return {
    x: Math.floor(Math.random() * window.innerWidth),
    y: Math.floor(Math.random() * window.innerHeight),
  };
}

// function qui génère une vitesse aléatoire
function randomVelocity() {
  return {
    x: (Math.random() - 0.5) * 2,
    y: (Math.random() - 0.5) * 2,
  };
}

// Génération des cercles
const circles = [];
for (let i = 0; i < 300; i++) {
  circles.push(
    new Circle({
      position: randomPosition(),
      radius: randomRadius(),
      color: randomColor(),
      velocity: randomVelocity(),
    })
  );
}

// utiliser les touches du clavier (keydown)
const circle = new Circle({
  position: { x: 0, y: 0 },
  radius: 300,
  color: "tomato",
  velocity: { x: 0.1, y: 1 },
});

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

ctx.canvas.width = ctx.canvas.clientWidth;
ctx.canvas.height = ctx.canvas.clientHeight;

let lastTime = 0;

function tick(time) {
  const dt = time - lastTime;
  lastTime = time;
  requestAnimationFrame(tick);
  ctx.canvas.width = ctx.canvas.clientWidth;
  ctx.canvas.height = ctx.canvas.clientHeight;
  //if pour faire bouger l'ecran si une touch est enfoncé
  if (keyboard.isKeypressed("ArrowRight")) {
    for (let i = 0; i < circles.length; i++) {
      circles[i].update(dt);
      circles[i].draw(ctx);
    }
  }
  // afficcher les cercles grace à une boucle
}

requestAnimationFrame(tick);
