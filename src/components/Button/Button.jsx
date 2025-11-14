import { MyButton } from "./styled";

export default function Button({ children, ...props }) {
  return <MyButton {...props}>{children}</MyButton>;
}
