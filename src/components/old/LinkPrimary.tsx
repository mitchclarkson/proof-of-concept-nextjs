import { Url } from "next/dist/shared/lib/router/router";
import Link from "next/link";

type Props = {
  href: Url;
  children: React.ReactNode;
};

export default function LinkPrimary({ href, children }: Props) {
  return (
    <Link href={href} className="bg-neutral-900 inline-block rounded-sm ps-6 pe-6 py-3 text-neutral-50">
      {children}
    </Link>
  );
}
