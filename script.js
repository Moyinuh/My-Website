async function loadUsers() {
  const res = await fetch('/api/users');
  const users = await res.json();

  const list = document.getElementById('userList');
  list.innerHTML = '';

  users.forEach(u => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${u.id} - ${u.name} (${u.city})</span>`;

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.onclick = async () => {
      await fetch(`/api/users/${u.id}`, { method: 'DELETE' });
      loadUsers();
    };

    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

async function addUser() {
  const name = document.getElementById('nameInput').value;
  const city = document.getElementById('cityInput').value;

  if (!name) return alert('Enter a name');

  await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, city })
  });

  document.getElementById('nameInput').value = '';
  document.getElementById('cityInput').value = '';
  loadUsers();
}

// Load users when page opens
loadUsers();