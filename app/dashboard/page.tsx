import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { modules } from "@/data/modules";

export default function DashboardPage() {
  return <DashboardClient modules={modules} />;
}
