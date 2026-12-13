// Lưu trạng thái ván chơi: ready | playing | paused | won | lost
export class GameState {
  constructor() { this.reset(); }

  reset() {
    this.status = 'ready';
    this.lives = 3;
    this.frightenedTimeLeft = 0; // giây ma còn sợ
  }

  get isOver() { return this.status === 'won' || this.status === 'lost'; }
}
