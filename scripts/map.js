
import { graph } from './tiles.js'

const all_tiles = Object.keys(graph.nodes)

const neighbors = (tile, map) => {
  const northwest = [tile.x - 1, tile.y - 1]
  const north = [tile.x, tile.y - 1]
  const northeast = [tile.x + 1, tile.y - 1]
  const west = [tile.x - 1, tile.y]
  const east = [tile.x + 1, tile.y]
  const southwest = [tile.x - 1, tile.y + 1]
  const south = [tile.x, tile.y + 1]
  const southeast = [tile.x + 1, tile.y + 1]
  const coordinates = [northwest, north, northeast, west, east, southwest, south, southeast]
  const tiles = []
  for (let [cx, cy] of coordinates) {
    if (cx < 0) {
      cx = map.length + cx
    }
    if (cx > map.length - 1) {
      cx = map.length - cx
    }
    if (cy < 0) {
      cy = map.length + cy
    }
    if (cy > map.length - 1) {
      cy = map.length - cy
    }
    tiles.push(map[cx][cy])
  }
  return tiles
}

const neighbor_tiles = (tile, map) => {
  const tiles = neighbors(tile, map)
  const [nw, n, ne, w, e, sw, s, se] = tiles
  return {
    northwest: nw,
    north: n,
    northeast: ne,
    west: w,
    east: e,
    southwest: sw,
    south: s,
    southeast: se
  }
}

function create_wave_map(canvas_width, canvas_height, tile_dimension, create_tile) {
  const rows = canvas_width / tile_dimension
  const columns = canvas_height / tile_dimension
  const map = []
  for (let i = 0; i < rows; i++) {
    map[i] = []
    for (let j = 0; j < columns; j++) {
      map[i][j] = create_tile('void', i, j)
      map[i][j].quantum_state = all_tiles
      if (i === 0 || j === 0 || i === rows - 1 || j === columns - 1) {
        map[i][j] = create_tile('sea', i, j)
      } else {

      }
    }
  }
  return map
}

const reverse_direction = (direction) => {
  switch(direction){
    case 'north': {
      return 'south'
    }
    case 'south': {
      return 'north'
    }
    case 'east': {
      return 'west'
    }
    case 'west': {
      return 'east'
    }
    case 'northwest': {
      return 'southeast'
    }
    case 'southeast': {
      return 'northwest'
    }
    case 'southwest': {
      return 'northeast'
    }
    case 'northeast': {
      return 'southwest'
    }
  }
}

function lower_entropy(tile, map) {
  const neighbors = neighbor_tiles(tile, map)
  const acceptable_sources = []
  for (const direction of Object.keys(neighbors)) {
    const target = neighbors[direction].type
    if (target === 'void'){
      continue
    }
    graph.edges
    .filter((e) => {
      return  e.direction === direction && e.target === target
    })
    .map((e)=>{
      return e.source
    }).forEach((source)=>{
      if (!acceptable_sources.includes(source)){
        acceptable_sources.push(source)
      }
    })
  }
  map[tile.x][tile.y].quantum_state = acceptable_sources
}

const choose_random_element = (array) => {
  return array[Math.floor(Math.random() * array.length)];
}

function calculate_map_entropy(map) {
  for (let i = 0; i < map.length; i++) {
    for (let j = 0; j < map.length; j++) {
      if (map[i][j].quantum_state) {
        map[i][j].entropy = map[i][j].quantum_state.length / 8
      } else {
        map[i][j].entropy = 0
      }
    }
  }
}

function remaining_tiles(map) {
  return map.flat()
  .filter((a)=>{
    return a.entropy !== 0
  })
  .sort((a, b)=>{
    return a.entropy >= b.entropy ? -1 : 1
  })
}

function wave_collapse(map) {
  let list = []
  do {
    list.forEach((tile)=>{
      lower_entropy(tile, map)
    })
    calculate_map_entropy(map)
    list = remaining_tiles(map)
    const tile = list.pop()
    console.log(tile)
   
    // should be chosen while respecting edge weights... but is not
    const chosen_type = choose_random_element(tile.quantum_state)
    tile.type = chosen_type
    delete tile.quantum_state
  } while (list.length > 0);
  return map
}

function create_map(canvas_width, canvas_height, tile_dimension, create_tile) {
  let map = create_wave_map(canvas_width, canvas_height, tile_dimension, create_tile)
  map = wave_collapse(map)
  return map
}

function draw_map(ctx, map, draw_tile) {
  for (let i = 0; i < map.length; i++) {
    for (let j = 0; j < map[i].length; j++) {
      const tile = map[i][j]
      draw_tile(ctx, tile)
    }
  }
}


export { create_map, draw_map, neighbors }