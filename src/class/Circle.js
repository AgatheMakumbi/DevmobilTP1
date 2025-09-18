export default class Circle {

  constructor({position, radius, color, velocity}) {
    this.radius = radius;
    this.position = position;
    this.color = color;
    this.velocity = velocity;
  }

  //fait un setter pour la velocité
  setVelocity(velocity) {
    this.velocity = velocity;
  }

  update(dt) {
    this.position.x += dt * this.velocity.x;
    this.position.y += dt * this.velocity.y;
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2, false);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();
  }

  //codez une nouvelle méthode dans la classe Circle permettant de comparer le rayon du cercle avec celui d'un autre. (Comme d'habitude, cette méthode doit retourner un nombre négatif si le cercle this est plus petit que celui avec lequel on le compare, 0 s'il est de taille identique et un nombre positif s'il est plus grand.) 

  compareRadius(otherCircle) {
    return this.radius - otherCircle.radius;
  }

}