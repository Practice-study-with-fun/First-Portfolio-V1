"use client"
import * as React from "react"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { Button } from "@/components/ui/button"
import { 
  CreditCard,
  Newspaper,
  User,
  Settings,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface ProfileSidebarProps {
  children: React.ReactNode;
}

export function ProfileSidebar({ children }: ProfileSidebarProps) {
  const [isCollapsed, setIsCollapsed] = React.useState(false)
  const pathname = usePathname()
  
  const menuItems = [
    { icon: CreditCard, label: "Cards", url: "/profile/cards" },
    { icon: Newspaper, label: "Announcements", url: "/profile/announcements" },
    { icon: User, label: "Profile", url: "/profile/user-details" },
    { icon: Settings, label: "Settings", url: "#" },
  ]

  return (
    <div className="flex justify-center self-start pt-6 w-full bg-background min-h-screen">
      <ResizablePanelGroup
        direction="horizontal"
        className="h-[calc(100vh-100px)] max-w-full rounded-lg border border-secondary"
      >
        <ResizablePanel 
          defaultSize={20} 
          minSize={15} 
          maxSize={30}
          collapsible={true}
          collapsedSize={4}
          onCollapse={() => setIsCollapsed(true)}
          onExpand={() => setIsCollapsed(false)}
          className="bg-sidebar"
        >
          <div className="h-full bg-muted/30 rounded-l-lg">
            <div className="flex items-center justify-between border-b border-secondary px-3 py-2">
              {!isCollapsed && (
                <h3 className="text-sm font-semibold text-foreground">Profile Menu</h3>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-foreground"
                onClick={() => setIsCollapsed(!isCollapsed)}
              >
                {isCollapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
              </Button>
            </div>
            <nav className="p-2">
              {menuItems.map((item, i) => {
                const Icon = item.icon
                const isActive = pathname === item.url
                return (
                  <Link
                    key={i}
                    href={item.url}
                    className={cn(
                      "w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent/50 transition-colors text-foreground",
                      isActive && "bg-accent",
                      isCollapsed && "justify-center"
                    )}
                  >
                    <Icon className="h-4 w-4 flex-shrink-0" />
                    {!isCollapsed && (
                      <span className="flex-1 text-left">{item.label}</span>
                    )}
                  </Link>
                )
              })}
            </nav>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={80}>
          <div className="h-full overflow-auto bg-background">
            {children}
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}