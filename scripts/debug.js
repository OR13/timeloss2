function draw_grid(ctx, canvas_width, canvas_height, tile_size) {
  for (let i = 0; i < canvas_width / tile_size; i++) {
    for (let j = 0; j < canvas_height / tile_size; j++) {
      ctx.strokeStyle = "black";
      ctx.rect(i * tile_size, j * tile_size, 32, 32);
      ctx.stroke();
    }
  }
}

export { draw_grid  }