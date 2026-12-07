import { useState } from 'react';
import styled from 'styled-components';

const Form = styled.form`
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
`;

const Input = styled.input`
  flex: 1;
  min-width: 180px;
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  font-size: 14px;
  color: #0f172a;

  &:focus {
    outline: 2px solid #4f46e5;
    outline-offset: 1px;
  }
`;

const PrimaryBtn = styled.button`
  padding: 9px 16px;
  border-radius: 8px;
  border: none;
  background: #4f46e5;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: #4338ca;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export default function ProjectForm({ onCreate, disabled }) {
  const [title, setTitle] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || submitting) return;
    setSubmitting(true);
    try {
      const ok = await onCreate(title.trim());
      if (ok) setTitle('');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New project title..."
        disabled={disabled || submitting}
      />
      <PrimaryBtn type="submit" disabled={disabled || submitting}>
        {submitting ? 'Adding...' : 'Add Project'}
      </PrimaryBtn>
    </Form>
  );
}