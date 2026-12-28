import React from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './components/Login.jsx';
import PageEditor from './components/PageEditor.jsx';
import NewsEditor from './components/NewsEditor.jsx';

function PrivateRoute({ children }) {
  const token = localStorage.getItem('access_token');
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="p-4 bg-white border-b flex gap-4">
        <Link to="/pages/faculty-it" className="text-blue-600">Страницы</Link>
        <Link to="/news" className="text-blue-600">Новости</Link>
        <Link to="/login" className="text-gray-600">Вход</Link>
      </nav>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/pages/:slug"
          element={<PrivateRoute><PageEditor /></PrivateRoute>}
        />
        <Route
          path="/news"
          element={<PrivateRoute><NewsEditor /></PrivateRoute>}
        />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}