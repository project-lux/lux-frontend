import styled from 'styled-components'

interface ISupProps {
  className?: string
}

const Sup = styled.sup<ISupProps>`
  ${(props) => (props.className === 'contentHtml' ? 'top: 0.75em' : '')};
`

export default Sup
