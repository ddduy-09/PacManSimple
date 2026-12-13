import { Entity, DIRECTIONS, isOpposite } from './Entity.js';

export class Pacman extends Entity {
  constructor(spawn) { super(spawn, 5.5); }

  reset() {
    super.reset();
    this.requestedDirection = DIRECTIONS.none;
    this.facing = DIRECTIONS.left;
  }

  chooseDirection(map) {
    if (this.canMove(map, this.requestedDirection)) this.direction = this.requestedDirection;
  }

  update(deltaTime, map) {
    // Cho phép quay đầu ngay giữa 2 ô
    if (this.progress > 0 && isOpposite(this.direction, this.requestedDirection)) {
      this.x = map.wrapColumn(this.x + this.direction.x);
      this.y += this.direction.y;
      this.progress = 1 - this.progress;
      this.direction = this.requestedDirection;
    }
    this.move(deltaTime, map);
    if (this.direction !== DIRECTIONS.none) this.facing = this.direction;
  }
}
