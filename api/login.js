// Función serverless de Vercel. Valida el formato de las credenciales.
// Sin base de datos todavía, cualquier correo/contraseña con formato válido
// se acepta para poder probar el flujo completo; cuando exista base de datos,
// aquí se verifica contra el usuario real.
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, message: 'Método no permitido.' });
  }

  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({ ok: false, message: 'Ingresa tu correo y contraseña.' });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return res.status(400).json({ ok: false, message: 'El correo no es válido.' });
  }

  console.log('Intento de inicio de sesión (sin verificar contra base de datos):', { email });

  return res.status(200).json({ ok: true, message: 'Sesión iniciada.' });
};
