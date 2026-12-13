const TILE = 24;

export class CanvasRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext('2d');
  }

  circle(x, y, radius, color, startAngle = 0, endAngle = Math.PI * 2) {
    const context = this.context;
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(x, y);
    context.arc(x, y, radius, startAngle, endAngle);
    context.fill();
  }

  center(value) { return value * TILE + TILE / 2; }

  draw(map, pellets, pacman, ghosts, frightened) {
    const context = this.context;
    if (this.canvas.width !== map.width * TILE) {
      this.canvas.width = map.width * TILE;
      this.canvas.height = map.height * TILE;
    }
    context.fillStyle = '#05070f';
    context.fillRect(0, 0, this.canvas.width, this.canvas.height);

    context.fillStyle = '#2438a8';
    map.rows.forEach((row, y) => [...row].forEach((tile, x) => {
      if (tile === '#') context.fillRect(x * TILE + 2, y * TILE + 2, TILE - 4, TILE - 4);
    }));

    pellets.forEach((pellet) => this.circle(
      this.center(pellet.x), this.center(pellet.y), pellet.isPower ? 7 : 3, '#ffe9b0'));

    // Miệng đóng mở theo quãng đường đi
    const mouth = 0.05 + Math.abs(Math.sin(pacman.progress * Math.PI)) * 0.8;
    const angle = Math.atan2(pacman.facing.y, pacman.facing.x);
    this.circle(this.center(pacman.drawX), this.center(pacman.drawY), 10, '#ffd83d',
      angle + mouth / 2 + 0.05, angle - mouth / 2 + Math.PI * 2);

    ghosts.forEach((ghost) => {
      const x = this.center(ghost.drawX);
      const y = this.center(ghost.drawY);
      const color = frightened && !ghost.wasEaten ? '#4a63ff' : ghost.color;
      this.circle(x, y, 10, color, Math.PI, Math.PI * 2); // đầu
      context.fillStyle = color;
      context.fillRect(x - 10, y, 20, 9); // thân
      this.circle(x - 4, y - 2, 3, '#fff');
      this.circle(x + 4, y - 2, 3, '#fff');
    });
  }
}
