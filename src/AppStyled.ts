import styled from 'styled-components'

export const Page = styled.main`
  min-height: 100vh;
  overflow-x: hidden;
  background: #eef3f8;
  color: #102033;
`

export const Shell = styled.div`
  width: min(1180px, calc(100% - 32px));
  margin: 0 auto;
  padding: 32px 0;

  @media (max-width: 820px) {
    width: min(100% - 20px, 1180px);
    padding: 18px 0;
  }

  @media (max-width: 460px) {
    width: min(100% - 14px, 1180px);
  }
`

export const Header = styled.header`
  display: grid;
  gap: 12px;
  margin-bottom: 24px;
`

export const Kicker = styled.p`
  margin: 0;
  color: #2563eb;
  font-size: 14px;
  font-weight: 800;
  text-transform: uppercase;
`

export const Title = styled.h1`
  margin: 0;
  color: #0f172a;
  max-width: 920px;
  font-size: 36px;
  line-height: 1.15;

  @media (max-width: 820px) {
    font-size: 28px;
  }
`

export const Intro = styled.p`
  max-width: 760px;
  margin: 0;
  color: #475569;
  font-size: 17px;
  line-height: 1.7;

  @media (max-width: 820px) {
    font-size: 15px;
  }
`

export const Layout = styled.div`
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  gap: 20px;
  align-items: start;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`

export const Sidebar = styled.aside`
  display: grid;
  gap: 16px;
  position: sticky;
  top: 16px;

  @media (max-width: 820px) {
    position: static;
  }
`

export const Panel = styled.section`
  display: grid;
  gap: 12px;
  padding: 16px;
  border: 1px solid #dbe3ec;
  border-radius: 8px;
  background: #ffffff;
`

export const PanelTitle = styled.h2`
  margin: 0;
  color: #102033;
  font-size: 18px;
`

export const PanelText = styled.p`
  margin: 0;
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
`

export const Content = styled.section`
  display: grid;
  gap: 16px;
`

export const Note = styled.p`
  margin: 0;
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
`
