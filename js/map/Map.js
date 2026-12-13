// Tên GameMap để không trùng với Map có sẵn của JavaScript
export class GameMap {
  constructor(rows) {
    this.rows = rows;
    this.width = rows[0].length;
    this.height = rows.length;
  }

  wrapColumn(x) { return (x + this.width) % this.width; }

  isWall(x, y) { return this.rows[y]?.[this.wrapColumn(x)] !== '.' ; }
}
