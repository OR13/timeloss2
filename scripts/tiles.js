const image = new Image(); // Create new img element
image.src = "./images/atlas.png"; // Set source path

const size = 32;

const graph = {
  nodes: {
    'sea': {
      atlas: { x: 0, y: 0 }
    },
    'southwest-shore': {
      atlas: { x: 1, y: 0 }
    },
    'southeast-shore': {
      atlas: { x: 1, y: 0, r: -45 }
    },
    'northwest-shore': {
      atlas: { x: 1, y: 0, r: 45 }
    },
    'northeast-shore': {
      atlas: { x: 1, y: 0, r: -90 }
    },
    'south-shore': {
      atlas: { x: 2, y: 0 }
    },
    'north-shore': {
      atlas: { x: 2, y: 0, r:90 }
    },
    'east-shore': {
      atlas: { x: 2, y: 0, r: -45 }
    },
    'west-shore': {
      atlas: { x: 2, y: 0, r:45 }
    },
    'sand': {
      atlas: { x: 3, y: 0 }
    },
    'void': {
      atlas: { x: 0, y: 1 }
    },
  },
  edges: [

    { source: 'sea', direction: 'northwest', target: 'sea' },
    { source: 'sea', direction: 'north', target: 'sea' },
    { source: 'sea', direction: 'northeast', target: 'sea' },
    { source: 'sea', direction: 'east', target: 'sea' },
    { source: 'sea', direction: 'southeast', target: 'sea' },
    { source: 'sea', direction: 'south', target: 'sea' },
    { source: 'sea', direction: 'southwest', target: 'sea' },
    { source: 'sea', direction: 'west', target: 'sea' },

    { source: 'sand', direction: 'northwest', target: 'sand' },
    { source: 'sand', direction: 'north', target: 'sand' },
    { source: 'sand', direction: 'northeast', target: 'sand' },
    { source: 'sand', direction: 'east', target: 'sand' },
    { source: 'sand', direction: 'southeast', target: 'sand' },
    { source: 'sand', direction: 'south', target: 'sand' },
    { source: 'sand', direction: 'southwest', target: 'sand' },
    { source: 'sand', direction: 'west', target: 'sand' },

    { source: 'northwest-shore', direction: 'northwest', target: 'sea' },
    { source: 'northwest-shore', direction: 'north', target: 'sea' },
    { source: 'northwest-shore', direction: 'northeast', target: 'sea' },
    { source: 'northwest-shore', direction: 'east', target: 'north-shore' },
    { source: 'northwest-shore', direction: 'southeast', target: 'sand' },
    { source: 'northwest-shore', direction: 'south', target: 'west-shore' },
    { source: 'northwest-shore', direction: 'southwest', target: 'sea' },
    { source: 'northwest-shore', direction: 'west', target: 'sea' },

    // { source: 'northwest-shore', direction: 'east', target: 'north-shore' },
    // { source: 'northwest-shore', direction: 'northwest', target: 'sea' },
    // { source: 'northwest-shore', direction: 'west', target: 'north-shore' },
    // { source: 'northwest-shore', direction: 'west', target: 'south-shore' },

    // { source: 'north-shore', direction: 'north', target: 'sea' },
    // { source: 'north-shore', direction: 'south', target: 'sand' },

    // { source: 'northeast-shore', direction: 'north', target: 'sea' },
    // { source: 'northeast-shore', direction: 'east', target: 'sea' },
    // { source: 'northeast-shore', direction: 'northeast', target: 'sea' },

    // { source: 'east-shore', direction: 'east', target: 'sea' },
    // { source: 'east-shore', direction: 'west', target: 'sand' },

    // { source: 'southeast-shore', direction: 'south', target: 'sea' },
    // { source: 'southeast-shore', direction: 'east', target: 'sea' },
    // { source: 'southeast-shore', direction: 'southeast', target: 'sea' },

    // { source: 'south-shore', direction: 'south', target: 'sea' },
    // { source: 'south-shore', direction: 'north', target: 'sand' },

    // { source: 'southwest-shore', direction: 'south', target: 'sea' },
    // { source: 'southwest-shore', direction: 'west', target: 'sea' },
    // { source: 'southwest-shore', direction: 'southwest', target: 'sea' },

    // { source: 'west-shore', direction: 'west', target: 'sea' },
    // { source: 'west-shore', direction: 'east', target: 'sand' },

    // { source: 'sea', direction: 'west', target: 'east-shore' },

  ]
}

function create_tile(type, x, y) {
  return {
    type,
    x,
    y,
  }
}


function draw_tile(ctx, tile) {
  const { atlas } = graph.nodes[tile.type]
  draw_at_angle(ctx, atlas, tile)
}

function draw_at_angle(ctx, atlas, tile) {
  if (atlas.r === undefined){
    const sx = atlas.x * size
    const sy = atlas.y * size
    const dx = tile.x * size
    const dy = tile.y * size
    // normal draw
    ctx.drawImage(image, 
      // source
      sx, sy, size, size, 
      // dest
      dx, dy, size, size);
  }
  if (atlas.r){
    const sx = atlas.x * size
    const sy = atlas.y * size
    let dx = tile.x * size 
    let dy = tile.y * size 
    if (atlas.r === 45){
      dx = dx + size
    }
    if (atlas.r === -45){
      dy = dy + size
    }
    if (atlas.r === 90){
      dx = dx + size
      dy = dy + size
    }
    if (atlas.r === -90){
      dx = dx + size
      dy = dy + size
    }
    ctx.translate(dx, dy);
    ctx.rotate(atlas.r * Math.PI / 2);
    ctx.drawImage(image, 
      // source
      sx, sy, size, size, 
      // dest
      0, 0, size, size);
    ctx.rotate(-1 * atlas.r * Math.PI / 2);
    ctx.translate(-dx, -dy);
  }
}

function test_draw(ctx) {
  // draw_tile(ctx, { type: 'northwest-shore', x: 1, y: 1 })
  // draw_tile(ctx, { type: 'northeast-shore', x: 6, y: 1 })
  // draw_tile(ctx, { type: 'west-shore', x: 1, y: 3 })
  // draw_tile(ctx, { type: 'north-shore', x: 2, y: 1 })
  // draw_tile(ctx, { type: 'east-shore', x: 6, y: 3 })
  // draw_tile(ctx, { type: 'southwest-shore', x: 1, y: 6 })
  // draw_tile(ctx, { type: 'south-shore', x: 2, y: 6 })
  // draw_tile(ctx, { type: 'southeast-shore', x: 6, y: 6 })
}

async function tiles() {
  return new Promise((resolve) => {
    image.addEventListener("load", () => {
      resolve({
        tile_size: size,
        image,
      })
    });
  })
}

export { tiles, create_tile, draw_tile, graph, test_draw }