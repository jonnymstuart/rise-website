import type { Metadata } from "next";
import { LabPanels } from "@/components/lab/LabPanels";

export const metadata: Metadata = {
  title: "Rise — Lab",
  description: "Shader studies: WebGL background experiments in the Rise palette.",
  robots: { index: false },
};

export default function LabPage() {
  return <LabPanels />;
}
