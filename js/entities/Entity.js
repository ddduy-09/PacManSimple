export const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
  none: { x: 0, y: 0 },
};

export const isOpposite = (first, second) =>
  first !== DIRECTIONS.none && first.x === -second.x && first.y === -second.y;

// Di chuyển theo ô: (x, y) là ô xuất phát, progress (0..1) là quãng đã đi sang ô kế
export class Entity {
  constructor(spawn, speed = 0) {
    this.spawn = spawn;
    this.speed = speed; // ô/giây
    this.reset();
  }

  reset() {
    this.x = this.spawn.x;
    this.y = this.spawn.y;
    this.direction = DIRECTIONS.none;
    this.progress = 0;
  }

  get drawX() { return this.x + this.direction.x * this.progress; }
  get drawY() { return this.y + this.direction.y * this.progress; }

  canMove(map, direction) {
    return !map.isWall(this.x + direction.x, this.y + direction.y);
  }

  // Lớp con ghi đè để chọn hướng khi đứng giữa ô
  chooseDirection() {}

  move(deltaTime, map, speed = this.speed) {
    if (this.progress === 0) {
      this.chooseDirection(map);
      if (!this.canMove(map, this.direction)) this.direction = DIRECTIONS.none;
    }
    if (this.direction === DIRECTIONS.none) return;
    this.progress += speed * deltaTime;
    if (this.progress >= 1) {
      this.x = map.wrapColumn(this.x + this.direction.x); // đường hầm 2 bên
      this.y += this.direction.y;
      this.progress = 0;
    }
  }
}
