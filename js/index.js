let searchTimer = null;

function excerpt(text) {
  const firstLine = text.split('\n')[0];
  return firstLine.length > 70 ? firstLine.slice(0, 70) + '...' : firstLine + '...';
}

function renderBlogs(blogs) {
  const list = document.getElementById('blogList');

  if (!blogs.length) {
    list.innerHTML = '<div class="empty">No blogs found.</div>';
    return;
  }

  list.innerHTML = blogs.map(blog => `
    <div class="blog-card">
      <h2 class="card-title">${blog.title}</h2>
      <p class="card-excerpt">${excerpt(blog.description)}</p>
      <p class="card-date">${blog.date || ''}</p>
      <div class="card-actions">
        <button class="btn-read" onclick="location.href='detail.html?id=${blog.id}'">Read More</button>
        <button class="btn-edit" onclick="location.href='add.html?id=${blog.id}'">Edit</button>
      </div>
    </div>
  `).join('');
}

async function loadBlogs(search = '') {
  try {
    const blogs = await api.getBlogs(search);
    renderBlogs(blogs);
  } catch {
    document.getElementById('blogList').innerHTML =
      '<div class="empty">Could not connect to server. Make sure JSON Server is running on port 3000.</div>';
  }
}

// Search with debounce — backend handles filtering
document.getElementById('searchInput').addEventListener('input', (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => loadBlogs(e.target.value.trim()), 350);
});

loadBlogs();
