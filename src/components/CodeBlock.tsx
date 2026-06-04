import * as Styled from './CodeBlockStyled'
import type { TokenKind } from './CodeBlockStyled'

type CodeBlockProps = {
  code: string
}

type Token = {
  kind: TokenKind
  text: string
}

const tokenPattern =
  /(\/\/.*|`(?:\\.|[^`])*`|'(?:\\.|[^'])*'|"(?:\\.|[^"])*"|\b(?:const|let|var|function|return|if|else|for|of|in|while|class|new|try|catch|throw|async|await|import|export|from|type|interface|extends|true|false|null|undefined)\b|\b[A-Z][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][A-Za-z0-9_$]*(?=\s*\())/g

function getTokenKind(text: string): Token['kind'] {
  if (text.startsWith('//')) return 'comment'
  if (text.startsWith("'") || text.startsWith('"') || text.startsWith('`')) {
    return 'string'
  }
  if (/^\d/.test(text)) return 'number'
  if (/^[A-Z]/.test(text)) return 'type'
  if (/^[A-Za-z_$]/.test(text) && !isKeyword(text)) {
    return 'function'
  }
  return 'keyword'
}

function isKeyword(text: string) {
  return [
    'const',
    'let',
    'var',
    'function',
    'return',
    'if',
    'else',
    'for',
    'of',
    'in',
    'while',
    'class',
    'new',
    'try',
    'catch',
    'throw',
    'async',
    'await',
    'import',
    'export',
    'from',
    'type',
    'interface',
    'extends',
    'true',
    'false',
    'null',
    'undefined',
  ].includes(text)
}

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = []
  let cursor = 0

  for (const match of line.matchAll(tokenPattern)) {
    const index = match.index ?? 0

    if (index > cursor) {
      tokens.push({ kind: 'plain', text: line.slice(cursor, index) })
    }

    tokens.push({ kind: getTokenKind(match[0]), text: match[0] })
    cursor = index + match[0].length
  }

  if (cursor < line.length) {
    tokens.push({ kind: 'plain', text: line.slice(cursor) })
  }

  return tokens.length > 0 ? tokens : [{ kind: 'plain', text: '' }]
}

export function CodeBlock({ code }: CodeBlockProps) {
  const lines = code.split('\n')

  return (
    <Styled.Editor>
      <Styled.Header>
        <Styled.Dot $color="#ff5f56" />
        <Styled.Dot $color="#ffbd2e" />
        <Styled.Dot $color="#27c93f" />
        <Styled.FileName>example.tsx</Styled.FileName>
      </Styled.Header>
      <Styled.CodeViewport>
        <Styled.CodeTable aria-label="Code example">
          <tbody>
            {lines.map((line, index) => (
              <tr key={`${line}-${index}`}>
                <Styled.LineNumber>{index + 1}</Styled.LineNumber>
                <Styled.CodeCell>
                  <code>
                    {tokenizeLine(line).map((token, tokenIndex) => (
                      <Styled.Token
                        key={`${token.text}-${tokenIndex}`}
                        $kind={token.kind}
                      >
                        {token.text}
                      </Styled.Token>
                    ))}
                  </code>
                </Styled.CodeCell>
              </tr>
            ))}
          </tbody>
        </Styled.CodeTable>
      </Styled.CodeViewport>
    </Styled.Editor>
  )
}
