import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders header', () => {
  render(<App />);
  expect(screen.getByText(/MERN Bug Tracker/i)).toBeInTheDocument();
});

test('shows no bugs message when empty', () => {
  render(<App />);
  expect(screen.getByText(/No bugs yet./i)).toBeInTheDocument();
});
