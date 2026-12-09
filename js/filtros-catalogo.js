function iniciarFiltrosCatalogo(productos, renderizar) {
  const botones = document.querySelectorAll("[data-filtro]");
  const minimo = document.querySelector("#precioMinimo");
  const maximo = document.querySelector("#precioMaximo");
  const estado = document.querySelector("#estadoCatalogo");
  let categoria = "todos";

  function actualizar() {
    const desde = minimo.value === "" ? 0 : minimo.valueAsNumber;
    const hasta = maximo.value === "" ? Infinity : maximo.valueAsNumber;
    const valoresValidos = minimo.validity.valid && maximo.validity.valid;
    const rangoInvertido = valoresValidos && desde > hasta;
    minimo.setAttribute("aria-invalid", String(!minimo.validity.valid || rangoInvertido));
    maximo.setAttribute("aria-invalid", String(!maximo.validity.valid || rangoInvertido));

    if (!valoresValidos || rangoInvertido) {
      renderizar([]);
      estado.textContent = rangoInvertido
        ? "El precio mínimo debe ser menor o igual al máximo."
        : "Ingresa un precio de cero o más soles, con hasta dos decimales.";
      return;
    }

    const porPrecio = buscarPorPrecio(productos, desde, hasta);
    const resultados = categoria === "todos"
      ? porPrecio
      : porPrecio.filter((producto) => producto.estilo === categoria);
    renderizar(resultados);
    if (resultados.length === 0) {
      estado.textContent = "No hay productos con estos filtros. Cambia la categoría o el rango de precios.";
    } else {
      estado.textContent = resultados.length === 1 ? "1 producto encontrado" : `${resultados.length} productos encontrados`;
    }
  }

  function seleccionarCategoria(valor) {
    categoria = valor;
    botones.forEach((boton) => {
      const activo = boton.dataset.filtro === categoria;
      boton.classList.toggle("active", activo);
      boton.setAttribute("aria-pressed", String(activo));
    });
    actualizar();
  }

  function restablecer() {
    minimo.value = "";
    maximo.value = "";
    seleccionarCategoria("todos");
  }

  botones.forEach((boton) => {
    boton.addEventListener("click", () => seleccionarCategoria(boton.dataset.filtro));
  });
  minimo.addEventListener("input", actualizar);
  maximo.addEventListener("input", actualizar);
  document.querySelector("#limpiarFiltros").addEventListener("click", restablecer);
  restablecer();
  return { restablecer };
}
