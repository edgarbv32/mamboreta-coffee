// Manejo genérico de envío para los formularios (reservaciones, reseñas, ingreso, registro).
// Todos apuntan a funciones serverless en /api/*.js. Esas funciones aún no
// escriben a una base de datos: validan y responden éxito para poder probar
// el flujo completo en Vercel antes de conectar la persistencia real.
(function () {
  function setFieldError(input, message) {
    const field = input.closest('.field');
    if (!field) return;
    field.classList.toggle('has-error', Boolean(message));
    let errorEl = field.querySelector('.field-error');
    if (!errorEl) {
      errorEl = document.createElement('span');
      errorEl.className = 'field-error';
      field.appendChild(errorEl);
    }
    errorEl.textContent = message || '';
  }

  function validate(form) {
    let valid = true;
    form.querySelectorAll('input[required], textarea[required], select[required]').forEach((input) => {
      const value = input.value.trim();
      if (!value) {
        setFieldError(input, 'Este campo es obligatorio.');
        valid = false;
        return;
      }
      if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setFieldError(input, 'Ingresa un correo válido.');
        valid = false;
        return;
      }
      if (input.type === 'tel' && value.replace(/\D/g, '').length < 10) {
        setFieldError(input, 'Ingresa un teléfono a 10 dígitos.');
        valid = false;
        return;
      }
      if (input.type === 'password' && value.length < 6) {
        setFieldError(input, 'Usa al menos 6 caracteres.');
        valid = false;
        return;
      }
      setFieldError(input, '');
    });

    const password = form.querySelector('input[name="password"]');
    const confirm = form.querySelector('input[name="password_confirm"]');
    if (password && confirm && confirm.value !== password.value) {
      setFieldError(confirm, 'Las contraseñas no coinciden.');
      valid = false;
    }

    return valid;
  }

  document.querySelectorAll('form[data-api]').forEach((form) => {
    const note = form.querySelector('.form-note');
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (note) {
        note.className = 'form-note';
        note.textContent = '';
      }
      if (!validate(form)) return;

      const payload = Object.fromEntries(new FormData(form).entries());
      const originalLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando…';
      }

      try {
        const response = await fetch(form.dataset.api, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(result.message || 'No pudimos procesar tu solicitud.');
        }

        if (note) {
          note.textContent = result.message || form.dataset.success || 'Listo.';
          note.classList.add('form-note--success', 'is-visible');
        }
        form.reset();

        if (form.dataset.redirect) {
          setTimeout(() => {
            window.location.href = form.dataset.redirect;
          }, 1400);
        }
      } catch (error) {
        if (note) {
          note.textContent = error.message || 'Ocurrió un problema de conexión. Intenta de nuevo.';
          note.classList.add('form-note--error', 'is-visible');
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  });

  // Rango de fechas dinámico para la reservación (hoy → 60 días adelante).
  const fechaInput = document.getElementById('fecha');
  if (fechaInput) {
    const pad = (n) => String(n).padStart(2, '0');
    const toLocalInput = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    const now = new Date();
    const max = new Date();
    max.setDate(max.getDate() + 60);
    fechaInput.min = toLocalInput(now);
    fechaInput.max = toLocalInput(max);
  }
})();
