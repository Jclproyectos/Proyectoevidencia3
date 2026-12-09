function iniciarVitrina(alSeleccionar, alComprar) {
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

  let indiceComandoActual = 0;
  let productoActivo3DId = null;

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

  // Actualiza la escena 3D estilo Ray-Ban Meta con el producto seleccionado
  function mostrar(prod, repetir = false) {
    if (prod.id === productoActivo3DId && !repetir) return;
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
      const activo = chip.getAttribute("data-3d-id") === prod.id;
      chip.classList.toggle("active", activo);
      chip.setAttribute("aria-pressed", String(activo));
    });

    // Pulso sutil de rotación 3D al cambiar de producto
    glasses3dWrapper.style.transform = "rotateX(8deg) rotateY(-12deg) scale(1.04)";
    setTimeout(() => {
      glasses3dWrapper.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    }, 420);
  }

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

  chips3d.forEach((chip) => {
    chip.addEventListener("click", () => alSeleccionar(chip.getAttribute("data-3d-id")));
  });
  btnComprarDesde3D.addEventListener("click", () => alComprar(productoActivo3DId));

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

  function enfocar() {
    btnComprarDesde3D.focus({ preventScroll: true });
    glassesStage.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return { mostrar, enfocar };
}
