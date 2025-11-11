const btn = document.getElementById('toggleDark');
  const body = document.body;

  if(localStorage.getItem('darkMode') === 'true'){
    body.classList.add('dark-mode');
  }

  btn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', body.classList.contains('dark-mode'));
  });