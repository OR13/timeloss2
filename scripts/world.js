
import { draw_grid } from "./debug.js";

import { create_tile } from "./tiles.js";
import { neighbors } from './map.js'

const create_world = ({ ctx, canvas_width, canvas_height, create_map, draw_map, tile_size, create_tile, draw_tile })=> {
  const generation = 0
  const max_generations = 1 
  const steps_per_generation = 1 
  const map = create_map(canvas_width, canvas_height, tile_size, create_tile )
  return { ctx, canvas_width, canvas_height, generation, max_generations, steps_per_generation, map, draw_tile, draw_map, tile_size }
}

const sleep = async (seconds) =>{
  return new Promise((resolve)=>{
    setTimeout(resolve, seconds * 1000)
  })
}

const count_neighbor_types = (type, neighbors)=>{
  let count = 0;
  for (const n of neighbors){
    if (n.type === type){
      count++
    }
  }
  return count
}

const sample_boolean = (chance_true) => {
  return (Math.random() < chance_true) ? true : false;
}

const update_tile = (tile, map) => {
  const tile_neighbors = neighbors(tile, map)
  const sand_neighbors = count_neighbor_types('sand', tile_neighbors)
  const water_neighbors = count_neighbor_types('sea', tile_neighbors)
  const erosion_chance = water_neighbors / 8
  const deposition_chance = sand_neighbors / 8
  const erosion_happened = sample_boolean(erosion_chance)
  if (erosion_happened){
    // console.log('erosion on ', tile)
    tile.type = 'sea'
  }

  // const deposition_happened = sample_boolean(deposition_chance)
  // if (deposition_happened){
  //   // console.log('deposition on ', tile)
  //   tile.type = 'sand'
  // }
  map[tile.x][tile.y] = create_tile(tile.type, tile.x, tile.y)
}

const evolve_world = async ({ world }) => {
  for(let generation = world.generation; generation < world.max_generations; generation++){
    console.log('generation', generation)
    for(let step = 0; step < world.steps_per_generation; step++){
      console.log('step', step)
      for (const tx in world.map){
        for (const ty in world.map){
          const tile = world.map[tx][ty]
          // update_tile(tile, world.map)
        }
      }
      world.draw_map(world.ctx, world.map, world.draw_tile)
      draw_grid(world.ctx, world.canvas_width, world.canvas_height, world.tile_size)
      // await sleep(0.025)
    }
  }
}

export { create_world, evolve_world }