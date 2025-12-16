// department.js - Optional interaction example: highlight selected department

document.addEventListener('DOMContentLoaded', () => {
  const departmentLinks = document.querySelectorAll('.department-list a');

  departmentLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      // Remove active from all
      departmentLinks.forEach(l => l.classList.remove('active'));
      // Add active to clicked
      e.target.classList.add('active');
    });
  });
});
