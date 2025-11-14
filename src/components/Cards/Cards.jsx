import { CardContainer, CardLinkContainer, CardInformationContainer } from "./styled";

export function Card({children, ...props}) {
  return <CardContainer {...props}>{children}</CardContainer>;
}

export function CardLink({children, ...props}){
  return <CardLinkContainer {...props}>{children}</CardLinkContainer>
}

export function CardInformation({children, ...props}) {
  return <CardInformationContainer {...props}>{children}</CardInformationContainer>
}