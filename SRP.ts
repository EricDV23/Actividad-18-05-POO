class UsuarioMalo {
    constructor(public nombre: string, public email: string) {}

    guardarUsuario(): void {
        // Lógica para guardar en base de datos
        console.log(`Guardando ${this.nombre} en BD`);
    }

    enviarEmail(mensaje: string): void {
        // Lógica para enviar email
        console.log(`Enviando email a ${this.email}: ${mensaje}`);
    }

    validarEmail(): boolean {
        // Lógica de validación
        return this.email.includes("@");
    }
}

//Código corregido aplicando SRP:

class Usuario {
    constructor(public nombre: string, public email: string) {}

    validarEmail(): boolean {
        return this.email.includes("@");
    }
}

class UsuarioRepositorio {
    guardar(usuario: Usuario): void {
        console.log(`Guardando ${usuario.nombre} en BD`);
    }

    cargar(id: string): void {
        // Lógica para cargar usuario
    }
}

class EmailService {
    enviarEmail(usuario: Usuario, mensaje: string): void {
        console.log(`Enviando email a ${usuario.email}: ${mensaje}`);
    }
}

// Uso
const usuario = new Usuario("Juan", "juan@email.com");
const repositorio = new UsuarioRepositorio();
const emailService = new EmailService();

repositorio.guardar(usuario);
emailService.enviarEmail(usuario, "¡Bienvenido!");