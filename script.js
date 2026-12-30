document.addEventListener('DOMContentLoaded', () => {
  // Feature 1: Dark/light mode toggle
  const themeToggle = document.getElementById('theme-toggle');
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeToggle.textContent = document.body.classList.contains('dark-mode') ? 'Light Mode' : 'Dark Mode';
  });

  // Feature 2: Filter menu cards
  const filterButtons = document.querySelectorAll('[data-filter]');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.dataset.filter;
      document.querySelectorAll('.card').forEach(card => {
        card.style.display = category === 'all' || card.dataset.category === category ? 'block' : 'none';
      });
    });
  });

  // Feature 3: Feedback form handling
  const feedbackForm = document.getElementById('feedback-form');
  const formStatus = document.getElementById('form-status');
  feedbackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = feedbackForm.querySelector('input');
    const msgInput = feedbackForm.querySelector('textarea');
    if (nameInput.value.trim() && msgInput.value.trim()) {
      formStatus.textContent = 'Thank you! Your anonymized feedback has been received.';
      formStatus.style.color = '#4a6fa5';
      nameInput.value = '';
      msgInput.value = '';
    } else {
      formStatus.textContent = 'Please fill in both fields.';
      formStatus.style.color = '#dc3545';
    }
  });
});