const BASE_URL = 'http://localhost:3000';

const api = {
  async getBlogs(search = '') {
    const url = search
      ? `${BASE_URL}/blogs?title_like=${encodeURIComponent(search)}`
      : `${BASE_URL}/blogs`;
    const res = await fetch(url);
    return res.json();
  },

  async getBlog(id) {
    const res = await fetch(`${BASE_URL}/blogs/${id}`);
    return res.json();
  },

  async createBlog(data) {
    const res = await fetch(`${BASE_URL}/blogs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async updateBlog(id, data) {
    const res = await fetch(`${BASE_URL}/blogs/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async deleteBlog(id) {
    await fetch(`${BASE_URL}/blogs/${id}`, { method: 'DELETE' });
  }
};
