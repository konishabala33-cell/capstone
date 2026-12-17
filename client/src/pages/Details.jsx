import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api, CATEGORIES } from '../api';
export default function Details() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api(`/resources/${id}`).then(setItem).catch(e => setError(e.message)); }, [id]);
  if (error) return <p className="error">{error}</p>;
  if (!item) return <p>Loading…</p>;
  return <article>
    <h1>{item.title}</h1>
    <small>{CATEGORIES[item.category]}, added {new Date(item.dateAdded).toLocaleDateString('en-IN')}</small>
    <p>{item.description}</p>
    {item.contactNumber && <p>Call: <a href={`tel:${item.contactNumber}`}>{item.contactNumber}</a></p>}
    {item.websiteLink && <p><a href={item.websiteLink} target="_blank" rel="noreferrer">Visit website</a></p>}
  </article>;
}
