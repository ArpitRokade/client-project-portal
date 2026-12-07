import styled from 'styled-components';
import ProjectCard from './ProjectCard';
import EmptyState from './EmptyState';

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export default function ProjectList({
  projects,
  loading,
  selectedProjectId,
  onSelectProject,
  onStatusChangeProject,
  onDeleteProject,
}) {
  if (loading) {
    return (
      <EmptyState
        title="Loading projects..."
        subtitle="Fetching records for active organization"
      />
    );
  }

  if (!projects.length) {
    return (
      <EmptyState
        title="No projects found"
        subtitle="Create a new project above or switch to another organization ID."
      />
    );
  }

  return (
    <List>
      {projects.map((project) => (
        <ProjectCard
          key={project._id}
          project={project}
          isSelected={project._id === selectedProjectId}
          onSelect={onSelectProject}
          onStatusChange={onStatusChangeProject}
          onDelete={onDeleteProject}
        />
      ))}
    </List>
  );
}