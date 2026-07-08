const conexion = require('./database.js'); //Importamos la conexion a la base de datos

function obtenerClientes(callback) {
    //obtener todos los registros de la tabla
    const consulta = 'SELECT * FROM clientes';
    conexion.query(consulta, function(error, resultados) {
        if (error) {
            callback(error, null);
            return;
        }
        callback(null, resultados);
    });
}

function insertarCliente(nombre,apellido,telefono,correo,ciudad,callback) {
    const consulta = 'INSERT INTO clientes (nombre, apellido, telefono, correo, ciudad) VALUES (?, ?, ?, ?, ?)';
    
    const valores = [nombre, apellido, telefono, correo, ciudad];
    conexion.query(consulta, valores, function(error, resultados) {
        if (error) {
            callback(error, null);
            return;
        }
        callback(null, resultados);
    });

}

function actualizarClientes(id, nombre, apellido, telefono, correo, ciudad, callback) {
    const consulta = 'UPDATE clientes SET nombre = ?, apellido = ?, telefono = ?, correo = ?, ciudad = ? WHERE id = ?';
   
    const valores = [nombre, apellido, telefono, correo, ciudad, id];
    conexion.query(consulta, valores, function(error, resultados) {
        if (error) {
            callback(error, null);
            return;
        }
        callback(null, resultados);
    });
}

function eliminarClientes(id, callback){
    const consulta= 'DELETE FROM clientes WHERE id = ?';

    conexion.query(consulta, [id], function(error, resultados) {
        if(error){
            callback(error, null);
            return;
        }
        callback(null, resultados);
    });

}


module.exports = { obtenerClientes, insertarCliente, actualizarClientes, eliminarClientes };