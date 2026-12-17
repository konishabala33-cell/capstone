import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  useEffect(() => { api('/resources').then(setItems).catch(e => setError(e.message)); }, []);
  async function remove(id) {
    if (!window.confirm('Delete this resource?')) return;
    try {
      await api(`/resources/${id}`, { method: 'DELETE' });
      setItems(list => list.filter(i => i._id !== id));
    } catch (e) { setError(e.message); }
  }
  return <>
    <h1>Dashboard</h1>
    <Link to="/admin/new">Add resource</Link>{' '}
    <button onClick={() => { localStorage.removeItem('token'); navigate('/login'); }}>Log out</button>
    {error && <p className="error">{error}</p>}
    <div className="scroll"><table>
      <thead><tr><th>Title</th><th>Category</th><th>Actions</th></tr></thead>
      <tbody>{items.map(i => <tr key={i._id}><td>{i.title}</td><td>{i.category}</td>
        <td><Link to={`/admin/edit/${i._id}`}>Edit</Link> <button onClick={() => remove(i._id)}>Delete</button></td></tr>)}</tbody>
    </table></div>
  </>;
}
