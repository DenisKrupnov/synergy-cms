import React from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './components/Login.jsx';
import PageEditor from './components/PageEditor.jsx';
import PageList from './components/PageList.jsx';
import NewsEditor from './components/NewsEditor.jsx';
import MediaGallery from './components/MediaGallery.jsx';
import ProgramsList from './components/ProgramsList.jsx';

function PrivateRoute({ children }) {
  const token = localStorage.getItem('access_token');
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="p-4 bg-white border-b flex gap-4">
        <Link to="/pages" className="text-blue-600">Страницы</Link>
        <Link to="/news" className="text-blue-600">Новости</Link>
        <Link to="/media" className="text-blue-600">Медиа</Link>
        <Link to="/programs" className="text-blue-600">Программы</Link>
        <Link to="/login" className="text-gray-600">Вход</Link>
      </nav>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/pages" element={<PrivateRoute><PageList /></PrivateRoute>} />
        <Route path="/pages/:slug" element={<PrivateRoute><PageEditor /></PrivateRoute>} />
        <Route path="/news" element={<PrivateRoute><NewsEditor /></PrivateRoute>} />
        <Route path="/media" element={<PrivateRoute><MediaGallery /></PrivateRoute>} />
        <Route path="/programs" element={<PrivateRoute><ProgramsList /></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
