// =========================================================
// Frontend JS — Form submission to Flask backend via fetch
// =========================================================

const BACKEND_URL = 'http://localhost:5000/submit';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const successState = document.getElementById('success-state');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Clear previous errors
    document.querySelectorAll('.form-group').forEach((g) => g.classList.remove('error'));

    // Gather form data
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Client-side validation
    let hasError = false;

    if (!name) {
      showFieldError('group-name', 'Please enter your name.');
      hasError = true;
    }

    if (!email || !isValidEmail(email)) {
      showFieldError('group-email', 'Please enter a valid email.');
      hasError = true;
    }

    if (!message) {
      showFieldError('group-message', 'Please enter a message.');
      hasError = true;
    }

    if (hasError) return;

    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    try {
      const response = await fetch(BACKEND_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await response.json();

      if (response.ok) {
        // Hide form, show success
        form.style.display = 'none';
        successState.classList.add('visible');
        showToast('Message delivered successfully!', 'success');
      } else {
        showToast(data.error || 'Something went wrong.', 'error');
      }
    } catch (err) {
      console.error('Fetch error:', err);
      showToast('Cannot reach the server. Is the Flask backend running?', 'error');
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  });
});

// Reset form to initial state
function resetForm() {
  const form = document.getElementById('contact-form');
  const successState = document.getElementById('success-state');

  form.reset();
  form.style.display = '';
  successState.classList.remove('visible');
}

// Show inline field error
function showFieldError(groupId, message) {
  const group = document.getElementById(groupId);
  group.classList.add('error');

  // Inject error message if not already present
  let errEl = group.querySelector('.error-message');
  if (!errEl) {
    errEl = document.createElement('span');
    errEl.classList.add('error-message');
    group.appendChild(errEl);
  }
  errEl.textContent = message;
  errEl.style.display = 'block';
}

// Simple email regex
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Toast notification
function showToast(message, type = 'success') {
  // Remove existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  // Auto-dismiss
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}
