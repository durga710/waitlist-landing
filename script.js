document.querySelector('.signup-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const emailInput = this.querySelector('input[type="email"]');
  const email = emailInput.value;
  if (email) {
    alert(`Thanks for joining the waitlist, ${email}!`);
    emailInput.value = '';
  }
});