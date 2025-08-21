type Props = {
  rows: number;
  children?: React.ReactNode;
};

export default function TextArea({ rows, children }: Props) {
  return (
    <textarea rows={rows} className="border border-2 border-neutral-900 ps-3 pe-3 py-1.5 w-full">
      {children}
    </textarea>
  );
}
