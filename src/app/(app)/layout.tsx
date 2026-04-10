import Sidebar from "@/components/Sidebar";
import TopNav from "@/components/TopNav";
import { SidebarProvider } from "@/components/SidebarContext";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-surface">
        <Sidebar />
        <TopNav />
        <main className="lg:pl-64 pt-16">{children}</main>
      </div>
    </SidebarProvider>
  );
}
