import { useEffect, useState } from 'react';
import styled from 'styled-components';

const API_BASE = 'http://localhost:5000/api';
const DEFAULT_ORG_ID = '6b0443e43e853d53f2716094';

const Page = styled.div`
  max-width: 900px;
  margin: 32px auto;
  padding: 0 16px;
  font-family: system-ui, sans-serif;
`;

const Row = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
`;

const Input = styled.input`
  padding: 8px 10px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  flex: 1;
  min-width: 180px;
`;

const Button = styled.button`
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  background: #0f172a;
  color: #fff;
  cursor: pointer;
`;

const Card = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 12px 14px;
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: ${({ $active }) => ($active ? '#f1f5f9' : '#fff')};
`;

export default function App() {
  const [orgId, setOrgId] = useState(DEFAULT_ORG_ID);
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [projectTitle, setProjectTitle] = useState('');

  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState('');
  const [error, setError] = useState('');

  async function loadProjects(currentOrgId = orgId) {
    setError('');
    try {
      const res = await fetch(`${API_BASE}/projects?organizationId=${currentOrgId}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load projects');
      setProjects(data);
      if (data.length > 0) {
        const stillExists = data.some((p) => p._id === selectedProjectId);
        const nextId = stillExists ? selectedProjectId : data[0]._id;
        setSelectedProjectId(nextId);
      } else {
        setSelectedProjectId('');
        setTasks([]);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadTasks(projectId = selectedProjectId, currentOrgId = orgId) {
    if (!projectId || !currentOrgId) {
      setTasks([]);
      return;
    }
    try {
      const res = await fetch(
        `${API_BASE}/tasks?organizationId=${currentOrgId}&projectId=${projectId}`
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load tasks');
      setTasks(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadProjects(orgId);
  }, [orgId]);

  useEffect(() => {
    loadTasks(selectedProjectId, orgId);
  }, [selectedProjectId, orgId]);

  async function handleCreateProject(e) {
    e.preventDefault();
    if (!projectTitle.trim()) return;
    setError('');
    const res = await fetch(`${API_BASE}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: projectTitle.trim(),
        status: 'In Progress',
        organizationId: orgId,
      }),
    });
    const data = await res.json();
    if (!res.ok) return setError(data.error || 'Could not create project');
    setProjectTitle('');
    await loadProjects(orgId);
    setSelectedProjectId(data._id);
  }

  async function handleCreateTask(e) {
    e.preventDefault();
    if (!taskTitle.trim() || !selectedProjectId) return;
    setError('');
    const res = await fetch(`${API_BASE}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: taskTitle.trim(),
        status: 'Todo',
        projectId: selectedProjectId,
        organizationId: orgId,
      }),
    });
    const data = await res.json();
    if (!res.ok) return setError(data.error || 'Could not create task');
    setTaskTitle('');
    loadTasks(selectedProjectId, orgId);
  }

  async function handleToggleStatus(task) {
    const nextStatus = task.status === 'Completed' ? 'In Progress' : 'Completed';
    const res = await fetch(`${API_BASE}/tasks/${task._id}?organizationId=${orgId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      loadTasks(selectedProjectId, orgId);
    }
  }

  return (
    <Page>
      <h2>Multi-Tenant Client &amp; Project Portal</h2>

      <Row>
        <Input
          value={orgId}
          onChange={(e) => setOrgId(e.target.value)}
          placeholder="Organization ID"
        />
      </Row>

      {error && <p style={{ color: '#dc2626' }}>{error}</p>}

      <h3>Projects</h3>
      <form onSubmit={handleCreateProject}>
        <Row>
          <Input
            value={projectTitle}
            onChange={(e) => setProjectTitle(e.target.value)}
            placeholder="New project title..."
          />
          <Button type="submit">Add Project</Button>
        </Row>
      </form>

      {projects.map((project) => (
        <Card
          key={project._id}
          $active={project._id === selectedProjectId}
          onClick={() => setSelectedProjectId(project._id)}
          style={{ cursor: 'pointer' }}
        >
          <div>
            <strong>{project.title}</strong> — <span>{project.status}</span>
          </div>
          <small>{project._id}</small>
        </Card>
      ))}

      <h3>Tasks {selectedProjectId ? `for Project (${selectedProjectId})` : ''}</h3>
      <form onSubmit={handleCreateTask}>
        <Row>
          <Input
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            placeholder="New task title..."
            disabled={!selectedProjectId}
          />
          <Button type="submit" disabled={!selectedProjectId}>
            Add Task
          </Button>
        </Row>
      </form>

      {tasks.map((task) => (
        <Card key={task._id}>
          <div>
            <strong>{task.title}</strong> — <span>{task.status}</span>
          </div>
          <Button type="button" onClick={() => handleToggleStatus(task)}>
            {task.status === 'Completed' ? 'Mark In Progress' : 'Mark Completed'}
          </Button>
        </Card>
      ))}
    </Page>
  );
}