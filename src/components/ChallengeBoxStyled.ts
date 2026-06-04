import styled, { css } from 'styled-components'

type ResultKind = 'idle' | 'passed' | 'failed' | 'error'

export const Box = styled.div`
  display: grid;
  gap: 12px;
  border: 1px solid #facc15;
  border-radius: 8px;
  padding: 14px;
  background: #fefce8;
`

export const Title = styled.strong`
  display: block;
  margin-bottom: 8px;
  color: #854d0e;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
`

export const Text = styled.p`
  margin: 0;
  color: #713f12;
`

export const Progress = styled.p`
  margin: 0;
  color: #713f12;
  font-size: 13px;
  font-weight: 700;
`

export const EditorLabel = styled.label`
  color: #713f12;
  font-size: 13px;
  font-weight: 700;
`

export const Textarea = styled.textarea`
  width: 100%;
  max-width: 100%;
  min-height: 170px;
  resize: vertical;
  border: 1px solid #eab308;
  border-radius: 8px;
  padding: 12px;
  background: #fffef3;
  color: #1f2937;
  font-family:
    ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 14px;
  line-height: 1.55;
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

export const Button = styled.button<{ $variant?: 'primary' | 'secondary' }>`
  min-height: 40px;
  padding: 8px 14px;
  border: 1px solid #ca8a04;
  border-radius: 8px;
  background: ${({ $variant = 'primary' }) =>
    $variant === 'primary' ? '#ca8a04' : '#ffffff'};
  color: ${({ $variant = 'primary' }) =>
    $variant === 'primary' ? '#ffffff' : '#854d0e'};
  cursor: pointer;
  font-weight: 700;

  @media (max-width: 460px) {
    width: 100%;
  }
`

export const Result = styled.pre<{ $kind: ResultKind }>`
  min-height: 68px;
  margin: 0;
  padding: 12px;
  border: 1px solid #fde68a;
  border-radius: 8px;
  background: #ffffff;
  color: #0f172a;
  white-space: pre-wrap;
  overflow-x: auto;
  font-family:
    ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 14px;
  line-height: 1.55;

  ${({ $kind }) =>
    $kind === 'error' &&
    css`
      border-color: #fca5a5;
      background: #fff1f2;
      color: #991b1b;
    `}

  ${({ $kind }) =>
    $kind === 'passed' &&
    css`
      border-color: #86efac;
      background: #f0fdf4;
      color: #166534;
    `}

  ${({ $kind }) =>
    $kind === 'failed' &&
    css`
      border-color: #fdba74;
      background: #fff7ed;
      color: #9a3412;
    `}
`

export const TestList = styled.ul`
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
`

export const TestItem = styled.li`
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 10px;
  border-radius: 8px;
  background: #ffffff;
  color: #713f12;
  font-size: 14px;
  line-height: 1.45;
`
