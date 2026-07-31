import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import FormPage from './pages/FormPage';
import ComponentsPage from './pages/ComponentsPage';

function Navbar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-gray-700 hover:bg-gray-200'
    }`;

  return (
    <nav className="border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3">
        <span className="text-lg font-bold text-blue-700">TestApp</span>
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
        <NavLink to="/form" className={linkClass}>
          Formulário
        </NavLink>
        <NavLink to="/components" className={linkClass}>
          Componentes
        </NavLink>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/form" element={<FormPage />} />
          <Route path="/components" element={<ComponentsPage />} />
        </Routes>
      </main>
    </div>
  );
}
