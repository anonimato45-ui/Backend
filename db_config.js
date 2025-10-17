
const mysql = require('mysql2');

const conexion = mysql.createPool({
    host: '127.0.0.1', 
    user: 'root', 
    password: '3695147852',
    database: 'Proyecto', 
});
    
    conexion.getConnection((err) => {
        if (err) {
            console.error('Error de conexión a la base de datos:', err);
            return
        } else {
            console.log('Conexión a la base de datos exitosa.');
        }
});


module.exports =  conexion; 