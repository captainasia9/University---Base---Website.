function showMessage(message, isSuccess = true, elementId = 'form-message') {
  const messageDiv = document.getElementById(elementId);
  if (!messageDiv) return;

  messageDiv.textContent = message;
  messageDiv.style.color = isSuccess ? 'green' : 'red';

  // Optionally, for accessibility, announce the message to screen readers
  messageDiv.setAttribute('role', 'alert');
}

document.addEventListener('DOMContentLoaded', () => {
  const handleFormSubmit = (formId, successMsg, loadingMsg = 'Submitting...') => {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const messageId = `${formId}-message`;
      let messageDiv = document.getElementById(messageId);
      
      // Create message container if it doesn't exist
      if (!messageDiv) {
        messageDiv = document.createElement('div');
        messageDiv.id = messageId;
        messageDiv.className = 'form-message';
        form.appendChild(messageDiv);
      }

      showMessage(loadingMsg, true, messageId);

      setTimeout(() => {
        showMessage(successMsg, true, messageId);
        form.reset();
      }, 1500);
    });
  };

  handleFormSubmit('admission-form', 'Application submitted successfully!', 'Submitting application...');
  handleFormSubmit('contact-form', 'Message sent successfully!', 'Sending message...');
});
