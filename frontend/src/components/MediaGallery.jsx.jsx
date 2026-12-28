import React, { useEffect, useState } from 'react';
import api from '../api';

export default function MediaGallery() {
  const [media, setMedia] = useState([]);
  const [file, setFile] = useState(null);

  const load = () => api.get('/media/').then(res => setMedia(res.data));

  useEffect(() => { load(); }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    await api.post('/media/', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    setFile(null);
    load();
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Медиафайлы</h2>
      <form onSubmit={handleUpload} className="mb-6">
        <input type="file" onChange={e => setFile(e.target.files[0])} className="mb-2" />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Загрузить</button>
      </form>
      <div className="grid grid-cols-3 gap-4">
        {media.map(m => (
          <div key={m.id} className="border p-2">
            <div className="text-sm">{m.filename}</div>
            <div className="text-xs text-gray-500">{m.mime_type}</div>
          </div>
        ))}
      </div>
    </div>
  );
}