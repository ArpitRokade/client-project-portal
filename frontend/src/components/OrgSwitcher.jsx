// src/components/OrgSwitcher.jsx
import styled from 'styled-components';

const SwitcherWrap = styled.form`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

const OrgInput = styled.input`
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #fff;
  color: #0f172a;
  font-size: 13px;
  min-width: 230px;

  &:focus {
    outline: 2px solid #4f46e5;
    outline-offset: 1px;
  }
`;

const ApplyBtn = styled.button`
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid #0f172a;
  background: #0f172a;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #1e293b;
  }
`;

export default function OrgSwitcher({ orgInput, setOrgInput, onApply }) {
  function handleSubmit(e) {
    e.preventDefault();
    onApply(orgInput.trim());
  }

  return (
    <SwitcherWrap onSubmit={handleSubmit}>
      <OrgInput
        value={orgInput}
        onChange={(e) => setOrgInput(e.target.value)}
        placeholder="Enter organizationId..."
        aria-label="Organization ID"
      />
      <ApplyBtn type="submit">Switch Org</ApplyBtn>
    </SwitcherWrap>
  );
}