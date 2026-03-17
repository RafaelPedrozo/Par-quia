document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const eventoId = params.get('evento');
  const form = document.getElementById('formInscricao');
  const msg = document.getElementById('mensagem');

  if (!eventoId) {
    msg.textContent = 'Evento não informado.';
    msg.className = 'text-danger';
    return;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = '';

    const payload = {
      evento_id: Number(eventoId),
      nome: form.nome.value.trim(),
      email: form.email.value.trim(),
      telefone: form.telefone.value.trim()
    };

    if (!payload.nome || !payload.email) {
      msg.textContent = 'Nome e e-mail são obrigatórios.';
      msg.className = 'text-danger';
      return;
    }

    try {
      const resp = await fetch('/api/inscricoes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const body = await resp.json();

      if (!resp.ok) {
        msg.textContent = body.message || 'Erro ao realizar inscrição.';
        msg.className = 'text-danger';
        return;
      }

      msg.textContent = 'Inscrição realizada com sucesso!';
      msg.className = 'text-success fw-bold';
      form.reset();
    } catch {
      msg.textContent = 'Erro de conexão.';
      msg.className = 'text-danger';
    }
  });
});

