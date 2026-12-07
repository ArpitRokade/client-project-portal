import styled from 'styled-components';

const Banner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  margin-bottom: 18px;
  border-radius: 10px;
  border: 1px solid ${props => props.$dark ? '#7f1d1d' : '#fecaca'};
  background: ${props => props.$dark ? '#450a0a' : '#fef2f2'};
  color: ${props => props.$dark ? '#fecaca' : '#991b1b'};
  font-size: 14px;
  font-weight: 500;
`;

const CloseBtn = styled.button`
  background: transparent;
  border: none;
  color: ${props => props.$dark ? '#fecaca' : '#991b1b'};
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 6px;

  &:hover {
    background: ${props => props.$dark ? '#7f1d1d' : '#fee2e2'};
  }
`;

export default function ErrorBanner({ message, onClose, $dark }) {
  if (!message) return null;

  return (
    <Banner role="alert" $dark={$dark}>
      <span>{message}</span>
      {onClose && (
        <CloseBtn type="button" onClick={onClose} aria-label="Dismiss error" $dark={$dark}>
          ×
        </CloseBtn>
      )}
    </Banner>
  );
}