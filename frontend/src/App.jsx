import React, { useEffect, useState } from 'react';
import BugForm from './components/BugForm';
import BugList from './components/BugList';
import ErrorBoundary from './ErrorBoundary';
import { getBugs, createBug, updateBug, deleteBug } from './api/bugsApi';

export default function App() {
  const [bugs, setBugs] = useState([]);
  const [error, setError] = useState(null);

  useEffect(()=> { fetchBugs(); }, []);

  async function fetchBugs() {
    try {
      const data = await getBugs();
      setBugs(data);
    } catch (err) {
      console.error(err);
      setError('Failed to load bugs');
    }
  }

  async function addBug(payload) {
    const created = await createBug(payload);
    setBugs(prev => [created, ...prev]);
  }

  async function changeStatus(id, status) {
    // INTENTIONAL BUG: optimistic update mutates state directly (should create copy)
    const b = bugs.find(x => x._id === id);
    if (b) b.status = status; // <- bug for debugging exercise
    setBugs([...bugs]);
    await updateBug(id, { status });
  }

  async function removeBug(id) {
    await deleteBug(id);
    setBugs(prev => prev.filter(b => b._id !== id));
  }

  if (error) return <div>{error}</div>;

  return (
    <ErrorBoundary>
      <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
        <h1>MERN Bug Tracker</h1>
        <BugForm onCreate={addBug} />
        <BugList bugs={bugs} onStatus={changeStatus} onDelete={removeBug} />
      </div>
    </ErrorBoundary>
  );
}
