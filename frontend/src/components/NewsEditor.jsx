import React, { useEffect, useState } from 'react';
import api from '../api';

export default function NewsEditor() {
  const [news, setNews] = useState([]);
  const [form, setForm] = useState({ title: '', excerpt: '', body: '' });

  useEffect(() => {
    api.get('/news/').then(res => setNews(res.data));
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post('/news/', form);
    setForm({ title: '', excerpt: '', body: '' });
    const res = await api.get('/news/');
    setNews(res.data);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Новости</h2>
      <form onSubmit={handleCreate} className="mb-6">
        <input
          className="border p-2 w-full mb-2"
          placeholder="Заголовок"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />
        <input
          className="border p-2 w-full mb-2"
          placeholder="Краткое описание"
          value={form.excerpt}
          onChange={e => setForm({ ...form, excerpt: e.target.value })}
        />
        <textarea
          className="border p-2 w-full mb-2"
          placeholder="Текст новости"
          rows={5}
          value={form.body}
          onChange={e => setForm({ ...form, body: e.target.value })}
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Создать
        </button>
      </form>

      <ul className="space-y-2">
        {news.map(item => (
          <li key={item.id} className="border p-3">
            <strong>{item.title}</strong>
            <div className="text-sm text-gray-600">{item.excerpt}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}