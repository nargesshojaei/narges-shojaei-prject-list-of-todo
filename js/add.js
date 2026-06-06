const params = new URLSearchParams(location.search);
const editId = params.get('id');

function getCurrentDate() {
  const d = new Date();
  return d.toLocaleString('en-US', { month: 'long', year: 'numeric' });
}

async function loadBlogForEdit() {
  if (!editId) return;

  document.getElementById('formTitle').textContent = 'Edit Blog';
  document.getElementById('saveBtn').textContent = 'Edit Blog';

  try {
    const blog = await api.getBlog(editId);
    document.getElementById('titleInput').value = blog.title || '';
    document.getElementById('imageInput').value = blog.image || '';
    document.getElementById('descInput').value  = blog.description || '';
  } catch {
    alert('Failed to load blog.');
  }
}

async function handleSave() {
  const title       = document.getElementById('titleInput').value.trim();
  const image       = document.getElementById('imageInput').value.trim();
  const description = document.getElementById('descInput').value.trim();

  if (!title || !description) {
    alert('Please fill in Title and Description.');
    return;
  }

  const payload = { title, image, description, date: getCurrentDate() };

  try {
    if (editId) {
      await api.updateBlog(editId, { ...payload, id: editId });
    } else {
      await api.createBlog(payload);
    }
    location.href = 'index.html';
  } catch {
    alert('Failed to save. Make sure JSON Server is running.');
  }
}

loadBlogForEdit();
