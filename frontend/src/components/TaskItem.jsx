// src/components/TaskItem.jsx
import styled from 'styled-components';
import StatusBadge from './StatusBadge';

const RowCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  background: #ffffff;
  flex-wrap: wrap;
`;

const LeftInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

const TaskTitle = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: ${({ $done }) => ($done ? '#64748b' : '#0f172a')};
  text-decoration: ${({ $done }) => ($done ? 'line-through' : 'none')};
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Select = styled.select`
  padding: 6px 10px;
  border-radius: 7px;
  border: 1px solid #cbd5e1;
  background: #fff;
  color: #0f172a;
  font-size: 13px;
  cursor: pointer;
`;

const DeleteBtn = styled.button`
  padding: 6px 10px;
  border-radius: 7px;
  border: 1px solid #fecaca;
  background: #fff;
  color: #dc2626;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background: #fef2f2;
  }
`;

export default function TaskItem({ task, onStatusChange, onDelete }) {
  const isCompleted = task.status === 'Completed';

  return (
    <RowCard>
      <LeftInfo>
        <TaskTitle $done={isCompleted}>{task.title}</TaskTitle>
        <StatusBadge status={task.status || 'Todo'} />
      </LeftInfo>
      <Actions>
        <Select
          value={task.status || 'Todo'}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          aria-label={`Status for ${task.title}`}
        >
          <option value="Todo">Todo</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </Select>
        <DeleteBtn type="button" onClick={() => onDelete(task._id)}>
          Delete
        </DeleteBtn>
      </Actions>
    </RowCard>
  );
}