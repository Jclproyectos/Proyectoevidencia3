/**
 * PROYECTO: Ray-Ban Meta (Gen 3) & Ecosistema Tech - E-Commerce Interactivo 3D
 */

const CODIGO_DESCUENTO_VALIDO = "META2026";
const PORCENTAJE_DESCUENTO_PROMO = 0.10;

const CATALOGO_MODELOS = [
  {
    id: "wayfarer",
    estilo: "Lentes IA",
    nombre: "Ray-Ban Meta Wayfarer (Gen 3)",
    acabado: "Matte Black • Lentes G-15 • HUD 3D",
    descripcion: "Diseño icónico con cámara Ultra-HD 4K de 16 MP, pantalla HUD micro-LED y audio espacial abierto.",
    precioBase: 1499,
    shape3d: "glasses",
    frameFill: "url(#frameGrad)",
    lensFill: "url(#lensGrad)",
    hudTitle: "HUD 3D: RAY-BAN META",
    hudSub: "16MP 4K • Audio Espacial",
    spec1: "Sensor 16MP 4K",
    spec2: "Micro-LED HUD"
  },
  {
    id: "headliner",
    estilo: "Lentes IA",
    nombre: "Ray-Ban Meta Headliner (Gen 3)",
    acabado: "Warm Stone • Transitions® Gen S™",
    descripcion: "Silueta redondeada ultraligera con cristales fotocromáticos adaptables y traducción simultánea en vivo.",
    precioBase: 1599,
    shape3d: "glasses",
    frameFill: "#475569",
    lensFill: "url(#lensGrad)",
    hudTitle: "HUD 3D: HEADLINER",
    hudSub: "Transitions Gen S • Live AI",
    spec1: "Transitions Gen S",
    spec2: "Traducción en Vivo"
  },
  {
    id: "skyler",
    estilo: "Lentes IA",
    nombre: "Ray-Ban Meta Skyler Cat-Eye (Gen 3)",
    acabado: "Shiny Chalky Gray • Gradiente Zafiro",
    descripcion: "Estética vanguardista con 8 horas de batería continua, resistencia IP67 y control táctil capacitivo.",
    precioBase: 1649,
    shape3d: "glasses",
    frameFill: "#334155",
    lensFill: "url(#visorGrad)",
    hudTitle: "HUD 3D: SKYLER CAT-EYE",
    hudSub: "IP67 • 8h Batería",
    spec1: "Resistencia IP67",
    spec2: "8h Autonomía"
  },
  {
    id: "meta-quest-3",
    estilo: "Realidad XR/VR",
    nombre: "Meta Quest 3",
    acabado: "Realidad Mixta • Ópticas Pancake 3D",
    descripcion: "Visor de realidad mixta y VR con passthrough a color de alta definición, audio espacial y controles táctiles.",
    precioBase: 2299,
    shape3d: "visor",
    frameFill: "url(#visorGrad)",
    lensFill: "url(#lensGrad)",
    hudTitle: "XR 3D: META QUEST 3",
    hudSub: "Mixed Reality • 120Hz",
    spec1: "Passthrough Color",
    spec2: "Ópticas Pancake"
  },
  {
    id: "meta-vr-glasses",
    estilo: "Realidad XR/VR",
    nombre: "Meta VR Glasses",
    acabado: "Visor Ligero VR • Campo Amplio 3D",
    descripcion: "Gafas de realidad virtual de perfil estilizado diseñadas para inmersión visual, entretenimiento y entornos interactivos.",
    precioBase: 2599,
    shape3d: "visor",
    frameFill: "url(#lensGrad)",
    lensFill: "url(#visorGrad)",
    hudTitle: "VR 3D: META VR GLASSES",
    hudSub: "Ultra-Light VR • Spatial",
    spec1: "Perfil Compacto",
    spec2: "Óptica Espacial"
  },
  {
    id: "oakley-meta",
    estilo: "Lentes IA",
    nombre: "Oakley Meta",
    acabado: "Performance Sport • Prizm™ + IA",
    descripcion: "Gafas deportivas inteligentes con ajuste de alto agarre, óptica de alto contraste y captura manos libres en movimiento.",
    precioBase: 1799,
    shape3d: "glasses",
    frameFill: "#1e293b",
    lensFill: "url(#visorGrad)",
    hudTitle: "HUD 3D: OAKLEY META",
    hudSub: "Sport Telemetry • 4K",
    spec1: "Óptica Deportiva",
    spec2: "Captura en Acción"
  },
  {
    id: "muse-charm",
    estilo: "Wearables IA",
    nombre: "Muse Charm",
    acabado: "Wearable Inteligente • Diseño Compacto",
    descripcion: "Accesorio inteligente portátil centrado en seguimiento de bienestar, alertas discretas y conectividad diaria.",
    precioBase: 899,
    shape3d: "wearable",
    frameFill: "url(#frameGrad)",
    lensFill: "url(#lensGrad)",
    hudTitle: "3D: MUSE CHARM",
    hudSub: "Smart Wearable • Sync",
    spec1: "Formato Compacto",
    spec2: "Bienestar Continuo"
  },
  {
    id: "meta-neural-band",
    estilo: "Wearables IA",
    nombre: "Meta Neural Band",
    acabado: "Banda Neural de Muñeca • Gestos",
    descripcion: "Brazalete inteligente de muñeca para interacción gestual sutil y control natural con dispositivos conectados e IA.",
    precioBase: 1199,
    shape3d: "wearable",
    frameFill: "url(#visorGrad)",
    lensFill: "url(#lensGrad)",
    hudTitle: "3D: META NEURAL BAND",
    hudSub: "Gesture Control • Low-Lat",
    spec1: "Control Gestual",
    spec2: "Baja Latencia"
  },
  {
    id: "apple-vision-pro",
    estilo: "Realidad XR/VR",
    nombre: "Apple Vision Pro",
    acabado: "Computación Espacial • Micro-OLED",
    descripcion: "Visor de computación espacial con pantallas micro-OLED de ultra alta densidad, seguimiento ocular y audio espacial.",
    precioBase: 13999,
    shape3d: "visor",
    frameFill: "url(#frameGrad)",
    lensFill: "url(#visorGrad)",
    hudTitle: "XR 3D: APPLE VISION PRO",
    hudSub: "Spatial OS • Micro-OLED",
    spec1: "Micro-OLED 4K+",
    spec2: "Eye & Hand Tracking"
  },
  {
    id: "iphone-18-pro-max",
    estilo: "Smartphones & Robótica",
    nombre: "iPhone 18 Pro Max",
    acabado: "Titanio Pro • Cámara Pro & IA",
    descripcion: "Smartphone insignia de gran formato con sistema de cámara avanzado, pantalla ProMotion y procesamiento de IA.",
    precioBase: 5899,
    shape3d: "phone",
    frameFill: "url(#frameGrad)",
    lensFill: "url(#lensGrad)",
    hudTitle: "3D: IPHONE 18 PRO MAX",
    hudSub: "Pro Camera • AI Engine",
    spec1: "Pantalla Pro Max",
    spec2: "Cámara Pro Avanzada"
  },
  {
    id: "samsung-galaxy-s26-ultra",
    estilo: "Smartphones & Robótica",
    nombre: "Samsung Galaxy S26 Ultra",
    acabado: "Cobalt Violet • Privacy Display 6.9\" & S Pen",
    descripcion: "Flagship Ultra con Snapdragon 8 Elite Gen 5, pantalla Privacy Display QHD+, cámara de 200 MP f/1.4, S Pen y Galaxy AI.",
    precioBase: 5699,
    shape3d: "phone",
    frameFill: "url(#galaxyVioletGrad)",
    lensFill: "url(#visorGrad)",
    hudTitle: "3D: GALAXY S26 ULTRA",
    hudSub: "200MP f/1.4 • Privacy Display",
    spec1: "Privacy Display 6.9\"",
    spec2: "200MP + S Pen + Galaxy AI"
  },
  {
    id: "galaxy-xr",
    estilo: "Realidad XR/VR",
    nombre: "Galaxy XR",
    acabado: "Plataforma XR • Visión Multimodal",
    descripcion: "Dispositivo de realidad extendida pensado para experiencias inmersivas, productividad multitarea y asistencia inteligente.",
    precioBase: 6499,
    shape3d: "visor",
    frameFill: "url(#lensGrad)",
    lensFill: "url(#visorGrad)",
    hudTitle: "XR 3D: GALAXY XR",
    hudSub: "Extended Reality • AI",
    spec1: "Multitarea XR",
    spec2: "Audio Inmersivo"
  },
  {
    id: "samsung-ballie",
    estilo: "Smartphones & Robótica",
    nombre: "Samsung Ballie",
    acabado: "Robot Esférico Autónomo • Proyector",
    descripcion: "Compañero robótico esférico inteligente con desplazamiento autónomo, sensores visuales y proyección en superficies.",
    precioBase: 4299,
    shape3d: "sphere",
    frameFill: "url(#frameGrad)",
    lensFill: "url(#lensGrad)",
    hudTitle: "3D: SAMSUNG BALLIE",
    hudSub: "Smart Sphere • Autónomo",
    spec1: "Movimiento Autónomo",
    spec2: "Proyección Inteligente"
  }
];

const COMANDOS_META_AI = [
  {
    frase: "«Hey Meta, traduce este cartel del japonés al español en mi pantalla HUD.»",
    hud: "TRADUCCIÓN: Salida Norte →"
  },
  {
    frase: "«Hey Meta, abre la vista 3D del producto y llévame al formulario de compra.»",
    hud: "E-COMMERCE 3D: LISTO"
  },
  {
    frase: "«Hey Meta, compara Meta Quest 3, Apple Vision Pro y Galaxy XR en el catálogo.»",
    hud: "XR / VR: 3 MODELOS ACTIVOS"
  },
  {
    frase: "«Hey Meta, aplica el código META2026 para obtener 10% de descuento en mi pedido.»",
    hud: "PROMO META2026: -10% DTO"
  }
];

let historialReservas = [];
let indiceComandoActual = 0;
let productoActivo3DId = "wayfarer";

// Selección moderna del DOM
const btnMenuMobile = document.querySelector("#btnMenuMobile");
const navPrincipal = document.querySelector("#navPrincipal");
const navDropdownProductos = document.querySelector("#navDropdownProductos");
const btnDropdownProductos = document.querySelector("#btnDropdownProductos");
const dropdownProductList = document.querySelector("#dropdownProductList");

const btnSimularIA = document.querySelector("#btnSimularIA");
const textoIA = document.querySelector("#textoIA");
const voiceBars = document.querySelector("#voiceBars");
const hudTituloSvg = document.querySelector("#hudTituloSvg");
const hudTextoSvg = document.querySelector("#hudTextoSvg");
const glassesStage = document.querySelector("#glassesStage");
const glasses3dWrapper = document.querySelector("#glasses3dWrapper");
const badge3dProducto = document.querySelector("#badge3dProducto");
const btnComprarDesde3D = document.querySelector("#btnComprarDesde3D");
const stageSpec1 = document.querySelector("#stageSpec1");
const stageSpec2 = document.querySelector("#stageSpec2");
const chips3d = document.querySelectorAll(".chip-3d");

const modelos3dItems = document.querySelectorAll(".model-3d-item");

const catalogoGrid = document.querySelector("#catalogoGrid");
const botonesFiltro = document.querySelectorAll(".filter-btn");
const triggersAcordeon = document.querySelectorAll(".accordion-trigger");

const formPedido = document.querySelector("#formPedido");
const selectModelo = document.querySelector("#selectModelo");
const inputCantidad = document.querySelector("#cantidadUnidades");
const selectCristal = document.querySelector("#tipoCristal");
const inputPromo = document.querySelector("#codigoPromo");
const mensajesError = document.querySelector("#mensajesError");
const listaPedidosConfirmados = document.querySelector("#listaPedidosConfirmados");
const pillProductoActivo = document.querySelector("#pillProductoActivo");

function buscarProductoPorId(id) {
  return CATALOGO_MODELOS.find((item) => item.id === id) || CATALOGO_MODELOS[0];
}

// Poblar opciones del <select> del formulario de compra
function poblarSelectProductos() {
  selectModelo.innerHTML = "";
  for (let i = 0; i < CATALOGO_MODELOS.length; i++) {
    const prod = CATALOGO_MODELOS[i];
    const opt = document.createElement("option");
    opt.value = prod.id;
    opt.setAttribute("data-precio", String(prod.precioBase));
    opt.textContent = `${prod.nombre} — S/ ${prod.precioBase.toLocaleString("es-PE")}`;
    selectModelo.appendChild(opt);
  }
}

// Poblar desplegable "Productos" en el menú superior
function poblarDesplegableProductos() {
  dropdownProductList.innerHTML = "";
  for (let i = 0; i < CATALOGO_MODELOS.length; i++) {
    const prod = CATALOGO_MODELOS[i];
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
      seleccionarProductoParaCompra(prod.id, true);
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

// Actualiza la escena 3D estilo Ray-Ban Meta con el producto seleccionado
function actualizarEscena3D(productoId) {
  const prod = buscarProductoPorId(productoId);
  productoActivo3DId = prod.id;

  modelos3dItems.forEach((grupo) => {
    grupo.style.display = grupo.getAttribute("data-model-3d") === prod.id ? "block" : "none";
  });

  badge3dProducto.textContent = `VISTA 3D • ${prod.nombre.toUpperCase()}`;
  hudTituloSvg.textContent = prod.hudTitle;
  hudTextoSvg.textContent = prod.hudSub;
  stageSpec1.textContent = prod.spec1;
  stageSpec2.textContent = prod.spec2;

  chips3d.forEach((chip) => {
    chip.classList.toggle("active", chip.getAttribute("data-3d-id") === prod.id);
  });

  // Pulso sutil de rotación 3D al cambiar de producto
  glasses3dWrapper.style.transform = "rotateX(8deg) rotateY(-12deg) scale(1.04)";
  setTimeout(() => {
    glasses3dWrapper.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  }, 420);
}

// Selecciona un producto: actualiza 3D, formulario de compra y desplaza a #reserva si se solicita
function seleccionarProductoParaCompra(productoId, irAlFormulario = true) {
  const prod = buscarProductoPorId(productoId);
  selectModelo.value = prod.id;
  actualizarEscena3D(prod.id);
  actualizarResumenDOM();
  resaltarTarjetaActiva(prod.id);

  if (irAlFormulario) {
    const seccionReserva = document.querySelector("#reserva");
    seccionReserva.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      document.querySelector("#clienteNombre").focus({ preventScroll: true });
    }, 450);
  }
}

function resaltarTarjetaActiva(productoId) {
  catalogoGrid.querySelectorAll(".product-card").forEach((card) => {
    card.classList.toggle("selected-card", card.getAttribute("data-id") === productoId);
  });
}

// Estructura switch para costo adicional de pack / opción
function obtenerCostoCristal(tipoCristal) {
  let costoAdicional = 0;
  switch (tipoCristal) {
    case "transitions":
      costoAdicional = 250;
      break;
    case "receta":
      costoAdicional = 320;
      break;
    case "estandar":
    default:
      costoAdicional = 0;
      break;
  }
  return costoAdicional;
}

// Función modular de cotización
function calcularCotizacionTotal(precioUnitario, extraCristal, cantidadRaw, codigoTexto) {
  const cantidad = parseInt(cantidadRaw, 10) || 1;
  const subtotal = (Number(precioUnitario) + Number(extraCristal)) * cantidad;
  let descuento = 0;

  if (cantidad >= 5) {
    descuento = subtotal * 0.15;
  } else if (cantidad >= 3) {
    descuento = subtotal * 0.08;
  } else {
    descuento = 0;
  }

  if (codigoTexto.trim().toUpperCase() === CODIGO_DESCUENTO_VALIDO && subtotal > 0) {
    descuento += subtotal * PORCENTAJE_DESCUENTO_PROMO;
  }

  const totalFinal = subtotal - descuento;
  return { cantidad, subtotal, descuento, totalFinal };
}

// Renderizado del catálogo usando bucle for
function renderizarCatalogo(filtroEstilo) {
  catalogoGrid.innerHTML = "";

  for (let i = 0; i < CATALOGO_MODELOS.length; i++) {
    const producto = CATALOGO_MODELOS[i];
    if (filtroEstilo === "todos" || producto.estilo === filtroEstilo) {
      const card = document.createElement("article");
      card.className = "product-card";
      if (producto.id === selectModelo.value) {
        card.classList.add("selected-card");
      }
      card.setAttribute("data-id", producto.id);
      card.innerHTML = `
        <div>
          <span class="product-tag">${producto.estilo} • ${producto.acabado}</span>
          <h3>${producto.nombre}</h3>
          <p>${producto.descripcion}</p>
        </div>
        <div>
          <p class="product-price">S/ ${producto.precioBase.toLocaleString("es-PE")}</p>
          <button type="button" class="btn btn-primary btn-shimmer btn-seleccionar" data-modelo-id="${producto.id}">
            Comprar este producto
          </button>
        </div>
      `;

      // Clic en toda la tarjeta o en el botón lleva al formulario de compra con el producto elegido
      card.addEventListener("click", (ev) => {
        if (!ev.target.closest(".btn-seleccionar")) {
          seleccionarProductoParaCompra(producto.id, true);
        }
      });

      catalogoGrid.appendChild(card);
    }
  }

  catalogoGrid.querySelectorAll(".btn-seleccionar").forEach((boton) => {
    boton.addEventListener("click", (ev) => {
      ev.stopPropagation();
      seleccionarProductoParaCompra(boton.getAttribute("data-modelo-id"), true);
    });
  });
}

function actualizarResumenDOM() {
  const opcionSeleccionada = selectModelo.options[selectModelo.selectedIndex];
  const nombreModelo = opcionSeleccionada.text.split("—")[0].trim();
  const precioBase = Number(opcionSeleccionada.getAttribute("data-precio"));
  const extraCristal = obtenerCostoCristal(selectCristal.value);
  const calculo = calcularCotizacionTotal(precioBase, extraCristal, inputCantidad.value, inputPromo.value);

  pillProductoActivo.textContent = `Comprando: ${nombreModelo}`;
  document.querySelector("#resModelo").textContent = nombreModelo;
  document.querySelector("#resPrecioUnit").textContent = precioBase.toFixed(2);
  document.querySelector("#resExtraCristal").textContent = extraCristal.toFixed(2);
  document.querySelector("#resCantidad").textContent = calculo.cantidad;
  document.querySelector("#resDescuento").textContent = calculo.descuento.toFixed(2);
  document.querySelector("#resTotal").textContent = calculo.totalFinal.toFixed(2);

  if (opcionSeleccionada.value !== productoActivo3DId) {
    actualizarEscena3D(opcionSeleccionada.value);
  }
  resaltarTarjetaActiva(opcionSeleccionada.value);
}

// Renderizado del historial usando bucle while
function renderizarHistorialPedidos() {
  listaPedidosConfirmados.innerHTML = "";
  if (historialReservas.length === 0) {
    listaPedidosConfirmados.innerHTML = '<li class="empty-msg">Aún no hay compras registradas en esta sesión.</li>';
    return;
  }

  let idx = 0;
  while (idx < historialReservas.length) {
    const item = historialReservas[idx];
    const li = document.createElement("li");
    li.innerHTML = `<strong>#${idx + 1} ${item.cliente}</strong> — ${item.cantidad}x ${item.modelo} (Total: <strong>S/ ${item.total.toFixed(2)}</strong>)`;
    listaPedidosConfirmados.appendChild(li);
    idx++;
  }
}

// ==========================================================================
// EVENTOS INTERACTIVOS Y ANIMACIONES 3D
// ==========================================================================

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
  botonesFiltro.forEach((b) => b.classList.toggle("active", b.getAttribute("data-filtro") === "todos"));
  renderizarCatalogo("todos");
  document.querySelector("#modelos").scrollIntoView({ behavior: "smooth" });
});

// Rotación 3D interactiva al mover el mouse sobre la vitrina
glassesStage.addEventListener("mousemove", (e) => {
  const rect = glassesStage.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const rotateY = ((x / rect.width) - 0.5) * 24;
  const rotateX = (0.5 - (y / rect.height)) * 18;
  glasses3dWrapper.style.transform = `rotateX(${rotateX.toFixed(1)}deg) rotateY(${rotateY.toFixed(1)}deg) scale(1.04)`;
});

glassesStage.addEventListener("mouseleave", () => {
  glasses3dWrapper.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
});

// Chips rápidos de vista 3D
chips3d.forEach((chip) => {
  chip.addEventListener("click", () => {
    const id = chip.getAttribute("data-3d-id");
    actualizarEscena3D(id);
    selectModelo.value = id;
    actualizarResumenDOM();
  });
});

// Comprar directamente el producto mostrado en 3D
btnComprarDesde3D.addEventListener("click", () => {
  seleccionarProductoParaCompra(productoActivo3DId, true);
});

// Menú móvil
btnMenuMobile.addEventListener("click", () => {
  const estaAbierto = navPrincipal.classList.toggle("open");
  btnMenuMobile.setAttribute("aria-expanded", String(estaAbierto));
});

// Simulador de voz Meta AI + actualización del visor HUD 3D
btnSimularIA.addEventListener("click", () => {
  const item = COMANDOS_META_AI[indiceComandoActual];
  textoIA.innerHTML = `<strong>Meta AI Activa:</strong> ${item.frase}`;
  hudTextoSvg.textContent = item.hud;

  voiceBars.classList.add("speaking");
  setTimeout(() => {
    voiceBars.classList.remove("speaking");
  }, 2400);

  indiceComandoActual = (indiceComandoActual + 1) % COMANDOS_META_AI.length;
});

// Filtros del catálogo
botonesFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    botonesFiltro.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderizarCatalogo(btn.getAttribute("data-filtro"));
  });
});

// Desglosables (Acordeones)
triggersAcordeon.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const panel = document.querySelector(`#${trigger.getAttribute("aria-controls")}`);
    const abierto = trigger.getAttribute("aria-expanded") === "true";
    trigger.setAttribute("aria-expanded", String(!abierto));
    panel.classList.toggle("open");
  });
});

// Actualización reactiva del cotizador
[selectModelo, inputCantidad, selectCristal, inputPromo].forEach((control) => {
  control.addEventListener("input", actualizarResumenDOM);
});

// Validación y envío del formulario
formPedido.addEventListener("submit", (evento) => {
  evento.preventDefault();
  mensajesError.classList.remove("visible");

  const nombre = document.querySelector("#clienteNombre").value.trim();
  const correo = document.querySelector("#clienteCorreo").value.trim();
  const cantidad = parseInt(inputCantidad.value, 10);
  const acepto = document.querySelector("#aceptoTerminos").checked;

  if (nombre.length < 3) {
    mensajesError.textContent = "Error: Ingresa un nombre válido de al menos 3 caracteres.";
    mensajesError.classList.add("visible");
    return;
  }
  if (!correo.includes("@") || !correo.includes(".")) {
    mensajesError.textContent = "Error: El correo debe incluir un formato válido (ej. nombre@dominio.com).";
    mensajesError.classList.add("visible");
    return;
  }
  if (isNaN(cantidad) || cantidad < 1 || cantidad > 10) {
    mensajesError.textContent = "Error: La cantidad de unidades debe estar entre 1 y 10.";
    mensajesError.classList.add("visible");
    return;
  }
  if (!acepto) {
    mensajesError.textContent = "Error: Debes aceptar los términos de garantía y privacidad.";
    mensajesError.classList.add("visible");
    return;
  }

  const opcionSeleccionada = selectModelo.options[selectModelo.selectedIndex];
  const nombreModelo = opcionSeleccionada.text.split("—")[0].trim();
  const totalCalculado = Number(document.querySelector("#resTotal").textContent);

  historialReservas.push({ cliente: nombre, correo, modelo: nombreModelo, cantidad, total: totalCalculado });
  renderizarHistorialPedidos();
  formPedido.reset();
  actualizarResumenDOM();
});

document.querySelector("#btnLimpiar").addEventListener("click", () => {
  mensajesError.classList.remove("visible");
  setTimeout(actualizarResumenDOM, 10);
});

// Animación de aparición progresiva al hacer scroll (IntersectionObserver)
const observadorScroll = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("is-visible");
        observadorScroll.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal-item").forEach((el) => observadorScroll.observe(el));

// Inicialización
poblarSelectProductos();
poblarDesplegableProductos();
renderizarCatalogo("todos");
actualizarEscena3D("wayfarer");
actualizarResumenDOM();
