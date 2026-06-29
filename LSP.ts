class RectanguloMalo {
    constructor(protected ancho: number, protected alto: number) {}

    setAncho(ancho: number): void {
        this.ancho = ancho;
    }

    setAlto(alto: number): void {
        this.alto = alto;
    }

    calcularArea(): number {
        return this.ancho * this.alto;
    }
}

class CuadradoMalo extends RectanguloMalo {
    constructor(lado: number) {
        super(lado, lado);
    }

    setAncho(ancho: number): void {
        this.ancho = ancho;
        this.alto = ancho;  // Viola LSP - comportamiento inesperado
    }

    setAlto(alto: number): void {
        this.alto = alto;
        this.ancho = alto;  // Viola LSP - comportamiento inesperado
    }
}

// Código corregido aplicando LSP:

interface FormaLSP {
    calcularArea(): number;
}

class Rectangulo implements FormaLSP {
    constructor(private ancho: number, private alto: number) {}

    calcularArea(): number {
        return this.ancho * this.alto;
    }
}

class Cuadrado implements FormaLSP {
    constructor(private lado: number) {}

    calcularArea(): number {
        return Math.pow(this.lado, 2);
    }
}

// Ahora ambas clases son sustituibles sin efectos secundarios extraños
function calcularAreaTotalLSP(formas: FormaLSP[]): number {
    return formas.reduce((total, forma) => total + forma.calcularArea(), 0);
}

// Uso
const formasLSP: FormaLSP[] = [new Rectangulo(5, 4), new Cuadrado(3)];
console.log(`Área total: ${calcularAreaTotalLSP(formasLSP)}`);