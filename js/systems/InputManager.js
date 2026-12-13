import { DIRECTIONS } from '../entities/Entity.js';

const KEY_DIRECTIONS = {
  ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down',
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
};

export class InputManager {
  constructor(target) {
    this.direction = null;
    this.command = null;
    target.addEventListener('keydown', (event) => {
      const name = KEY_DIRECTIONS[event.code];
      if (name) {
        this.direction = DIRECTIONS[name];
        this.command = 'start';
      } else if (event.code === 'Enter' || event.code === 'Space') {
        this.command = 'start';
      } else if (event.code === 'KeyP') {
        this.command = 'pause';
      } else return;
      event.preventDefault(); // chặn cuộn trang
    });
  }

  // Đọc lệnh một lần rồi xóa
  consumeCommand() {
    const command = this.command;
    this.command = null;
    return command;
  }
}
