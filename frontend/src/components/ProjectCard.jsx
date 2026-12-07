import styled from 'styled-components';
import StatusBadge from './StatusBadge';

const Card = styled.div`
  border: 1px solid ${({ $active }) => ($active ? '#4f46e5' : '#e2e8f0')};
  background: ${({ $active }) => ($active ? '#eef2ff' : '#ffffff')};
  border-radius: 10px;
  padding: 12px 14px;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;

  &:hover {
    border-color: ${({ $active }) => ($active ? '#4f46e5' : '#94a3b8')};
  }
`;

const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

const Title = styled.div`
  font-weight: 600;
  font-size: 15px;
  color: #0f172a;
`;

const BottomRow = styled.div`
  margin-top: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
`;

const Meta = styled.span`
  font-size: 12px;
  color: #64748b;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const Select = styled.select`
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
  font-size: 12px;
  cursor: pointer;
`;

const DeleteBtn = styled.button`
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid #fecaca;
  background: #ffffff;
  color: #dc2626;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background: #fef2f2;
  }
`;

export default function ProjectCard({
  project,
  isSelected,
  onSelect,
  onStatusChange,
  onDelete,
}) {
  return (
    <Card $active={isSelected} onClick={() => onSelect(project._id)}>
      <TopRow>
        <Title>{project.title}</Title>
        <StatusBadge status={project.status || 'In Progress'} />
      </TopRow>

      <BottomRow>
        <Meta>ID: {project._id}</Meta>
        <Actions onClick={(e) => e.stopPropagation()}>
          <Select
            value={project.status || 'In Progress'}
            onChange={(e) => onStatusChange(project._id, e.target.value)}
            aria-label={`Status for ${project.title}`}
          >
            <option value="Todo">Todo</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </Select>
          <DeleteBtn type="button" onClick={() => onDelete(project._id)}>
            Delete
          </DeleteBtn>
        </Actions>
      </BottomRow>
    </Card>
  );
}