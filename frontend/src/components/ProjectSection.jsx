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
  button { padding: 10px 16px; background: #4f46e5; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; }
`;

const ProjectItem = styled.div`
  padding: 12px;
  border: 1px solid ${props => props.$active ? '#4f46e5' : props.$dark ? '#334155' : '#e2e8f0'};
  background: ${props => props.$active ? (props.$dark ? '#312e81' : '#eef2ff') : props.$dark ? '#0f172a' : 'white'};
  border-radius: 8px;
  cursor: pointer;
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

export default function ProjectSection({ $dark, projects, loading, selectedProjectId, onSelectProject, onCreateProject, onStatusChangeProject, onDeleteProject }) {
  const [title, setTitle] = useState('');

  async function handleAdd() {
    if (!title.trim()) return;
    const ok = await onCreateProject(title.trim());
    if (ok) setTitle('');
  }

  return (
    <Card $dark={$dark}>
      <Header $dark={$dark}>
        <h2>Projects</h2>
        <span>{projects.length}</span>
      </Header>
      <Form $dark={$dark}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New project title..." onKeyDown={(e) => { if (e.key === 'Enter') handleAdd(); }} />
        <button onClick={handleAdd}>Add Project</button>
      </Form>
      {loading ? <p>Loading...</p> : projects.length === 0 ? (
        <Empty $dark={$dark}>
          <h3>No projects found</h3>
          <p>Create a new project above.</p>
        </Empty>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {projects.map((p) => (
            <ProjectItem key={p._id} $dark={$dark} $active={p._id === selectedProjectId} onClick={() => onSelectProject(p._id)}>
              <div>
                <p>{p.title}</p>
                <small>{p.status}</small>
              </div>
              <div style={{ display: 'flex', gap: '6px' }} onClick={(e) => e.stopPropagation()}>
                <select value={p.status} onChange={(e) => onStatusChangeProject(p._id, e.target.value)} style={{ padding: '6px', borderRadius: '6px', background: $dark ? '#1e293b' : 'white', color: $dark ? '#f1f5f9' : '#0f172a' }}>
                  <option>Planned</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
                <button onClick={() => onDeleteProject(p._id)} style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', padding: '6px 10px', cursor: 'pointer' }}>Delete</button>
              </div>
            </ProjectItem>
          ))}
        </div>
      )}
    </Card>
  );
}