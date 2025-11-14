import { TypeContainer } from "./styled";
import { TypeColors } from "./typeColors";

export default function Type({ children, type, ...props }) {
  const backgroundColor = TypeColors[type];
  return (
    <TypeContainer {...props} style={{ backgroundColor: backgroundColor }}>{children}</TypeContainer>
  );
}
