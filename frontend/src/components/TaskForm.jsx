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

const AddBtn = styled.button`
  padding: 9px 16px;
  border-radius: 8px;
  border: none;
  background: #0f172a;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: #1e293b;
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

export default function TaskForm({ onCreate, disabled }) {
  const [title, setTitle] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || disabled || submitting) return;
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
        placeholder={disabled ? 'Select a project first...' : 'New task title...'}
        disabled={disabled || submitting}
      />
      <AddBtn type="submit" disabled={disabled || submitting}>
        {submitting ? 'Adding...' : 'Add Task'}
      </AddBtn>
    </Form>
  );
}