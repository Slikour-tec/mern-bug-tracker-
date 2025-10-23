import React from 'react';
import BugItem from './BugItem';

export default function BugList({ bugs, onStatus, onDelete }) {
  if (!bugs || bugs.length === 0) return <div>No bugs yet.</div>;
  return (
    <ul>
      {bugs.map(b => <BugItem key={b._id} bug={b} onStatus={onStatus} onDelete={onDelete} />)}
    </ul>
  );
}
