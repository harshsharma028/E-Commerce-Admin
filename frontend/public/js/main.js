const API_BASE = 'http://localhost:5000';

const setToken = (token) => {
  localStorage.setItem('token', token);
};

const getToken = () => localStorage.getItem('token');

const authFetch = async (url, options = {}) => {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
  const res = await fetch(url, { ...options, headers });
  return res;
};

// login page logic
const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const errorDiv = document.getElementById('loginError');

    let valid = true;

    if (!emailInput.value || !emailInput.value.includes('@')) {
      emailInput.classList.add('is-invalid');
      valid = false;
    } else {
      emailInput.classList.remove('is-invalid');
    }

    if (!passwordInput.value) {
      passwordInput.classList.add('is-invalid');
      valid = false;
    } else {
      passwordInput.classList.remove('is-invalid');
    }

    if (!valid) return;

    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: emailInput.value,
        password: passwordInput.value
      })
    });

    const data = await res.json();

    if (!res.ok) {
      errorDiv.textContent = data.message || 'Login failed';
      errorDiv.classList.remove('d-none');
    } else {
      errorDiv.classList.add('d-none');
      setToken(data.token);
      // redirect to dashboard
      window.location.href = 'dashboard.html';
    }
  });
}
