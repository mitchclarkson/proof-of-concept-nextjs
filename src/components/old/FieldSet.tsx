type Props = {
  children: React.ReactNode;
};

export default function FieldSet({ children }: Props) {
  return <fieldset>{children}</fieldset>;
}
