class usuario {
    constructor(nombre, edad) {
        this.name = nombre;
        this.age = edad;
    }
    saludar() {
        console.log(`hola, minombre es ${this.name} y tengo ${this.age} años`);
    }
    despedir() {
        console.log(`adios, ${this.name}. hasta luego`);
    }
}
const elina = new usuario(`elina ramirez`,18)
elina.saludar();
elina.despedir();