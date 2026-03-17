async function carregarEventos() {
  const container = document.getElementById('listaEventos');
  container.innerHTML = '<p>Carregando eventos...</p>';

  try {
    const resp = await fetch('/api/eventos');
    const eventos = await resp.json();
    if (!resp.ok) {
      container.innerHTML = '<p>Erro ao carregar eventos.</p>';
      return;
    }

    if (!eventos.length) {
      container.innerHTML = '<p>Nenhum evento disponível no momento.</p>';
      return;
    }

    container.innerHTML = '';
    eventos.forEach((ev) => {
      const col = document.createElement('div');
      col.className = 'col-12 col-md-6 col-lg-4';
      col.innerHTML = `
        <div class="card h-100 shadow-sm">
          <div class="card-body d-flex flex-column">
            <h2 class="h5 card-title">${ev.titulo}</h2>
            <p class="card-text small flex-grow-1">${ev.descricao || ''}</p>
            <p class="card-text mb-1"><strong>Data:</strong> ${new Date(ev.data_evento).toLocaleString('pt-BR')}</p>
            <p class="card-text mb-1"><strong>Local:</strong> ${ev.local_evento || 'A definir'}</p>
            <p class="card-text"><strong>Vagas disponíveis:</strong> ${ev.vagas_disponiveis}</p>
            <button class="btn btn-primary btn-lg btn-balao btn-balao-primary mt-auto" onclick="abrirInscricao(${ev.id})">
              Inscrever-se
            </button>
          </div>
        </div>
      `;
      container.appendChild(col);
    });
  } catch {
    container.innerHTML = '<p>Erro de conexão.</p>';
  }
}

function abrirInscricao(id) {
  window.location.href = `cadastro-evento.html?evento=${id}`;
}

document.addEventListener('DOMContentLoaded', carregarEventos);

