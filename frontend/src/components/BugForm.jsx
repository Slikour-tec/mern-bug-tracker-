import React, { useState } from 'react';

export default function BugForm({ onCreate }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  async function submit(e) {
    e.preventDefault();
    if (!title) return alert('Title required');
    await onCreate({ title, description });
    setTitle(''); setDescription('');
  }

  return (
    <form onSubmit={submit} style={{ marginBottom: 20 }}>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
      <button type="submit">Report Bug</button>
    </form>
  );
}
