// frontend/js/app.js

// Login form handler to set Zoho SalesIQ visitor variables
document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value || 'Guest';
  const email = document.getElementById('email').value || '';
  const interest = document.getElementById('interest').value;

  // Set SalesIQ visitor fields
  if (window.$zoho && $zoho.salesiq && $zoho.salesiq.visitor) {
    $zoho.salesiq.visitor.name(name);
    if (email) $zoho.salesiq.visitor.email(email);
    $zoho.salesiq.visitor.custom({
      interest: interest,
      last_view: '',
      budget: '',
    });
  }

  alert('Logged in as ' + name + '. Open the chat widget to start SmartShop AI.');
});