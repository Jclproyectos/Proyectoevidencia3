// Los límites se expresan en soles e incluyen los productos con ese precio exacto.
function buscarPorPrecio(productos, minimo = 0, maximo = Infinity) {
  return productos.filter(({ precioBase }) => precioBase >= minimo && precioBase <= maximo);
}
