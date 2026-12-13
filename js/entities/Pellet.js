import { Entity } from './Entity.js';

export class Pellet extends Entity {
  constructor(position, isPower = false) {
    super(position);
    this.isPower = isPower;
    this.points = isPower ? 50 : 10;
  }
}
