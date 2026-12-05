import type { ReactNode } from "react";

export default function Header({ children }: { children: ReactNode }) {
  return <header className="flex gap-5 justify-between bg-gray-800 text-white p-4">{children}</header>;
}
