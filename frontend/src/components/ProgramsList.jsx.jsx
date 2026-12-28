import React, { useEffect, useState } from 'react';
import api from '../api';

export default function ProgramsList() {
  const [programs, setPrograms] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    api.get('/programs/').then(res => setPrograms(res.data));
    api.get('/faculties/').then(res => setFaculties(res.data));
  }, []);

  const filtered = filter
    ? programs.filter(p => String(p.faculty) === filter)
    : programs;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Образовательные программы</h2>
      <select
        className="border p-2 mb-4"
        value={filter}
        onChange={e => setFilter(e.target.value)}
      >
        <option value="">Все факультеты</option>
        {faculties.map(f => (
          <option key={f.id} value={f.id}>{f.name}</option>
        ))}
      </select>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Название</th>
            <th className="border p-2">Факультет</th>
            <th className="border p-2">Стоимость</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(p => (
            <tr key={p.id}>
              <td className="border p-2">{p.name}</td>
              <td className="border p-2">{p.faculty_name}</td>
              <td className="border p-2">{p.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}