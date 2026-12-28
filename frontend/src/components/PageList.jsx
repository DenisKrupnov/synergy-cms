import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function PageList() {
  const [pages, setPages] = useState([]);
  useEffect(() => {
    api.get('/pages/').then(res => setPages(res.data));
  }, []);
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Страницы</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Slug</th>
            <th className="border p-2">Заголовок</th>
            <th className="border p-2">Статус</th>
            <th className="border p-2">Действие</th>
          </tr>
        </thead>
        <tbody>
          {pages.map(p => (
            <tr key={p.id}>
              <td className="border p-2">{p.slug}</td>
              <td className="border p-2">{p.title}</td>
              <td className="border p-2">{p.status}</td>
              <td className="border p-2">
                <Link to={`/pages/${p.slug}`} className="text-blue-600">Редактировать</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}