function salvarSessao({ accessToken, user }) {
  sessionStorage.setItem('accessToken', accessToken);
  sessionStorage.setItem('user', JSON.stringify(user));
}

function obterToken() {
  return sessionStorage.getItem('accessToken');
}

function obterUsuario() {
  const raw = sessionStorage.getItem('user');
  return raw ? JSON.parse(raw) : null;
}

function logout() {
  sessionStorage.clear();
  window.location.href = 'index.html';
}

document.addEventListener('DOMContentLoaded', () => {
  const user = obterUsuario();
  const adminLink = document.getElementById('adminLink');
  if (adminLink && user && (user.role === 'ADMIN' || user.role === 'ORGANIZADOR')) {
    adminLink.classList.remove('d-none');
  }
});

