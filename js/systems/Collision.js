// Va chạm khi khoảng cách tâm < 0.6 ô
export const isColliding = (first, second) =>
  Math.hypot(first.drawX - second.drawX, first.drawY - second.drawY) < 0.6;
