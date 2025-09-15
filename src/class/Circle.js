export default class Circle {

  constructor({position, radius, color, velocity}) {
    this.radius = radius;
    this.position = position;
    this.color = color;
    this.velocity = velocity;
  }

  update(dt) {
    this.position.x += dt * this.velocity.x;
      this.position.y += dt * this.velocity.y;

    // gestion des collisions avec les bords de l'écran
    if (this.position.x - this.radius < 0 || this.position.x + this.radius > window.innerWidth) {
      this.velocity.x = -this.velocity.x;
    }
    if (this.position.y - this.radius < 0 || this.position.y + this.radius > window.innerHeight) {
      this.velocity.y = -this.velocity.y;
    }
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2, false);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();
  }

}