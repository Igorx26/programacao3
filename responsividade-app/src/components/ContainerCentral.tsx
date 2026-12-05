import type { ReactNode } from "react";

export default function ContainerCentral({ children }: { children: ReactNode }) {
  return <div className="flex flex-1 flex-col md:flex-row gap-5 p-4"> {children}</div>;
}
