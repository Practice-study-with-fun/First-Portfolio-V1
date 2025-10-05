import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AdminAppSidebar } from "@/components/admin-app-sidbar"
import { Sidebar } from "lucide-react"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AdminAppSidebar />
      <main>
        <SidebarTrigger className="absolute top-4 left-4 lg:hidden" />
        {children}
      </main>
    </SidebarProvider>
  )
}