// authController.js

import Usuario from '../models/Usuario.js';
import bcrypt from 'bcrypt';

export const login = async (req, res) => {
  const { correo, contrasena } = req.body;
  try {

    const usuario = await Usuario.findOne({ correo });
  

    if (!usuario) {
      return res.status(401).json({ error: 'Usuario no encontrado' });
    }

    const isMatch = await bcrypt.compare(contrasena, usuario.contrasena);
    if (!isMatch) {
     return res.status(401).json({ error: 'Correo o contraseña incorrectos' });
}

    return res.status(200).json({ message: 'Login exitoso', rol: usuario.tipo_rol, id: usuario._id});
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error interno durante la autenticación' });
  }
};

