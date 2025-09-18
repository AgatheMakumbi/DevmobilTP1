import Circle from "./class/Circle";
import Keyboard from "./class/Keyboard";
import MainLoop from "mainloop.js";
import CircleInFlatTorus from "./class/CircleInFlatTorus";

const keyboard = new Keyboard();
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
ctx.canvas.width = ctx.canvas.clientWidth;
ctx.canvas.height = ctx.canvas.clientHeight;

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

// function qui génère une vitesse aléatoire proportionnelle au rayon
function randomVelocity(scale = 0.5) {
  return {
    x: (Math.random() - 0.5) * scale ,
    y: (Math.random() - 0.5) * scale 
  };
}

// Génération des cercles
const circles = [];
for (let i = 0; i < 300; i++) {
  const radius = randomRadius();
  const velocity = randomVelocity();
  circles.push(
    new CircleInFlatTorus({
      position: randomPosition(),
      radius: radius,
      color: randomColor(),
      velocity: {
        x: velocity.x * radius/ 20,
        y: velocity.y * radius/ 20 ,
      },
      width: ctx.canvas.width,
      height: ctx.canvas.height,
    })
  );
}
//Utilisez ensuite compareRadius pour faire un tri (méthode sort) du tableau des cercles après leur génération aléatoire.
const sortedCircles = circles.sort((a, b) => a.compareRadius(b));

/* const circle = new Circle({
  position: {x: 0, y: 0},
  radius: 300,
  color: 'tomato',
  velocity: {x: 1, y: 0.1}
}); */

const onKeyPress = (dt) => {
  //WASD
  if (keyboard.isKeypressed("KeyW")) {
    
    for (let i = 0; i < circles.length; i++) {
      sortedCircles[i].setVelocity({x: 0, y: -1*sortedCircles[i].radius/50});
      sortedCircles[i].update(dt);
     
    }
  }
  if (keyboard.isKeypressed("KeyS")) {
    
    for (let i = 0; i < circles.length; i++) {
      sortedCircles[i].setVelocity({x: 0, y: 1 *sortedCircles[i].radius/50});
      sortedCircles[i].update(dt);
      
    }
  }
  if (keyboard.isKeypressed("KeyA")) {
    
    for (let i = 0; i < circles.length; i++) {
      sortedCircles[i].setVelocity({x: -1*sortedCircles[i].radius/50, y: 0});
      sortedCircles[i].update(dt);
      
     
    }
  }
  if (keyboard.isKeypressed("KeyD")) {
    
    for (let i = 0; i < circles.length; i++) {
      sortedCircles[i].setVelocity({x: 1*sortedCircles[i].radius/50, y: 0}) ;
      sortedCircles[i].update(dt);
      
    }
  }
};

 const onKeyRelease = (dt) => {
 
  if(keyboard.keys.size === 0) {
   for (let i = 0; i < circles.length; i++) {
      //sortedCircles[i].setVelocity(randomVelocity());
      sortedCircles[i].update(dt);
    }
    }
 }; 


function tickPhysic(dt) {
  ctx.canvas.width = ctx.canvas.clientWidth;
  ctx.canvas.height = ctx.canvas.clientHeight;
  onKeyPress(dt);
  //onKeyRelease(dt);
 
}

function tickRender() {
  for (let i = 0; i < circles.length; i++) {
    sortedCircles[i].draw(ctx);
  }
}


MainLoop
.setUpdate(tickPhysic)
.setDraw(tickRender)
.start();

