export class GameLoop {
  constructor(update, render) {
    this.update = update;
    this.render = render;
    this.previousTime = 0;
  }

  start() {
    const frame = (time) => {
      // deltaTime: số giây giữa 2 khung hình, chặn tối đa 0.05 để không xuyên tường
      const deltaTime = Math.min((time - this.previousTime) / 1000, 0.05);
      this.previousTime = time;
      this.update(deltaTime);
      this.render();
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }
}
