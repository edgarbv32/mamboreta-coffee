// Función serverless de Vercel. Valida la reseña y responde éxito.
// No persiste todavía: cuando exista base de datos, el guardado va antes del
// console.log de abajo, reemplazándolo.
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, message: 'Método no permitido.' });
  }

  const { nombre, apellido, correo, opinion } = req.body || {};

  if (!nombre || !apellido || !correo || !opinion) {
    return res.status(400).json({ ok: false, message: 'Faltan datos del comentario.' });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(correo)) {
    return res.status(400).json({ ok: false, message: 'El correo no es válido.' });
  }

  console.log('Nueva reseña (sin persistir):', { nombre, apellido, correo, opinion });

  return res.status(200).json({
    ok: true,
    message: `Gracias, ${nombre}. Leeremos tu comentario personalmente.`,
  });
};
