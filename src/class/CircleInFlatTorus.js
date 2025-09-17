import Circle from "./Circle.js";

export default class CircleInFlatTorus extends Circle {
  constructor({ position, radius, color, velocity, width, height }) {
    super({ position, radius, color, velocity });
    this.width = width;
    this.height = height;
  }

  update(dt) {
    super.update(dt);

    // Wrap horizontal
    if (this.position.x < 0) {
      this.position.x = this.width;
    } else if (this.position.x > this.width) {
      this.position.x = this.width;
    }

    // Wrap vertical
    if (this.position.y > this.height) {
      this.position.y = 0;
    } else if (this.position.y < 0) {
      this.position.y = this.height;
    }
  }
}
