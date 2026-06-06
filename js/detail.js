const params = new URLSearchParams(location.search);
const blogId = params.get('id');

async function loadDetail() {
  const container = document.getElementById('detailContent');

  if (!blogId) {
    container.innerHTML = '<div class="empty">No blog selected.</div>';
    return;
  }

  try {
    const blog = await api.getBlog(blogId);

    container.innerHTML = `
      <a class="back-link" onclick="history.back()">← Back</a>
      <h1 class="detail-title">${blog.title}</h1>
      <p class="detail-date">Published: ${blog.date || ''}</p>
      ${blog.image ? `<img class="detail-img" src="${blog.image}" alt="${blog.title}" />` : ''}
      <div class="detail-body">${blog.description}</div>
    `;
  } catch {
    container.innerHTML = '<div class="empty">Could not load blog.</div>';
  }
}

loadDetail();
