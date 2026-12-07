// src/components/TaskList.jsx
import styled from 'styled-components';
import TaskItem from './TaskItem';
import EmptyState from './EmptyState';

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export default function TaskList({
  tasks,
  loading,
  hasSelectedProject,
  isFiltered = false,
  onStatusChange,
  onDeleteTask,
}) {
  if (!hasSelectedProject) {
    return (
      <EmptyState
        title="No project selected"
        subtitle="Pick a project on the left to view and manage its tasks."
      />
    );
  }

  if (loading) {
    return (
      <EmptyState
        title="Loading tasks..."
        subtitle="Syncing tasks from database"
      />
    );
  }

  if (!tasks.length) {
    return isFiltered ? (
      <EmptyState
        title="No matching tasks"
        subtitle="Try clearing your search or switching the status filter."
      />
    ) : (
      <EmptyState
        title="No tasks in this project yet"
        subtitle="Add your first task above to get started."
      />
    );
  }

  return (
    <List>
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onStatusChange={onStatusChange}
          onDelete={onDeleteTask}
        />
      ))}
    </List>
  );
}