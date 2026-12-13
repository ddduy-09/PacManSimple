const STORAGE_KEY = 'pacmanHighScore';

export class ScoreManager {
  constructor() {
    this.highScore = Number(localStorage.getItem(STORAGE_KEY)) || 0;
    this.reset();
  }

  reset() { this.score = 0; }

  add(points) {
    this.score += points;
    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem(STORAGE_KEY, this.highScore);
    }
  }
}
