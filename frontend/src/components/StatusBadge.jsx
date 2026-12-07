import styled from 'styled-components';

const badgeStyles = {
  Todo: { bg: '#f1f5f9', color: '#334155', border: '#cbd5e1' },
  'In Progress': { bg: '#eef2ff', color: '#4338ca', border: '#c7d2fe' },
  Completed: { bg: '#ecfdf5', color: '#047857', border: '#a7f3d0' },
};

const Pill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid ${({ $status }) => (badgeStyles[$status] || badgeStyles.Todo).border};
  background: ${({ $status }) => (badgeStyles[$status] || badgeStyles.Todo).bg};
  color: ${({ $status }) => (badgeStyles[$status] || badgeStyles.Todo).color};

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`;

export default function StatusBadge({ status = 'Todo' }) {
  return <Pill $status={status}>{status}</Pill>;
}