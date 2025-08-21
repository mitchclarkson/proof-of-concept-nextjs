type Props = {
  children: React.ReactNode;
};

export default function Legend({ children }: Props) {
  return <legend className="font-bold mb-4 text-3xl">{children}</legend>;
}
