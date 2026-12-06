
const numeroWhatsApp = "56959239489";

const productos = [
    {
        nombre: "Aretes Calaverita",
        precio: 1000,
        descripcion: "Diseño de calaverita en acrílico.",
        imagen: "imagenes/CALAVERITA.JPG.jpeg",
        disponible: true
    },
    {
        nombre: "Aretes Corazón",
        precio: 1000,
        descripcion: "Diseño de corazón en acrílico.",
        imagen: "imagenes/corazon.jpg.jpeg",
        disponible: true
    },
    {
        nombre: "Aretes Corazones",
        precio: 1000,
        descripcion: "Diseño de corazones en acrílico.",
        imagen: "imagenes/CORAZONESCARTA.JPG.jpeg",
        disponible: true
    },
    {
        nombre: "Aretes Flores",
        precio: 1000,
        descripcion: "Diseño floral en acrílico.",
        imagen: "imagenes/flores.jpg.jpeg",
        disponible: true
    },
    {
        nombre: "Aretes Pacman",
        precio: 1000,
        descripcion: "Diseño inspirado en Pacman.",
        imagen: "imagenes/PACMAN.JPG.jpeg",
        disponible: true
    }
        ,
    {
        nombre: "Aretes Murciélago",
        precio: 1000,
        descripcion: "Diseño de murciélago en acrílico.",
imagen: "imagenes/murcielago.jpg.jpeg",      
  disponible: true
    },
    {
        nombre: "Aretes Gato",
        precio: 1000,
        descripcion: "Diseño de gatito en acrílico.",
imagen: "imagenes/gato.jpg.jpeg",      
  disponible: true
    },
    {
        nombre: "Aretes Carta con Corazón",
        precio: 1000,
        descripcion: "Diseño de carta con corazón en acrílico.",
imagen: "imagenes/carta-corazon.jpg.jpeg",        disponible: true
    }
];


const contenedor = document.getElementById("productos");
const buscador = document.getElementById("buscarProducto");

function mostrarProductos(listaProductos) {
    contenedor.innerHTML = "";

    if (listaProductos.length === 0) {
        contenedor.innerHTML =
            '<p class="sin-resultados">No encontramos ese modelo. Intenta otra búsqueda ♡</p>';
        return;
    }

    listaProductos.forEach(producto => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("producto");

        const mensaje = encodeURIComponent(
            `Hola, Meow Acrílicos. Me interesa consultar por ${producto.nombre}. ¿Está disponible?`
        );

        const enlaceWhatsApp =
            `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;

        tarjeta.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>${producto.descripcion}</p>
            <p class="precio">$${producto.precio.toLocaleString("es-CL")}</p>
            <p>${producto.disponible ? "Disponible" : "Agotado"}</p>

            <a class="boton"
               href="${enlaceWhatsApp}"
               target="_blank"
               rel="noopener noreferrer">
               Consultar por WhatsApp
            </a>
        `;

        contenedor.appendChild(tarjeta);
    });
}

mostrarProductos(productos);

buscador.addEventListener("input", () => {
    const texto = buscador.value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    const resultados = productos.filter(producto => {
        const nombre = producto.nombre
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        return nombre.includes(texto);
    });

    mostrarProductos(resultados);
});
