import type { Metadata } from "next";
import { ProfilePageClient } from "@/components/ProfilePageClient";

export const metadata: Metadata = {
  title: "Member Profile",
  description:
    "Manage your verified Supabase buyer profile, saved JDM garage, active stock orders, and Yokohama Ro-Ro shipment status.",
  robots: { index: false, follow: false }
};

export default function ProfilePage() {
  return <ProfilePageClient />;
}
