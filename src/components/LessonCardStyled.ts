import styled from 'styled-components'

export const Article = styled.article`
  display: grid;
  gap: 18px;
  padding: 22px;
  border: 1px solid #dbe3ec;
  border-radius: 8px;
  background: #ffffff;

  @media (max-width: 820px) {
    padding: 16px;
  }
`

export const Title = styled.h2`
  margin: 0;
  color: #102033;
  font-size: 26px;
  line-height: 1.2;
`

export const Explanation = styled.p`
  margin: 0;
  color: #405166;
  font-size: 16px;
  line-height: 1.7;
`

export const Label = styled.strong`
  margin: 2px 0 -8px;
  color: #64748b;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
`
