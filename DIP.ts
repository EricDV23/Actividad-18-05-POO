class MySQLDatabaseMala {
    conectar(): void {
        console.log("Conectando a MySQL");
    }
    
    guardar(datos: string): void {
        console.log(`Guardando en MySQL: ${datos}`);
    }
}

class AplicacionMala {
    private db: MySQLDatabaseMala; // Dependencia concreta fuertemente acoplada

    constructor() {
        this.db = new MySQLDatabaseMala();
    }
    
    procesarDatos(datos: string): void {
        this.db.conectar();
        this.db.guardar(datos);
    }
}

// Código corregido aplicando DIP:

interface BaseDeDatos {
    conectar(): void;
    guardar(datos: string): void;
}

class MySQLDatabase implements BaseDeDatos {
    conectar(): void {
        console.log("Conectando a MySQL");
    }
    
    guardar(datos: string): void {
        console.log(`Guardando en MySQL: ${datos}`);
    }
}

class PostgreSQLDatabase implements BaseDeDatos {
    conectar(): void {
        console.log("Conectando a PostgreSQL");
    }
    
    guardar(datos: string): void {
        console.log(`Guardando en PostgreSQL: ${datos}`);
    }
}

class Aplicacion {
    // Inyección de dependencias a través del constructor dependiendo de una abstracción
    constructor(private db: BaseDeDatos) {}
    
    procesarDatos(datos: string): void {
        this.db.conectar();
        this.db.guardar(datos);
    }
}

// Uso - Ahora podemos cambiar fácilmente la base de datos
const mysqlDb = new MySQLDatabase();
const postgresDb = new PostgreSQLDatabase();

const app1 = new Aplicacion(mysqlDb);
const app2 = new Aplicacion(postgresDb);

app1.procesarDatos("Datos importantes");
app2.procesarDatos("Datos importantes");