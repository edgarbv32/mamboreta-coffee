// Función serverless de Vercel. Valida la reservación y responde éxito.
// No persiste todavía: cuando exista base de datos, el guardado va antes del
// console.log de abajo, reemplazándolo.
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, message: 'Método no permitido.' });
  }

  const { nombre, correo, telefono, personas, fecha } = req.body || {};

  if (!nombre || !correo || !telefono || !personas || !fecha) {
    return res.status(400).json({ ok: false, message: 'Faltan datos de la reservación.' });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(correo)) {
    return res.status(400).json({ ok: false, message: 'El correo no es válido.' });
  }

  const cantidadPersonas = Number(personas);
  if (!Number.isInteger(cantidadPersonas) || cantidadPersonas < 1 || cantidadPersonas > 10) {
    return res.status(400).json({ ok: false, message: 'El número de personas debe ser entre 1 y 10.' });
  }

  console.log('Nueva reservación (sin persistir):', { nombre, correo, telefono, personas: cantidadPersonas, fecha });

  return res.status(200).json({
    ok: true,
    message: `Gracias, ${nombre}. Tu mesa para ${cantidadPersonas} está solicitada, te confirmamos por correo.`,
  });
};
