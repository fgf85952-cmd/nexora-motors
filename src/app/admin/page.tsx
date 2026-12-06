import type { Metadata } from "next";
import { AdminPanelClient } from "@/components/AdminPanelClient";

export const metadata: Metadata = {
  title: "Admin Panel | NEXORA MOTORS JAPAN",
  description:
    "Operations dashboard for managing Japanese auction inventory, client bidding orders, and live Ro-Ro vessel milestones."
};

export default function AdminPage() {
  return <AdminPanelClient />;
}
