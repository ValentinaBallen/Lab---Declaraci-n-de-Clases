//***********************************************************
//LABORATORIO 4 - EJERCICIO 1
//DANNA LOPEZ 01/06/2026
//***********************************************************


// Clase madre
class Empleado {
    constructor(nombre, cargo, salario) {
        this.nombre = nombre;
        this.cargo = cargo;
        this.salario = salario;
        this.activo = true;
    }

    presentarse() {
        return `Hola, soy ${this.nombre} y trabajo como ${this.cargo}.`;
    }

    calcularSalarioAnual() {
        return this.salario * 12;
    }

    desactivar() {
        this.activo = false;
        return `${this.nombre} ha sido desactivado.`;
    }

    info() {
        return `
Nombre: ${this.nombre}
Cargo: ${this.cargo}
Salario mensual: $${this.salario}
Activo: ${this.activo}
`;
    }
}

// Clase hija
class Lider extends Empleado {
    constructor(nombre, salario, equipo) {
        super(nombre, "Lider de equipo", salario);
        this.equipo = equipo;
    }

    presentarEquipo() {
        return `Mi equipo está formado por: ${this.equipo.join(", ")}.`;
    }

    agregarMiembro(nombre) {
        this.equipo.push(nombre);
        return `${nombre} fue agregado al equipo.`;
    }

    info() {
        return `
${super.info()}
Cantidad de integrantes: ${this.equipo.length}
`;
    }
}

// *****************************************
// METODOS Y PROPIEDADES DE LOS EMPLEADOS
// *****************************************

const emp1 = new Empleado("Ana", "Frontend Developer", 3500);
const emp2 = new Empleado("Carlos", "Backend Developer", 4200);
const emp3 = new Empleado("Sofia", "QA Tester", 3000);

console.log(emp1.presentarse());
console.log("Salario anual:", emp1.calcularSalarioAnual());
console.log(emp1.info());

console.log(emp2.presentarse());
console.log("Salario anual:", emp2.calcularSalarioAnual());
console.log(emp2.info());

console.log(emp3.presentarse());
console.log("Salario anual:", emp3.calcularSalarioAnual());
console.log(emp3.info());

console.log(emp2.desactivar());
console.log(emp2.info());

// ======================
// METODOS Y PROPIEDADES DE LOS LIDERES
// ======================

const lider1 = new Lider("Laura", 6000, ["Ana", "Carlos"]);
const lider2 = new Lider("Miguel", 6500, ["Sofia", "Pedro"]);

console.log(lider1.presentarEquipo());
console.log("Salario anual:", lider1.calcularSalarioAnual());

console.log(lider2.desactivar());
console.log(lider2.info());

console.log(lider1.agregarMiembro("Juan"));
console.log(lider1.presentarEquipo());

// *****************************************************
// CALCULO DE NOMINA MENSUAL Y ANUAL DE LA EMPRESA
// *****************************************************

const empleadoA = new Empleado("Daniel", "DevOps", 4500);
const empleadoB = new Empleado("Camila", "Diseñadora UX", 3800);
const empleadoC = new Empleado("Andres", "Analista", 4000);
const empleadoD = new Empleado("Valeria", "Soporte", 2800);

const liderA = new Lider("Paula", 7000, ["Daniel", "Camila"]);
const liderB = new Lider("Ricardo", 7500, ["Andres", "Valeria"]);

const empleados = [
    empleadoA,
    empleadoB,
    empleadoC,
    empleadoD,
    liderA,
    liderB
];

let nominaMensual = 0;

for (const empleado of empleados) {
    nominaMensual += empleado.salario;
}

console.log("\n===== CALCULO DE NOMINA =====");
console.log("Costo mensual nómina:", nominaMensual);
console.log("Costo anual nómina:", nominaMensual * 12);

empleadoC.desactivar();
console.log(empleadoC.info());

console.log(liderA.info());
console.log(liderA.presentarEquipo());

console.log(liderB.info());
console.log(liderB.presentarEquipo());