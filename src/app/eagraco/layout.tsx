import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EAGRACO | Engineering & Construction",
  description:
    "A digital experience concept for EAGRACO Company Limited — engineering, construction, project delivery and customer services.",
  robots: { index: false, follow: false },
};

export default function EagracoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
