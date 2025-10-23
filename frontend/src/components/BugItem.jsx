import React from 'react';

export default function BugItem({ bug, onStatus, onDelete }) {
  return (
    <li style={{ marginBottom: 10 }}>
      <strong>{bug.title}</strong> - <em>{bug.status}</em>
      <div>{bug.description}</div>
      <button onClick={()=> onStatus(bug._id, 'in-progress')}>Start</button>
      <button onClick={()=> onStatus(bug._id, 'resolved')}>Resolve</button>
      <button onClick={()=> onDelete(bug._id)}>Delete</button>
    </li>
  );
}
