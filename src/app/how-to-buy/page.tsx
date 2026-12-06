import type { Metadata } from "next";
import { HowToBuyClient } from "@/components/HowToBuyClient";

export const metadata: Metadata = {
  title: "How to Buy | NEXORA MOTORS JAPAN",
  description:
    "Step-by-step guide to buying and importing Japanese vehicles directly from Japan: vehicle selection, Proforma Invoice, T/T bank wire payment, Ro-Ro shipping, and customs clearance documents."
};

export default function HowToBuyPage() {
  return <HowToBuyClient />;
}
