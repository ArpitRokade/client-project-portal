// src/components/HeaderBar.jsx
import styled from 'styled-components';
import OrgSwitcher from './OrgSwitcher';

const Bar = styled.header`
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  padding: 16px 24px;
  margin-bottom: 24px;
`;

const Inner = styled.div`
  max-width: 1180px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`;

const BrandTitle = styled.h1`
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.02em;
`;

const BrandSub = styled.p`
  margin: 2px 0 0;
  font-size: 13px;
  color: #64748b;
`;

export default function HeaderBar({ orgInput, setOrgInput, onApplyOrg }) {
  return (
    <Bar>
      <Inner>
        <div>
          <BrandTitle>Client &amp; Project Portal</BrandTitle>
          <BrandSub>Multi-tenant project &amp; task workspace</BrandSub>
        </div>
        <OrgSwitcher orgInput={orgInput} setOrgInput={setOrgInput} onApply={onApplyOrg} />
      </Inner>
    </Bar>
  );
}