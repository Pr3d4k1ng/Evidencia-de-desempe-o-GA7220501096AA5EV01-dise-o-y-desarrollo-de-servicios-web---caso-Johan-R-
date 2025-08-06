const express = require ('express');
const cors = require('cors'); 
const app = express();
const port = 3000;
const path = require('path');


app.use(express.static(path.join(__dirname, 'login-frontend')));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const mysql = require('mysql2/promise');

const connection = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Cod1029144695',
  database: 'login',
});

// Endpoint de login con POST
app.post('/login', async (req, res) => {
    const { usuario, contraseña } = req.body; // Ahora viene del body
    
    if (!usuario || !contraseña) {
        return res.status(400).json({ 
            error: 'Usuario y contraseña son requeridos',
            detalles: 'Debes enviar un JSON con {usuario: "valor", contraseña: "valor"}' 
        });
    }

    try {        
        const [results] = await connection.query(
            "SELECT * FROM usuario WHERE usuario = ? AND contraseña = ?",
            [usuario, contraseña]
        );
        
        if(results.length > 0){
            res.status(200).json({ 
                success: true,
                message: 'Datos correctos',
                usuario: results[0]
            });
        } else {
            res.status(401).json({ 
                success: false,
                message: 'Datos Incorrectos' 
            });
        }
    } catch (err) {
        console.error('Error en la consulta:', err);
        res.status(500).json({ 
            error: 'Error en el servidor',
            detalles: err.message 
        });
    }
});

app.get('/validar', (_req, res) => {
  res.send('Validando')
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});

async function testConnection() {
    try {
        const [rows] = await connection.query("SELECT 1");
        console.log('Conexión a MySQL establecida correctamente');
    } catch (err) {
        console.error('Error conectando a MySQL:', err);
    }
}
testConnection();