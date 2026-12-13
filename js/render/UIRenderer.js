const MESSAGES = {
  ready: 'Nhấn Enter hoặc phím mũi tên để bắt đầu',
  playing: '',
  paused: 'Tạm dừng. Nhấn P để tiếp tục',
  won: 'Bạn thắng! Nhấn Enter để chơi lại',
  lost: 'Hết mạng. Nhấn Enter để chơi lại',
};

export class UIRenderer {
  constructor(document) {
    this.score = document.getElementById('score');
    this.highScore = document.getElementById('highScore');
    this.lives = document.getElementById('lives');
    this.message = document.getElementById('message');
  }

  draw(state, scoreManager) {
    this.set(this.score, scoreManager.score);
    this.set(this.highScore, scoreManager.highScore);
    this.set(this.lives, state.lives);
    this.set(this.message, MESSAGES[state.status]);
  }

  // Chỉ cập nhật DOM (Document Object Model) khi nội dung đổi
  set(element, value) {
    if (element.textContent !== String(value)) element.textContent = value;
  }
}
