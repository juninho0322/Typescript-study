import styled from 'styled-components'

export const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

export const Button = styled.button<{ $isActive: boolean }>`
  padding: 10px 14px;
  border: 1px solid ${({ $isActive }) => ($isActive ? '#0f172a' : '#cbd5e1')};
  border-radius: 8px;
  background: ${({ $isActive }) => ($isActive ? '#0f172a' : '#ffffff')};
  color: ${({ $isActive }) => ($isActive ? '#ffffff' : '#334155')};
  cursor: pointer;
  font: inherit;
  font-size: 14px;

  @media (max-width: 460px) {
    width: 100%;
  }
`
