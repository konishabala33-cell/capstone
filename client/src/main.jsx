import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Resources from './pages/Resources';
import Details from './pages/Details';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ResourceForm from './pages/ResourceForm';
import './styles.css';
const Private = ({ children }) => localStorage.getItem('token') ? children : <Navigate to="/login" replace />;
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <nav><Link to="/"><b>Women Support Portal</b></Link><Link to="/resources">Resources</Link><Link to="/admin">Admin</Link></nav>
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/resources/:id" element={<Details />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Private><Dashboard /></Private>} />
        <Route path="/admin/new" element={<Private><ResourceForm /></Private>} />
        <Route path="/admin/edit/:id" element={<Private><ResourceForm /></Private>} />
        <Route path="*" element={<p>Page not found.</p>} />
      </Routes>
    </main>
  </BrowserRouter>
);
