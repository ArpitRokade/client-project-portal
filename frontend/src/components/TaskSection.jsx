import { useState } from 'react';
import styled from 'styled-components';

const Card = styled.div`
  background: ${props => props.$dark ? '#1e293b' : 'white'};
  color: ${props => props.$dark ? '#f1f5f9' : '#0f172a'};
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  h2 { margin: 0; font-size: 18px; color: ${props => props.$dark ? '#f1f5f9' : '#0f172a'}; }
  span { background: ${props => props.$dark ? '#0f172a' : '#f1f5f9'}; color: ${props => props.$dark ? '#cbd5e1' : '#64748b'}; padding: 2px 10px; border-radius: 20px; font-size: 13px; }
`;

const Form = styled.div`
  display: flex;
  gap: 8px;
  input { flex: 1; padding: 10px; border: 1px solid ${props => props.$dark ? '#334155' : '#cbd5e1'}; border-radius: 8px; background: ${props => props.$dark ? '#0f172a' : 'white'}; color: ${props => props.$dark ? '#f1f5f9' : '#0f172a'}; }
  button { padding: 10px 16px; background: #0f172a; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; }
  button:disabled { background: ${props => props.$dark ? '#334155' : '#94a3b8'}; cursor: not-allowed; }
`;

const TaskItem = styled.div`
  padding: 12px;
  border: 1px solid ${props => props.$dark ? '#334155' : '#e2e8f0'};
  background: ${props => props.$dark ? '#0f172a' : 'white'};
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  p { margin: 0; font-weight: 600; color: ${props => props.$dark ? '#f1f5f9' : '#0f172a'}; }
  small { color: ${props => props.$dark ? '#94a3b8' : '#64748b'}; }
`;

const Empty = styled.div`
  border: 1px dashed ${props => props.$dark ? '#334155' : '#cbd5e1'};
  background: ${props => props.$dark ? '#0f172a' : '#f8fafc'};
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  h3 { margin: 0; color: ${props => props.$dark ? '#f1f5f9' : '#0f172a'}; }
  p { color: ${props => props.$dark ? '#94a3b8' : '#64748b'}; margin: 6px 0 0; font-size: 14px; }
`;

export default function TaskSection({ $dark, selectedProject, tasks, loading, onCreateTask, onStatusChange, onDeleteTask }) {
  const [title, setTitle] = useState('');

  async function handleAdd() {
    if (!title.trim() || !selectedProject) return;
    const ok = await onCreateTask(title.trim());
    if (ok) setTitle('');
  }

  return (
    <Card $dark={$dark}>
      <Header $dark={$dark}>
        <h2>Tasks</h2>
        <span>{tasks.length}</span>
      </Header>
      <Form $dark={$dark}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={selectedProject ? "New task title..." : "Select a project first..."} disabled={!selectedProject} onKeyDown={(e) => { if (e.key === 'Enter') handleAdd(); }} />
        <button onClick={handleAdd} disabled={!selectedProject}>Add Task</button>
      </Form>
      {loading ? <p>Loading...</p> : !selectedProject ? (
        <Empty $dark={$dark}>
          <h3>No project selected</h3>
          <p>Pick a project on the left to view and manage its tasks.</p>
        </Empty>
      ) : tasks.length === 0 ? (
        <Empty $dark={$dark}>
          <h3>No tasks yet</h3>
          <p>Create a task above for {selectedProject.title}.</p>
        </Empty>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {tasks.map((t) => (
            <TaskItem key={t._id} $dark={$dark}>
              <div>
                <p>{t.title}</p>
                <small>{t.status}</small>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <select value={t.status} onChange={(e) => onStatusChange(t._id, e.target.value)} style={{ padding: '6px', borderRadius: '6px', background: $dark ? '#1e293b' : 'white', color: $dark ? '#f1f5f9' : '#0f172a' }}>
                  <option>Todo</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
                <button onClick={() => onDeleteTask(t._id)} style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', padding: '6px 10px', cursor: 'pointer' }}>Delete</button>
              </div>
            </TaskItem>
          ))}
        </div>
      )}
    </Card>
  );
}