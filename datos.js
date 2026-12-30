// Aquí se edita todo el contenido.
//
// Fotos: guarda la imagen en la carpeta fotos/ (JPG, PNG o WebP) y escribe su
// ruta en "foto", por ejemplo  foto: "fotos/rosa.jpg".  Sin foto sale el dibujo
// indicado en "dibujo" (la lista está en dibujos.js).
//
// Los códigos guardan la POSICIÓN de cada elemento. Cuando ya hayas compartido
// la página, agrega elementos al final de la lista, sin reordenar ni borrar.

const AJUSTES = {
  marca: "Visora",
  clave: "2580",   // clave del panel: cámbiala
  whatsapp: "",    // tu número con código de país, solo dígitos; vacío = elegir contacto
  maximo: 3,       // cuántas opciones se pueden marcar por ronda
};

const CATEGORIAS = [
  {
    id: "flores", nombre: "Flores", identificar: 2,
    pregunta: "¿Qué tipo de flor ves?", opcion: "tipo",
    elegir: "¿Qué flores te parecen mejor?",
    items: [
      { nombre: "Gerbera rosa", tipo: "Gerbera", foto: "fotos/gerbera-rosa.jpg" },
      { nombre: "Gerbera amarilla", tipo: "Gerbera", foto: "fotos/gerbera-amarilla.jpg" },
      { nombre: "Gerbera roja", tipo: "Gerbera", foto: "fotos/gerbera-roja.jpg" },
      { nombre: "Gerbera fucsia", tipo: "Gerbera", foto: "fotos/gerbera-fucsia.jpg" },
      { nombre: "Rosa", tipo: "Rosa", foto: "fotos/rosa.jpg" },
      { nombre: "Manzanilla", tipo: "Manzanilla", foto: "fotos/manzanilla.jpg" },
      { nombre: "Crisantemo", tipo: "Crisantemo", foto: "fotos/crisantemo.jpg" },
      { nombre: "Cardo azul", tipo: "Cardo azul", foto: "fotos/cardo-azul.jpg" },
      { nombre: "Áster", tipo: "Áster", foto: "fotos/aster.jpg" },
      { nombre: "Ranúnculo", tipo: "Ranúnculo", foto: "fotos/ranunculo.jpg" },
      { nombre: "Girasol", tipo: "Girasol", foto: "fotos/girasol.jpg" },
      { nombre: "Alstroemeria", tipo: "Alstroemeria", foto: "fotos/alstroemeria.jpg" },
    ],
  },
  {
    id: "pasteles", nombre: "Pasteles", identificar: 1,
    pregunta: "¿Qué tipo de pastel ves?", opcion: "nombre",
    elegir: "¿Qué pasteles te parecen mejor?",
    items: [
      { nombre: "Chocolate", dibujo: "chocolate", foto: "" },
      { nombre: "Red velvet", dibujo: "redvelvet", foto: "" },
      { nombre: "Zanahoria", dibujo: "zanahoria", foto: "" },
      { nombre: "Tres leches", dibujo: "tresleches", foto: "" },
      { nombre: "Cheesecake", dibujo: "cheesecake", foto: "" },
      { nombre: "Limón", dibujo: "limon", foto: "" },
      { nombre: "Fresa", dibujo: "fresa", foto: "" },
      { nombre: "Vainilla", dibujo: "vainilla", foto: "" },
      { nombre: "Café", dibujo: "cafe", foto: "" },
    ],
  },
  {
    id: "ramos", nombre: "Ramos", identificar: 0,
    completas: true, // fotos más grandes y sin recortar
    elegir: "¿Qué ramos te parecen mejor?",
    items: [
      { nombre: "Rosa y fucsia", foto: "fotos/ramo-1.jpg" },
      { nombre: "Amarillo y blanco", foto: "fotos/ramo-2.jpg" },
      { nombre: "Multicolor", foto: "fotos/ramo-3.jpg" },
      { nombre: "Rojo y azul", foto: "fotos/ramo-4.jpg" },
      { nombre: "Silvestre", foto: "fotos/ramo-5.jpg" },
    ],
  },
  {
    id: "canciones", nombre: "Canciones", identificar: 1,
    pregunta: "¿De qué género es esta canción?", opcion: "genero",
    elegir: "¿Qué canciones te parecen mejor?",
    items: [
      { nombre: "Perfect", artista: "Ed Sheeran", genero: "Pop", dibujo: "onda", foto: "" },
      { nombre: "Hasta la raíz", artista: "Natalia Lafourcade", genero: "Folk", dibujo: "onda", foto: "" },
      { nombre: "La bachata", artista: "Manuel Turizo", genero: "Bachata", dibujo: "onda", foto: "" },
      { nombre: "Rayando el sol", artista: "Maná", genero: "Rock", dibujo: "onda", foto: "" },
      { nombre: "Bésame mucho", artista: "Consuelo Velázquez", genero: "Bolero", dibujo: "onda", foto: "" },
      { nombre: "Provenza", artista: "Karol G", genero: "Reguetón", dibujo: "onda", foto: "" },
      { nombre: "Die With a Smile", artista: "Lady Gaga y Bruno Mars", genero: "Pop", dibujo: "onda", foto: "" },
      { nombre: "Vivir mi vida", artista: "Marc Anthony", genero: "Salsa", dibujo: "onda", foto: "" },
      { nombre: "Yellow", artista: "Coldplay", genero: "Rock", dibujo: "onda", foto: "" },
    ],
  },
];
