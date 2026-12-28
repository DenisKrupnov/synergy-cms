import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';

export default function PageEditor() {
  const { slug } = useParams();
  const [page, setPage] = useState({ title: '', content: '', status: 'draft' });
  const [versions, setVersions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/pages/${slug}/`).then(res => {
      setPage(res.data);
      return api.get(`/pages/${slug}/versions/`);
    }).then(res => {
      setVersions(res.data);
      setLoading(false);
    });
  }, [slug]);

  const handleSave = async () => {
    await api.put(`/pages/${slug}/`, page);
    alert('Сохранено');
  };

  const handleRollback = async (versionId) => {
    await api.post(`/pages/${slug}/rollback/`, { version_id: versionId });
    window.location.reload();
  };

  if (loading) return <div className="p-6">Загрузка...</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <input
        className="border p-2 w-full mb-3"
        value={page.title}
        onChange={e => setPage({ ...page, title: e.target.value })}
        placeholder="Заголовок"
      />
      <textarea
        className="border p-2 w-full mb-3"
        value={page.content}
        onChange={e => setPage({ ...page, content: e.target.value })}
        rows={20}
      />
      <select
        className="border p-2 mb-3"
        value={page.status}
        onChange={e => setPage({ ...page, status: e.target.value })}
      >
        <option value="draft">Черновик</option>
        <option value="published">Опубликовано</option>
      </select>
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={handleSave}
      >
        Сохранить
      </button>

      <h3 className="mt-6 font-bold">История версий</h3>
      <ul className="mt-2 space-y-2">
        {versions.map(v => (
          <li key={v.id} className="border p-2 flex justify-between">
            <span>{new Date(v.created_at).toLocaleString()} — {v.author_email}</span>
            <button
              className="text-blue-600"
              onClick={() => handleRollback(v.id)}
            >
              Откатить
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}