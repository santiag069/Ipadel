// Aquí se edita todo el contenido.
//
// Fotos: guarda la imagen en la carpeta fotos/ (JPG, PNG o WebP) y escribe su
// ruta en "foto", por ejemplo  foto: "fotos/rosa.jpg".  Sin foto sale el dibujo.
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
    pregunta: "¿Qué tipo de flor ves?", opcion: "nombre",
    elegir: "¿Qué flores te parecen mejor?",
    items: [
      { nombre: "Rosa", dibujo: "rosa", foto: "" },
      { nombre: "Tulipán", dibujo: "tulipan", foto: "" },
      { nombre: "Girasol", dibujo: "girasol", foto: "" },
      { nombre: "Lirio", dibujo: "lirio", foto: "" },
      { nombre: "Peonía", dibujo: "peonia", foto: "" },
      { nombre: "Orquídea", dibujo: "orquidea", foto: "" },
      { nombre: "Margarita", dibujo: "margarita", foto: "" },
      { nombre: "Hortensia", dibujo: "hortensia", foto: "" },
      { nombre: "Lavanda", dibujo: "lavanda", foto: "" },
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
