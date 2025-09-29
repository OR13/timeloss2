
import { tiles, create_tile, draw_tile, test_draw } from "./tiles.js";
import { create_map, draw_map } from "./map.js";

import { create_world, evolve_world } from "./world.js";

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

async function main() {
  console.log('🔥')
  const { atlas, tile_size } = await tiles()
  await evolve_world({
    world: create_world({
      ctx,
      canvas_width: 160,
      canvas_height: 160,
      create_map,
      draw_map,
      create_tile, 
      draw_tile,
      atlas, 
      tile_size
    })
  })

  test_draw(ctx)
}

main()