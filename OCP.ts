class CalculadoraAreaMala {
    calcularArea(forma: string, datos: any): number {
        if (forma === "circulo") {
            return 3.1416 * Math.pow(datos.radio, 2);
        } else if (forma === "rectangulo") {
            return datos.ancho * datos.alto;
        } else if (forma === "triangulo") {
            return (datos.base * datos.altura) / 2;
        }
        return 0;
        // Cada nueva forma requiere modificar esta clase
    }
}

// Código corregido aplicando OCP:

interface Forma {
    calcularArea(): number;
}

class Circulo implements Forma {
    constructor(private radio: number) {}

    calcularArea(): number {
        return 3.1416 * Math.pow(this.radio, 2);
    }
}

class RectanguloOCP implements Forma {
    constructor(private ancho: number, private alto: number) {}

    calcularArea(): number {
        return this.ancho * this.alto;
    }
}

class Triangulo implements Forma {
    constructor(private base: number, private altura: number) {}

    calcularArea(): number {
        return (this.base * this.altura) / 2;
    }
}

class CalculadoraArea {
    calcularAreaTotal(formas: Forma[]): number {
        return formas.reduce((total, forma) => total + forma.calcularArea(), 0);
    }
}

// Uso - Ahora podemos agregar nuevas formas sin modificar CalculadoraArea
const formas: Forma[] = [
    new Circulo(5),
    new RectanguloOCP(4, 6),
    new Triangulo(3, 8)
];

const calculadora = new CalculadoraArea();
const areaTotal = calculadora.calcularAreaTotal(formas);
console.log(`Área total: ${areaTotal}`);