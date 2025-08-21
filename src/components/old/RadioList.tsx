type Props = {
  children: React.ReactNode;
};

export default function RadioList({ children }: Props) {
  return <div className="flex flex-col items-start gap-2">{children}</div>;
}
