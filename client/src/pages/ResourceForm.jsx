import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api, CATEGORIES } from '../api';
const empty = { title: '', category: '', description: '', contactNumber: '', websiteLink: '' };
export default function ResourceForm() {
  const { id } = useParams();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  useEffect(() => { if (id) api(`/resources/${id}`).then(d => setForm({ ...empty, ...d })).catch(e => setError(e.message)); }, [id]);
  const field = name => ({ name, value: form[name], onChange: e => setForm({ ...form, [name]: e.target.value }) });
  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) return setError('Enter a title.');
    if (form.description.trim().length < 20) return setError('Description needs at least 20 characters.');
    if (form.websiteLink && !/^https?:\/\/[^\s.]+\.\S+$/.test(form.websiteLink.trim())) return setError('Website must start with http:// or https://');
    try {
      await api(id ? `/resources/${id}` : '/resources', { method: id ? 'PUT' : 'POST', body: form });
      navigate('/admin');
    } catch (err) { setError(err.message); }
  }
  return <form onSubmit={submit}>
    <h1>{id ? 'Edit' : 'Add'} resource</h1>
    <label>Title<input required {...field('title')} /></label>
    <label>Category<select required {...field('category')}><option value="">Choose one</option>{Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
    <label>Description<textarea required rows="5" {...field('description')} /></label>
    <label>Contact number (recommended for helplines and organizations)<input {...field('contactNumber')} /></label>
    <label>Website link<input type="url" {...field('websiteLink')} /></label>
    {error && <p className="error">{error}</p>}
    <button>Save resource</button>
  </form>;
}
