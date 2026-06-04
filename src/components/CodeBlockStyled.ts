import styled from 'styled-components'
import type { CSSProperties } from 'react'

export type TokenKind =
  | 'plain'
  | 'keyword'
  | 'string'
  | 'number'
  | 'comment'
  | 'function'
  | 'type'

const tokenColors: Record<TokenKind, CSSProperties['color']> = {
  plain: '#d4d4d4',
  keyword: '#c586c0',
  string: '#ce9178',
  number: '#b5cea8',
  comment: '#6a9955',
  function: '#dcdcaa',
  type: '#4ec9b0',
}

export const Editor = styled.figure`
  max-width: 100%;
  margin: 0;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #1f2a3a;
  background: #1e1e1e;
  box-shadow: 0 14px 28px rgba(15, 23, 42, 0.14);
`

export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding: 0 12px;
  border-bottom: 1px solid #2d2d2d;
  background: #252526;
`

export const Dot = styled.span<{ $color: string }>`
  width: 11px;
  height: 11px;
  border-radius: 999px;
  background: ${({ $color }) => $color};
`

export const FileName = styled.span`
  margin-left: 8px;
  color: #c8c8c8;
  font-size: 12px;
`

export const CodeViewport = styled.div`
  max-width: 100%;
  overflow-x: auto;
  background:
    linear-gradient(90deg, rgba(30, 30, 30, 1), rgba(30, 30, 30, 0)) left / 18px
      100% no-repeat,
    #1e1e1e;
`

export const CodeTable = styled.table`
  width: 100%;
  min-width: max-content;
  border-collapse: collapse;
  padding: 10px 0;
  color: #d4d4d4;
  font-family:
    'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
  font-size: 14px;
  line-height: 1.65;
`

export const LineNumber = styled.td`
  width: 1%;
  padding: 0 14px 0 12px;
  user-select: none;
  color: #858585;
  text-align: right;
  vertical-align: top;
`

export const CodeCell = styled.td`
  padding: 0 18px 0 0;
  white-space: pre;
  vertical-align: top;
`

export const Token = styled.span<{ $kind: TokenKind }>`
  color: ${({ $kind }) => tokenColors[$kind]};
`
