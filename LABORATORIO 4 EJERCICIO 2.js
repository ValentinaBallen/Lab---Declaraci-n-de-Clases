//***********************************************************
//LABORATORIO 4 - EJERCICIO 2
//DANNA LOPEZ 01/06/2026
//***********************************************************

// CLASE MADRE
class Contenido {
    constructor(titulo, genero, anio) {
        this.titulo = titulo;
        this.genero = genero;
        this.anio = anio;
        this.disponible = true;
    }

    ficha() {
        return `${this.titulo} | ${this.genero} | ${this.anio}`;
    }

    retirar() {
        this.disponible = false;
        return `${this.titulo} fue retirado del catálogo.`;
    }

    estado() {
        return this.disponible ? "Disponible" : "Retirado";
    }
}

// Clase Pelicula
class Pelicula extends Contenido {
    constructor(titulo, genero, anio, duracion) {
        super(titulo, genero, anio);
        this.duracion = duracion;
    }

    duracionFormateada() {
        const horas = Math.floor(this.duracion / 60);
        const minutos = this.duracion % 60;

        return `${horas}h ${minutos}min`;
    }

    ficha() {
        return `${super.ficha()} | Duración: ${this.duracionFormateada()}`;
    }
}

// Clase Serie
class Serie extends Contenido {
    constructor(titulo, genero, anio, temporadas) {
        super(titulo, genero, anio);
        this.temporadas = temporadas;
        this.episodiosPorTemporada = 0;
    }

    registrarEpisodios(cantidad) {
        this.episodiosPorTemporada = cantidad;
        return `Se registraron ${cantidad} episodios por temporada.`;
    }

    totalEpisodios() {
        return this.temporadas * this.episodiosPorTemporada;
    }

    ficha() {
        return `${super.ficha()} | Temporadas: ${this.temporadas} | Total episodios: ${this.totalEpisodios()}`;
    }
}

// ======================
// METODOS Y PROPIEDADES DE LOS CONTENIDOS
// ======================

const pelicula1 = new Pelicula("Inception", "Ciencia Ficcion", 2010, 148);
const pelicula2 = new Pelicula("Toy Story", "Animacion", 1995, 81);

const serie1 = new Serie("Breaking Bad", "Drama", 2008, 5);
serie1.registrarEpisodios(13);

const serie2 = new Serie("Dark", "Ciencia Ficcion", 2017, 3);
serie2.registrarEpisodios(10);

console.log(pelicula1.ficha());
console.log(pelicula2.ficha());

console.log(serie1.ficha());
console.log(serie2.ficha());

console.log(pelicula2.retirar());
console.log(pelicula2.estado());

// ======================
// CATALOGO DE PELICULAS 
// ======================

const p1 = new Pelicula("Interstellar", "Ciencia Ficcion", 2014, 169);
const p2 = new Pelicula("Avatar", "Aventura", 2009, 162);
const p3 = new Pelicula("Coco", "Animacion", 2017, 105);

const s1 = new Serie("Stranger Things", "Suspenso", 2016, 4);
s1.registrarEpisodios(9);

const s2 = new Serie("The Office", "Comedia", 2005, 9);
s2.registrarEpisodios(22);

const s3 = new Serie("The Witcher", "Fantasia", 2019, 3);
s3.registrarEpisodios(8);

const catalogo = [p1, p2, p3, s1, s2, s3];

console.log("\n===== CATÁLOGO =====");

for (const contenido of catalogo) {
    console.log(contenido.ficha());
}

console.log("\n===== RETIROS =====");

console.log(p2.retirar());
console.log(s3.retirar());

console.log(`${p2.titulo}: ${p2.estado()}`);
console.log(`${s3.titulo}: ${s3.estado()}`);

let disponibles = 0;

for (const contenido of catalogo) {
    if (contenido.disponible) {
        disponibles++;
    }
}

console.log("\nContenidos disponibles:", disponibles);