// DIP + ISP
interface Notificador {
    enviar(mensaje: string): void;
}

// Implementaciones concretas
class EmailNotificador implements Notificador {
    enviar(mensaje: string): void {
        console.log(`Enviando email: ${mensaje}`);
    }
}

class SMSNotificador implements Notificador {
    enviar(mensaje: string): void {
        console.log(`Enviando SMS: ${mensaje}`);
    }
}

class PushNotificador implements Notificador {
    enviar(mensaje: string): void {
        console.log(`Enviando push: ${mensaje}`);
    }
}

// OCP - Abierto para extensión
class ServicioNotificaciones {
    private notificadores: Notificador[] = [];
    
    agregarNotificador(notificador: Notificador): void {
        this.notificadores.push(notificador);
    }
    
    notificarTodos(mensaje: string): void {
        this.notificadores.forEach(notificador => notificador.enviar(mensaje));
    }
}

// SRP - Cada clase tiene una responsabilidad única
class UsuarioNotificacion {
    constructor(public nombre: string, public email: string) {}
}

// Uso del sistema
const servicio = new ServicioNotificaciones();
servicio.agregarNotificador(new EmailNotificador());
servicio.agregarNotificador(new SMSNotificador());
servicio.agregarNotificador(new PushNotificador());

const usuarioNotificacion = new UsuarioNotificacion("Ana", "ana@email.com");
servicio.notificarTodos(`¡Bienvenida ${usuarioNotificacion.nombre}!`);