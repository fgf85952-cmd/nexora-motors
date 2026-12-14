import type { Metadata } from "next";
import { AdminPanelClient } from "@/components/AdminPanelClient";

export const metadata: Metadata = {
  title: "Admin Panel",
  description:
    "Operations dashboard for managing ready-stock export inventory, client purchase orders, and live Ro-Ro vessel milestones.",
  robots: { index: false, follow: false }
};

export default function AdminPage() {
  return <AdminPanelClient />;
}
