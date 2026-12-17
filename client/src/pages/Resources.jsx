import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api, CATEGORIES } from '../api';
const Card = ({ item }) => <Link className="card" to={`/resources/${item._id}`}><h3>{item.title}</h3><small>{CATEGORIES[item.category]}</small></Link>;
export default function Resources() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || '';
  const [search, setSearch] = useState('');
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let current = true;
    setError('');
    api(`/resources?${new URLSearchParams({ category, search })}`)
      .then(d => current && setItems(d))
      .catch(e => current && setError(e.message));
    return () => { current = false; };
  }, [category, search]);
  return <>
    <h1>Resources</h1>
    <input aria-label="Search by title" placeholder="Search by title" value={search} onChange={e => setSearch(e.target.value)} />
    <select aria-label="Category" value={category} onChange={e => setParams(e.target.value ? { category: e.target.value } : {})}>
      <option value="">All categories</option>
      {Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
    </select>
    {error ? <p className="error">{error}</p> : !items ? <p>Loading…</p> : !items.length ? <p>No resources match. Try another search or category.</p> :
      <div className="grid">{items.map(i => <Card key={i._id} item={i} />)}</div>}
  </>;
}
