type Props = {
  type: "button" | "submit";
  children: React.ReactNode;
};

export default function ButtonPrimary({ type, children }: Props) {
  return (
    <button type={type} className="bg-neutral-900 inline-block rounded-sm ps-6 pe-6 py-3 text-neutral-50">
      {children}
    </button>
  );
}
