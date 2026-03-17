async function carregarResumo() {
  const tbody = document.getElementById('tbodyResumo');
  tbody.innerHTML = '<tr><td colspan="5">Carregando...</td></tr>';

  try {
    const resp = await fetch('/api/admin/inscricoes/resumo', {
      headers: { Authorization: 'Bearer ' + obterToken() }
    });
    const data = await resp.json();
    if (!resp.ok) {
      tbody.innerHTML = `<tr><td colspan="5">${data.message || 'Erro ao carregar.'}</td></tr>`;
      return;
    }

    tbody.innerHTML = '';
    data.forEach((ev) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${ev.titulo}</td>
        <td>${ev.vagas_totais}</td>
        <td>${ev.vagas_disponiveis}</td>
        <td>${ev.total_inscritos}</td>
        <td><button class="btn btn-sm btn-balao btn-balao-primary" onclick="verParticipantes(${ev.id})">Ver</button></td>
      `;
      tbody.appendChild(tr);
    });
  } catch {
    tbody.innerHTML = '<tr><td colspan="5">Erro de conexão.</td></tr>';
  }
}

async function verParticipantes(eventoId) {
  const container = document.getElementById('listaParticipantes');
  container.innerHTML = 'Carregando...';

  try {
    const resp = await fetch(`/api/admin/inscricoes/evento/${eventoId}`, {
      headers: { Authorization: 'Bearer ' + obterToken() }
    });
    const data = await resp.json();
    if (!resp.ok) {
      container.textContent = data.message || 'Erro ao carregar participantes.';
      return;
    }

    if (!data.length) {
      container.textContent = 'Nenhum participante inscrito.';
      return;
    }

    const itens = data
      .map(
        (p) =>
          `<li class="list-group-item d-flex justify-content-between">
            <span>${p.nome} (${p.email})</span>
            <span>${new Date(p.data_inscricao).toLocaleString('pt-BR')}</span>
          </li>`
      )
      .join('');

    container.innerHTML = `<ul class="list-group">${itens}</ul>`;
  } catch {
    container.textContent = 'Erro de conexão.';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const user = obterUsuario();
  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  carregarResumo();

  document.getElementById('btnExportCsv').addEventListener('click', () => {
    window.location.href = '/api/admin/inscricoes/export/csv';
  });
});

