import * as Styled from './ExampleOutputStyled'

type ExampleOutputProps = {
  output: string
}

export function ExampleOutput({ output }: ExampleOutputProps) {
  return (
    <Styled.Box>
      <Styled.Label>Output</Styled.Label>
      <Styled.Output>{output}</Styled.Output>
    </Styled.Box>
  )
}
