import { Link } from 'react-router-dom';
import { CATEGORIES } from '../api';
export default function Home() {
  return <>
    <h1>Know your rights. Find help.</h1>
    <p>Information on women’s rights, government schemes, helplines and support organizations. No login needed.</p>
    <p className="urgent">In immediate danger? Call <a href="tel:112">112</a>. Women Helpline: <a href="tel:181">181</a>.</p>
    <div className="grid">
      {Object.entries(CATEGORIES).map(([key, label]) => <Link className="card" key={key} to={`/resources?category=${key}`}>{label}</Link>)}
    </div>
  </>;
}
