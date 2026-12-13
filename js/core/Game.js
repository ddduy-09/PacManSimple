import { GameLoop } from './GameLoop.js';
import { GameState } from './GameState.js';
import { Pacman } from '../entities/Pacman.js';
import { Ghost } from '../entities/Ghost.js';
import { InputManager } from '../systems/InputManager.js';
import { isColliding } from '../systems/Collision.js';
import { ScoreManager } from '../systems/ScoreManager.js';
import { loadMap } from '../map/MapLoader.js';
import { CanvasRenderer } from '../render/CanvasRenderer.js';
import { UIRenderer } from '../render/UIRenderer.js';

const FRIGHTENED_SECONDS = 7;
const GHOST_COLORS = ['#ff4d5e', '#ff9ad5', '#46e0e8'];

export class Game {
  constructor(document) {
    this.state = new GameState();
    this.scoreManager = new ScoreManager();
    this.input = new InputManager(window);
    this.userInterface = new UIRenderer(document);
    this.canvasRenderer = new CanvasRenderer(document.getElementById('gameCanvas'));
    this.loop = new GameLoop((deltaTime) => this.update(deltaTime), () => this.render());
    this.newMatch();
  }

  newMatch() {
    this.state.reset();
    this.scoreManager.reset();
    const level = loadMap();
    this.map = level.map;
    this.pellets = level.pellets;
    this.pacman = new Pacman(level.pacmanSpawn);
    this.ghosts = level.ghostSpawns.map(
      (spawn, index) => new Ghost(spawn, GHOST_COLORS[index % GHOST_COLORS.length], index * 2));
  }

  start() { this.loop.start(); }

  resetPositions() {
    this.pacman.reset();
    this.ghosts.forEach((ghost) => ghost.reset());
    this.state.frightenedTimeLeft = 0;
  }

  handleCommands() {
    const command = this.input.consumeCommand();
    if (command === 'start') {
      if (this.state.isOver) this.newMatch();
      else if (this.state.status === 'ready') this.state.status = 'playing';
    }
    if (command === 'pause') {
      if (this.state.status === 'playing') this.state.status = 'paused';
      else if (this.state.status === 'paused') this.state.status = 'playing';
    }
  }

  update(deltaTime) {
    this.handleCommands();
    if (this.state.status !== 'playing') return;

    this.state.frightenedTimeLeft = Math.max(0, this.state.frightenedTimeLeft - deltaTime);
    const frightened = this.state.frightenedTimeLeft > 0;

    this.pacman.requestedDirection = this.input.direction ?? this.pacman.requestedDirection;
    this.pacman.update(deltaTime, this.map);
    this.eatPellets();
    this.ghosts.forEach((ghost) => ghost.think(deltaTime, this.map, this.pacman, frightened));
    this.checkGhostCollisions();

    if (this.pellets.length === 0) this.state.status = 'won';
  }

  eatPellets() {
    const index = this.pellets.findIndex((pellet) => isColliding(this.pacman, pellet));
    if (index === -1) return;
    const [pellet] = this.pellets.splice(index, 1);
    this.scoreManager.add(pellet.points);
    if (pellet.isPower) {
      this.state.frightenedTimeLeft = FRIGHTENED_SECONDS;
      this.ghosts.forEach((ghost) => { ghost.wasEaten = false; });
    }
  }

  checkGhostCollisions() {
    for (const ghost of this.ghosts) {
      if (!isColliding(this.pacman, ghost)) continue;
      // Ma đã bị ăn và hồi sinh thì không còn sợ trong đợt này
      if (this.state.frightenedTimeLeft > 0 && !ghost.wasEaten) {
        this.scoreManager.add(200);
        ghost.reset();
        ghost.wasEaten = true;
        continue;
      }
      this.state.lives -= 1;
      if (this.state.lives === 0) this.state.status = 'lost';
      else {
        this.resetPositions();
        this.input.direction = null;
        this.state.status = 'ready';
      }
      return;
    }
  }

  render() {
    this.canvasRenderer.draw(this.map, this.pellets, this.pacman, this.ghosts,
      this.state.frightenedTimeLeft > 0);
    this.userInterface.draw(this.state, this.scoreManager);
  }
}
