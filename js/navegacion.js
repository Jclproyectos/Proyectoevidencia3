function iniciarNavegacion(productos, alComprar, verTodos) {
  const btnMenuMobile = document.querySelector("#btnMenuMobile");
  const navPrincipal = document.querySelector("#navPrincipal");
  const navDropdownProductos = document.querySelector("#navDropdownProductos");
  const btnDropdownProductos = document.querySelector("#btnDropdownProductos");
  const dropdownProductList = document.querySelector("#dropdownProductList");

  // Poblar desplegable "Productos" en el menú superior
  function poblarDesplegableProductos() {
    dropdownProductList.innerHTML = "";
    for (let i = 0; i < productos.length; i++) {
      const prod = productos[i];
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dropdown-item-btn";
      btn.setAttribute("data-producto-id", prod.id);
      btn.innerHTML = `
        <span class="dropdown-item-name">${prod.nombre}</span>
        <span class="dropdown-item-meta">
          <span class="dropdown-item-price">S/ ${prod.precioBase.toLocaleString("es-PE")}</span>
          <span class="dropdown-item-cta">Comprar</span>
        </span>
      `;
      btn.addEventListener("click", () => {
        cerrarDesplegableProductos();
        cerrarMenuMovil();
        alComprar(prod.id);
      });
      li.appendChild(btn);
      dropdownProductList.appendChild(li);
    }
  }

  function cerrarDesplegableProductos() {
    navDropdownProductos.classList.remove("open");
    btnDropdownProductos.setAttribute("aria-expanded", "false");
  }

  function cerrarMenuMovil() {
    navPrincipal.classList.remove("open");
    btnMenuMobile.setAttribute("aria-expanded", "false");
  }

  // Desplegable "Productos"
  btnDropdownProductos.addEventListener("click", (e) => {
    e.stopPropagation();
    const abierto = navDropdownProductos.classList.toggle("open");
    btnDropdownProductos.setAttribute("aria-expanded", String(abierto));
  });

  document.addEventListener("click", (e) => {
    if (!navDropdownProductos.contains(e.target)) {
      cerrarDesplegableProductos();
    }
  });

  document.querySelector("[data-filtro-nav='todos']").addEventListener("click", () => {
    cerrarDesplegableProductos();
    cerrarMenuMovil();
    verTodos();
    document.querySelector("#modelos").scrollIntoView({ behavior: "smooth" });
  });

  // Menú móvil
  btnMenuMobile.addEventListener("click", () => {
    const estaAbierto = navPrincipal.classList.toggle("open");
    btnMenuMobile.setAttribute("aria-expanded", String(estaAbierto));
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key !== "Escape") return;
    if (navDropdownProductos.classList.contains("open")) {
      cerrarDesplegableProductos();
      btnDropdownProductos.focus();
    } else if (navPrincipal.classList.contains("open")) {
      cerrarMenuMovil();
      btnMenuMobile.focus();
    }
  });

  poblarDesplegableProductos();
}
