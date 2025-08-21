type Props = {
  name: string;
  id: string;
  value: string;
  label: string;
};

export default function Radio({ name, id, value, label }: Props) {
  return (
    <div className="flex flex-wrap items-stretch relative">
      <input type="radio" name={name} id={id} value={value} className="peer cursor-pointer h-11 opacity-0 w-11" />
      <label
        htmlFor={id}
        className="cursor-pointer flex items-center ps-2 touch-manipulation before:absolute before:border-2 before:border-neutral-900 before:start-0.5 before:top-0.5 before:h-10 before:rounded-full before:w-10 after:absolute after:bg-neutral-900 after:rounded-full after:start-3 after:top-3 after:h-5 after:opacity-0 peer-checked:after:opacity-100 after:w-5"
      >
        {label}
      </label>
    </div>
  );
}
