const express = require('express'); 
const cors = require('cors');
const conexion = require('./db_config');

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());

app.post('/register', (req, res) => {
    const {username, email, password } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({ message: "Todos los campos son obligatorios." });
    }
    conexion.query(
        `INSERT INTO RegistrationUsers (UserName, Email, password) VALUES (?, ?, ?)`,
        [username, email, password],
        (err, results) => {   
            if (err) return res .status(500).json({ message: "Error interno del servidor." });
            res.json({ id: results.insertId, username, email });
        }
    );
});


app.get('/user', (req, res) => {
    const query ='SELECT id, UserName, Email, Registration_Date FROM RegistrationUsers';
    
    conexion.query(query, (error, results) => {
        if (error) {
            console.error("Error al obtener datos:", error); 
            return res.status(500).json({ message: "Error en la base de datos" });

        }   

    res.status(200).json(results);

    }); 
});

app.put('/user', (req, res) => {

    const {oldEmail, username, newEmail} = req.body;

    if (!oldEmail || !username || !newEmail) {
        return res.status(400).json({ message: "Todos los campos son obligatorios." });
    }

    const query = 'UPDATE RegistrationUsers SET UserName = ?, Email = ? WHERE Email = ?';

    conexion.query(query, [username, newEmail, oldEmail], (error, results) => {
        if (error) {
            console.error("Error al actualizar datos:", error);
            return res.status(500).json({ message: "Error en la base de datos" });
        }

        if (results.affectedRows === 0) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }       

        res.status(200).json({ 
            message: "Usuario actualizado correctamente",
        updateEmail: newEmail
      });
   });
});

app.delete('/user', (req, res) => {
    
    const { email } = req.body; 

    if (!email) {
        return res.status(400).json({ message: "El email del usuario a eliminar es obligatorio." });
    }

    
    const query = `DELETE FROM RegistrationUsers WHERE Email = ?`;

    conexion.query(query, [email], (error, results) => {
        if (error) {
            console.error("Error al eliminar usuario:", error);
            return res.status(500).json({ message: "Error interno del servidor al eliminar." });
        }

        
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: "Usuario no encontrado para eliminar." });
        }

        res.status(200).json({ message: `✅ Usuario con email ${email} eliminado con éxito.` });
    });
});

app.listen(port, () => {
    console.log(`Servidor escuchando en el puerto https://localhost:3000`);
});