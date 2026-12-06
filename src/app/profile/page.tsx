import type { Metadata } from "next";
import { ProfilePageClient } from "@/components/ProfilePageClient";

export const metadata: Metadata = {
  title: "Member Profile | NEXORA MOTORS JAPAN",
  description:
    "Manage your verified Supabase buyer profile, saved JDM garage, active auction bids, and Yokohama Ro-Ro shipment status."
};

export default function ProfilePage() {
  return <ProfilePageClient />;
}
