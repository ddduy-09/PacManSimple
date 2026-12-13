import { Entity, DIRECTIONS, isOpposite } from './Entity.js';

const CHASE_PROBABILITY = 0.7;

export class Ghost extends Entity {
  constructor(spawn, color, releaseDelay) {
    super(spawn, 4.5);
    this.color = color;
    this.releaseDelay = releaseDelay;
    this.reset();
  }

  reset() {
    super.reset();
    this.waitTime = this.releaseDelay ?? 0;
    this.wasEaten = false;
  }

  think(deltaTime, map, target, frightened) {
    if (this.waitTime > 0) {
      this.waitTime -= deltaTime;
      return;
    }
    this.target = target;
    this.scared = frightened && !this.wasEaten;
    this.move(deltaTime, map, this.scared ? this.speed * 0.6 : this.speed);
  }

  // Tại mỗi ô: không quay đầu (trừ ngõ cụt); đuổi theo, chạy trốn hoặc đi ngẫu nhiên
  chooseDirection(map) {
    const open = Object.values(DIRECTIONS).filter(
      (direction) => direction !== DIRECTIONS.none && this.canMove(map, direction));
    const forward = open.filter((direction) => !isOpposite(this.direction, direction));
    const options = forward.length ? forward : open;

    const distance = (direction) => Math.hypot(
      this.x + direction.x - this.target.x, this.y + direction.y - this.target.y);

    if (Math.random() < CHASE_PROBABILITY) {
      const sign = this.scared ? -1 : 1;
      options.sort((first, second) => sign * (distance(first) - distance(second)));
      this.direction = options[0];
    } else {
      this.direction = options[Math.floor(Math.random() * options.length)];
    }
  }
}
