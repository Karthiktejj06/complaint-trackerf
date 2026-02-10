const API = '/api/complaints';

function showMessage(text, isError = false) {
  const msg = document.getElementById('message');
  msg.textContent = text;
  msg.style.color = isError ? 'red' : 'green';
}


if (document.getElementById('complaintForm')) {
  document.getElementById('complaintForm').addEventListener('submit', async e => {
    e.preventDefault();

    const payload = {
      fullName:   document.getElementById('fullName').value.trim(),
      email:      document.getElementById('email').value.trim(),
      subject:    document.getElementById('subject').value.trim(),
      description: document.getElementById('description').value.trim()
    };

    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error(await res.text());

      const data = await res.json();
      showMessage(`Submitted successfully! ID: ${data.id}`);
      e.target.reset();
    } catch (err) {
      showMessage('Error: ' + err.message, true);
    }
  });
}


if (document.getElementById('table')) {
  const tbody = document.querySelector('#table tbody');
  const noData = document.getElementById('noData');

  async function refresh() {
    try {
      const res = await fetch(API);
      const data = await res.json();

      tbody.innerHTML = '';
      if (data.length === 0) {
        noData.style.display = 'block';
        return;
      }
      noData.style.display = 'none';

   data.forEach(item => {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${item.id}</td>
    <td>${item.fullName}</td>
    <td>${item.email}</td>
    <td>${item.subject}</td>
    <td>${item.description.substring(0,60)}${item.description.length > 60 ? '...' : ''}</td>
    <td class="status-${item.status}">${item.status}</td>
    <td class="action-cell">
      <button class="action-btn resolve-btn" onclick="setStatus(${item.id}, 'resolved')">Resolve</button>
      <button class="action-btn reject-btn" onclick="setStatus(${item.id}, 'rejected')">Reject</button>
      <button class="action-btn delete-btn" onclick="remove(${item.id})">Delete</button>
    </td>
  `;
  tbody.appendChild(tr);
});
      
    } catch (e) {
      console.error(e);
    }
  }

  window.setStatus = async (id, status) => {
    try {
      await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      refresh();
    } catch (e) {}
  };

  window.remove = async id => {
    if (!confirm('Delete this complaint?')) return;
    try {
      await fetch(`${API}/${id}`, { method: 'DELETE' });
      refresh();
    } catch (e) {}
  };

  refresh();
}