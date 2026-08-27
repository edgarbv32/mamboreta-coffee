// Función serverless de Vercel. Valida el registro y responde éxito.
// No persiste todavía: cuando exista base de datos, la creación del usuario
// (con hash de contraseña) va antes del console.log de abajo.
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, message: 'Método no permitido.' });
  }

  const { nombre, email, password, password_confirm: passwordConfirm } = req.body || {};

  if (!nombre || !email || !password || !passwordConfirm) {
    return res.status(400).json({ ok: false, message: 'Completa todos los campos.' });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return res.status(400).json({ ok: false, message: 'El correo no es válido.' });
  }

  if (password.length < 6) {
    return res.status(400).json({ ok: false, message: 'La contraseña debe tener al menos 6 caracteres.' });
  }

  if (password !== passwordConfirm) {
    return res.status(400).json({ ok: false, message: 'Las contraseñas no coinciden.' });
  }

  console.log('Nuevo registro (sin persistir):', { nombre, email });

  return res.status(200).json({ ok: true, message: `Cuenta creada, ${nombre}. Ahora puedes iniciar sesión.` });
};
