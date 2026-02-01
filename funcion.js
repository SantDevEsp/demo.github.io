const menu = {
  entradas: [
    {
      nombre: "Indios",
      desc: "Rollos de hoja de tallo rellenas de mazorca y cuajada y acompñados de salsa de la casa ",
      precio: 18500,
      img: "../img/entrada/indio.png",
    },
    {
      nombre: "Longaniza",
      desc: "Loganiza dorada acompañada de papas criollas con suero costeño y limon asado...",
      precio: 20500,
      img: "../img/entrada/longaniza.png",
    },
    {
      nombre: "Paila",
      desc: "De queso de hoja asad, con tomates cherry flameados y pesto de cilantrón",
      precio: 22000,
      img: "../img/entrada/paila.png",
    },
    {
      nombre: "Ceviche",
      desc: "Ceviche de la casa marianda con cebolla morada, pimentón cilatr, limón.",
      precio: 24000,
      img: "../img/entrada/ceviche.png",
    },
    {
      nombre: "Camaron",
      desc: "Camarones frescos con salsa de la casa",
      precio: 24000,
      img: "../img/entrada/camaron.png",
    },
  ],
  platosFuertes: [
    {
      nombre: "Costilla de cerdo",
      desc: "Costilla de cerdo bañada en BBQ de durazno acompañado de papas.",
      precio: 51500,
      img: "../img/platoFuerte/costilla.png",
    },
    {
      nombre: "Salmón",
      desc: "Salmón bañado en salsa de camarón acompañado de papas",
      precio: 56000,
      img: "../img/platoFuerte/salmon.png",
    },
    {
      nombre: "Menier",
      desc: "Truca menier acompañada de papas criollas y ensalada fresca",
      precio: 42500,
      img: "../img/platoFuerte/menier.png",
    },
    {
      nombre: "Conejo",
      desc: "1/4 de conejo asado acompañado de papas criollas y ensalada fresca",
      precio: 59000,
      img: "../img/platoFuerte/conejo.png",
    },
  ],
  bebidas: [
    {
      nombre: "Limonada",
      precio: 7000,
      img: "../img/bebida/limonada.png",
    },
    {
      nombre: "Limonada coco",
      precio: 9500,
      img: "../img/bebida/coco.png",
    },
    {
      nombre: "Jugos agua/leche",
      precio: 8500,
      img: "../img/bebida/jugonatural.png",
    },
    {
      nombre: "Cerveza",
      precio: 10000,
      img: "../img/bebida/cerveza.png",
    },
  ],
  porciones: [
    {
      nombre: "Papas criollas",
      precio: 5500,
      img: "../img/porcion/criolla.png",
    },
    {
      nombre: "Tocineta",
      precio: 3500,
      img: "../img/porcion/tocineta.png",
    },
    {
      nombre: "Porción de fruta",
      precio: 4000,
      img: "../img/porcion/fruta.png",
    },
  ],
};

// Títulos para cada categoría
const titulosCategoria = {
  entradas: "Entradas",
  platosFuertes: "Platos Fuertes",
  bebidas: "Bebidas",
  porciones: "Porciones Adicionales",
};

// Subitutulo para la categoria
const subtitulosCategoria = {
  entradas: "Nuestra selección de entradas tradicionales",
  platosFuertes: "Platos fuertes con ingredientes frescos",
  bebidas: "Bebidas refrescantes para complementar tu comida",
  porciones: "Porciones adicionales para compartir",
};

// Formatear el precio en pesos colombianos
function formatearPrecio(precio) {
  return `$${precio.toLocaleString("es-CO")}`;
}

// Mostrar item de una categoria
function mostrarItems(categoria) {
  const titleContainer = document.getElementById("categoryTitle");
  const container = document.getElementById("itemsContainer");
  const items = menu[categoria] || [];

  // Mostrar título de la categoría
  titleContainer.innerHTML = `<p class="text-category">${titulosCategoria[categoria]}</p>`;
  // Limpiar contenedor
  container.innerHTML = "";

  // Crear cards para cada item
  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "item-card";
    card.innerHTML = `
                    <img src="${item.img}" alt="${item.nombre}">
                    <div class="item-info">
                        <h3>${item.nombre}</h3>
                        <p>${item.desc}</p>
                        <div class="precio">${formatearPrecio(item.precio)}</div>
                    </div>
                `;
    container.appendChild(card);
  });
}
// Event listeners para los botones
document.addEventListener("DOMContentLoaded", function () {
  // Mostrar entradas por defecto al cargar la página
  mostrarItems('entradas');
  
  document.querySelectorAll(".btn-categoria").forEach((button) => {
    button.addEventListener("click", function () {
      // Mostrar items de la categoría
      const categoria = this.getAttribute("data-categoria");
      mostrarItems(categoria);
      // Scroll suave al título de la categoría
      document.getElementById("categoryTitle").scrollIntoView({ behavior: 'smooth' });
    });
  });
});
