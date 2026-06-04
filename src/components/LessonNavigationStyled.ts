import styled from 'styled-components'

export const Nav = styled.nav`
  display: grid;
  gap: 10px;
`

export const Group = styled.details`
  border: 1px solid #dbe3ec;
  border-radius: 8px;
  background: #ffffff;
`

export const GroupSummary = styled.summary`
  display: grid;
  gap: 4px;
  padding: 10px 12px;
  color: #102033;
  cursor: pointer;
  font-size: 14px;
  font-weight: 800;

  small {
    color: #64748b;
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
  }
`

export const List = styled.ol`
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0 10px 10px;
  list-style: none;
`

export const Button = styled.button<{ $isActive: boolean }>`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid ${({ $isActive }) => ($isActive ? '#2563eb' : '#dbe3ec')};
  border-radius: 8px;
  background: ${({ $isActive }) => ($isActive ? '#eff6ff' : '#ffffff')};
  color: ${({ $isActive }) => ($isActive ? '#1d4ed8' : '#334155')};
  cursor: pointer;
  font: inherit;
  font-size: 14px;
  font-weight: ${({ $isActive }) => ($isActive ? 700 : 400)};
  text-align: left;
`
