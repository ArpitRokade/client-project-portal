import { useEffect, useState } from 'react';
import styled from 'styled-components';
import ErrorBanner from './components/ErrorBanner';
import ProjectSection from './components/ProjectSection';
import TaskSection from './components/TaskSection';

const API_BASE = 'http://localhost:5000/api';

const Page = styled.div`
  min-height: 100vh;
  background: ${props => props.$dark ? '#0f172a' : '#f8fafc'};
  color: ${props => props.$dark ? '#f1f5f9' : '#0f172a'};
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
`;

const Container = styled.main`
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px 40px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(300px, 1fr) minmax(360px, 1.4fr);
  gap: 20px;
  align-items: start;
  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const LoginBox = styled.div`
  max-width: 380px;
  margin: 80px auto;
  background: ${props => props.$dark ? '#1e293b' : 'white'};
  color: ${props => props.$dark ? '#f1f5f9' : '#0f172a'};
  padding: 28px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  gap: 12px;
  h2 { color: ${props => props.$dark ? '#f1f5f9' : '#0f172a'}; margin: 0; }
  input { padding: 10px; border: 1px solid ${props => props.$dark ? '#334155' : '#cbd5e1'}; border-radius: 8px; font-size: 15px; background: ${props => props.$dark ? '#0f172a' : 'white'}; color: ${props => props.$dark ? '#f1f5f9' : '#0f172a'}; }
  button { padding: 11px; background: #0f172a; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 15px; }
`;

const TopBar = styled.div`
  max-width: 1180px;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  h1 { font-size: 20px; margin: 0; color: ${props => props.$dark ? '#f1f5f9' : '#0f172a'}; }
  button { padding: 8px 14px; border-radius: 8px; border: 1px solid ${props => props.$dark ? '#334155' : '#cbd5e1'}; background: ${props => props.$dark ? '#1e293b' : 'white'}; color: ${props => props.$dark ? '#f1f5f9' : '#0f172a'}; cursor: pointer; }
`;

const StatsBar = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
`;

const StatCard = styled.div`
  background: ${props => props.$dark ? '#1e293b' : 'white'};
  padding: 16px 20px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  flex: 1;
  h3 { margin: 0; font-size: 28px; color: ${props => props.$dark ? '#f1f5f9' : '#0f172a'}; }
  p { margin: 4px 0 0; color: ${props => props.$dark ? '#94a3b8' : '#64748b'}; font-size: 14px; }
`;

const PopupOverlay = styled.div`
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
`;

const PopupCard = styled.div`
  background: white;
  padding: 28px;
  border-radius: 12px;
  max-width: 360px;
  width: 90%;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 12px;
  h2 { color: #0f172a; margin: 0; }
  p { color: #64748b; margin: 0; }
  button { padding: 11px; background: #0f172a; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 15px; }
`;

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [loggedUser, setLoggedUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch { return null; }
  });
  const [darkMode, setDarkMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [orgName, setOrgName] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [isOrgCreator, setIsOrgCreator] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);

  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState('');
  const [tasks, setTasks] = useState([]);
  const [tasksLoading, setTasksLoading] = useState(false);
  const [error, setError] = useState('');

  const selectedProject = projects.find((item) => item._id === selectedProjectId) || null;

  function authHeaders() {
    return { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` };
  }

  async function handleLogin(e) {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      localStorage.setItem('token', data.accessToken);
      if (data.user) {
        localStorage.setItem('user', JSON.stringify(data.user));
        setLoggedUser(data.user);
      }
      setToken(data.accessToken);
      setEmail('');
      setPassword('');
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    setError('');
    try {
      let orgId = null;
      if (isOrgCreator) {
        const orgRes = await fetch(`${API_BASE}/organizations`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: orgName }),
        });
        const orgData = await orgRes.json();
        if (!orgRes.ok) throw new Error(orgData.message || 'Org create failed');
        orgId = orgData._id;
      }
      const regRes = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, inviteCode, isOrgCreator, organizationId: orgId }),
      });
      const regData = await regRes.json();
      if (!regRes.ok) throw new Error(regData.message || 'Register failed');
      setShowSuccess(true);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken('');
    setLoggedUser(null);
    setProjects([]);
    setTasks([]);
    setSelectedProjectId('');
  }

  async function loadProjects(preferredId) {
    if (!token) return;
    setProjectsLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/projects`, { headers: authHeaders() });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || data.message || 'Failed to load projects');
      const list = Array.isArray(data) ? data : [];
      setProjects(list);
      if (list.length > 0) {
        const target = preferredId || selectedProjectId;
        const exists = list.some((p) => p._id === target);
        setSelectedProjectId(exists ? target : list[0]._id);
      } else {
        setSelectedProjectId('');
        setTasks([]);
      }
    } catch (err) {
      setError(err.message || 'Could not load projects');
      setProjects([]);
    } finally {
      setProjectsLoading(false);
    }
  }

  async function loadTasks(projectId) {
    if (!projectId || !token) { setTasks([]); return; }
    setTasksLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/tasks?projectId=${projectId}`, { headers: authHeaders() });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || data.message || 'Failed to load tasks');
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Could not load tasks');
      setTasks([]);
    } finally {
      setTasksLoading(false);
    }
  }

  useEffect(() => { if (token) loadProjects(); }, [token]);
  useEffect(() => { if (token && selectedProjectId) loadTasks(selectedProjectId); }, [selectedProjectId, token]);

  async function handleCreateProject(title) {
    setError('');
    try {
      const res = await fetch(`${API_BASE}/projects`, { method: 'POST', headers: authHeaders(), body: JSON.stringify({ title, status: 'In Progress' }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || data.message || 'Could not create project');
      await loadProjects(data._id);
      return true;
    } catch (err) { setError(err.message || 'Could not create project'); return false; }
  }

  async function handleCreateTask(title) {
    if (!selectedProjectId) return false;
    setError('');
    try {
      const res = await fetch(`${API_BASE}/tasks`, { method: 'POST', headers: authHeaders(), body: JSON.stringify({ title, status: 'Todo', projectId: selectedProjectId }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || data.message || 'Could not create task');
      await loadTasks(selectedProjectId);
      return true;
    } catch (err) { setError(err.message || 'Could not create task'); return false; }
  }

  async function handleProjectStatusChange(projectId, nextStatus) {
    setError('');
    try {
      const res = await fetch(`${API_BASE}/projects/${projectId}`, { method: 'PATCH', headers: authHeaders(), body: JSON.stringify({ status: nextStatus }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || data.message || 'Could not update project');
      await loadProjects(selectedProjectId);
    } catch (err) { setError(err.message || 'Could not update project'); }
  }

  async function handleDeleteProject(projectId) {
    setError('');
    try {
      const res = await fetch(`${API_BASE}/projects/${projectId}`, { method: 'DELETE', headers: authHeaders() });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || data.message || 'Could not delete project');
      if (projectId === selectedProjectId) { setSelectedProjectId(''); setTasks([]); }
      await loadProjects();
    } catch (err) { setError(err.message || 'Could not delete project'); }
  }

  async function handleTaskStatusChange(taskId, nextStatus) {
    setError('');
    try {
      const res = await fetch(`${API_BASE}/tasks/${taskId}`, { method: 'PATCH', headers: authHeaders(), body: JSON.stringify({ status: nextStatus }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || data.message || 'Could not update task');
      await loadTasks(selectedProjectId);
    } catch (err) { setError(err.message || 'Could not update task'); }
  }

  async function handleDeleteTask(taskId) {
    setError('');
    try {
      const res = await fetch(`${API_BASE}/tasks/${taskId}`, { method: 'DELETE', headers: authHeaders() });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || data.message || 'Could not delete task');
      await loadTasks(selectedProjectId);
    } catch (err) { setError(err.message || 'Could not delete task'); }
  }

  if (!token) {
    return (
      <Page $dark={darkMode}>
        {showSuccess && (
          <PopupOverlay>
            <PopupCard>
              <div style={{ fontSize: '40px' }}>✅</div>
              <h2>Registered Successfully!</h2>
              <p>Your account and organization have been created. Now login with your email and password.</p>
              <button onClick={() => { setShowSuccess(false); setIsRegister(false); setName(''); setOrgName(''); setInviteCode(''); setEmail(''); setPassword(''); setError(''); }}>
                Go to Login
              </button>
            </PopupCard>
          </PopupOverlay>
        )}
        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '16px 24px' }}>
          <button onClick={() => setDarkMode(!darkMode)} style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', background: darkMode ? '#1e293b' : 'white', color: darkMode ? '#f1f5f9' : '#0f172a', cursor: 'pointer' }}>
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
        <LoginBox $dark={darkMode}>
          <h2>{isRegister ? 'Register to Client Portal' : 'Login to Client Portal'}</h2>
          <p style={{ color: darkMode ? '#94a3b8' : '#64748b', margin: 0 }}>Multi-tenant B2B Portal</p>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <form onSubmit={isRegister ? handleRegister : handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {isRegister && (
              <>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" />
                <label style={{ fontSize: '13px', color: darkMode ? '#cbd5e1' : '#334155', display: 'flex', gap: '6px', alignItems: 'center' }}>
                  <input type="checkbox" checked={isOrgCreator} onChange={(e) => setIsOrgCreator(e.target.checked)} /> I am creating a new Organization
                </label>
                {isOrgCreator ? (
                  <input value={orgName} onChange={(e) => setOrgName(e.target.value)} placeholder="Organization Name" />
                ) : (
                  <input value={inviteCode} onChange={(e) => setInviteCode(e.target.value)} placeholder="Enter Invite Code (e.g. X7K9P2)" />
                )}
              </>
            )}
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
            <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
          </form>
          <button onClick={() => { setIsRegister(!isRegister); setError(''); }} style={{ background: darkMode ? '#1e293b' : 'white', color: darkMode ? '#f1f5f9' : '#0f172a', border: `1px solid ${darkMode ? '#334155' : '#cbd5e1'}` }}>
            {isRegister ? 'Already have account? Login' : 'New here? Register'}
          </button>
        </LoginBox>
      </Page>
    );
  }

  const completedTasks = tasks.filter((t) => t.status === 'Completed').length;

  return (
    <Page $dark={darkMode}>
      <TopBar $dark={darkMode}>
        <h1>Client Project Portal</h1>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          {loggedUser && (
            <span style={{ fontSize: '14px', color: darkMode ? '#cbd5e1' : '#64748b' }}>
              Hi, {loggedUser.name} • <b>{loggedUser.role}</b>
            </span>
          )}
          <button onClick={() => setDarkMode(!darkMode)}>{darkMode ? '☀️ Light' : '🌙 Dark'}</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </TopBar>
      <Container>
        <StatsBar>
          <StatCard $dark={darkMode}><h3>{projects.length}</h3><p>Total Projects</p></StatCard>
          <StatCard $dark={darkMode}><h3>{tasks.length}</h3><p>Total Tasks in Selected Project</p></StatCard>
          <StatCard $dark={darkMode}><h3>{completedTasks}</h3><p>Completed Tasks</p></StatCard>
        </StatsBar>
        <ErrorBanner message={error} onClose={() => setError('')} />
        <Grid>
          <ProjectSection $dark={darkMode} projects={projects} loading={projectsLoading} selectedProjectId={selectedProjectId} onSelectProject={setSelectedProjectId} onCreateProject={handleCreateProject} onStatusChangeProject={handleProjectStatusChange} onDeleteProject={handleDeleteProject} disabled={false} />
          <TaskSection $dark={darkMode} selectedProject={selectedProject} tasks={tasks} loading={tasksLoading} onCreateTask={handleCreateTask} onStatusChange={handleTaskStatusChange} onDeleteTask={handleDeleteTask} disabled={false} />
        </Grid>
      </Container>
    </Page>
  );
}