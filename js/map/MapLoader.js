import { GameMap } from './Map.js';
import { Pellet } from '../entities/Pellet.js';

// # tường, . hạt, o hạt năng lượng, P Pac-Man, G ma, khoảng trắng: ô trống
const LEVEL = [
  '###################',
  '#o.......#.......o#',
  '#.##.###.#.###.##.#',
  '#.................#',
  '#.##.#.#####.#.##.#',
  '#....#...#...#....#',
  '####.###.#.###.####',
  '....... GGG .......',
  '####.#.#####.#.####',
  '#........#........#',
  '#.##.###.#.###.##.#',
  '#o.#.....P.....#.o#',
  '##.#.#.#####.#.#.##',
  '#....#...#...#....#',
  '#.######.#.######.#',
  '#.................#',
  '###################',
];

export function loadMap(level = LEVEL) {
  const pellets = [];
  const ghostSpawns = [];
  let pacmanSpawn;

  level.forEach((row, y) => [...row].forEach((tile, x) => {
    if (tile === '.' || tile === 'o') pellets.push(new Pellet({ x, y }, tile === 'o'));
    if (tile === 'G') ghostSpawns.push({ x, y });
    if (tile === 'P') pacmanSpawn = { x, y };
  }));

  // GameMap chỉ cần phân biệt tường (#) và đường đi (.)
  const map = new GameMap(level.map((row) => row.replace(/[^#]/g, '.')));
  return { map, pellets, pacmanSpawn, ghostSpawns };
}
