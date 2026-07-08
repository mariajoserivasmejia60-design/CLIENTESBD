const mysql = require('mysql2');

const connection = mysql.createPool({         
    host: 'localhost',
    // servidor donde se encuentra la base de datos
    user: "root",
    //usuario de MySQL
    password: "1234",
    database: "empresa",
    //nombre de la base de datos
    waitForConnections: true,
    //esperar a que se establezca la conexion antes de ejecutar consultas
    connectionLimit: 10,
    queueLimit: 0
});

connection.getConnection(function(error, connection) {
    //abrimos la conexion a la base de datos
    if (error) {                                           //si ocurre un error, se muestra en consola
        console.log("Error al conectar MySQL: ", error);
        return;
    }
    //Si todo funciona correctamente, se muestra un mensaje en consola
    console.log("Conexión exitosa");
});

module.exports = connection;