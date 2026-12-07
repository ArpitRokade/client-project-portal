import styled from 'styled-components';

const Box = styled.div`
  border: 1px dashed #cbd5e1;
  background: #f8fafc;
  border-radius: 12px;
  padding: 28px 20px;
  text-align: center;
  color: #475569;
`;

const Title = styled.div`
  font-weight: 600;
  font-size: 15px;
  color: #1e293b;
  margin-bottom: 4px;
`;

const Subtitle = styled.div`
  font-size: 13px;
  color: #64748b;
`;

export default function EmptyState({ title, subtitle }) {
  return (
    <Box>
      <Title>{title}</Title>
      {subtitle && <Subtitle>{subtitle}</Subtitle>}
    </Box>
  );
}