"use client"
import * as React from "react"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { Button } from "@/components/ui/button"
import { 
  Home, 
  Users, 
  Settings, 
  BarChart3, 
  PanelLeftClose,
  PanelLeft,
  Mail,
  Calendar
} from "lucide-react"
import { cn } from "@/lib/utils"
export default function ResizableSidebar() {
  const [isCollapsed, setIsCollapsed] = React.useState(false)
  const menuItems = [
    { icon: Home, label: "Dashboard", active: true },
    { icon: Users, label: "Users" },
    { icon: Mail, label: "Messages", badge: "3" },
    { icon: BarChart3, label: "Analytics" },
    { icon: Calendar, label: "Calendar" },
    { icon: Settings, label: "Settings" },
  ]
  return (
    <div 
      className="flex justify-center self-start pt-6 w-full" 
      style={{ 
        all: 'revert',
        display: 'flex',
        justifyContent: 'center',
        alignSelf: 'flex-start',
        paddingTop: '1.5rem',
        width: '100%',
        fontSize: '14px',
        lineHeight: '1.5',
        letterSpacing: 'normal'
      }}
    >
      <ResizablePanelGroup
        direction="horizontal"
        className="h-[400px] max-w-5xl rounded-lg border"
      >
        <ResizablePanel 
          defaultSize={20} 
          minSize={15} 
          maxSize={30}
          collapsible={true}
          collapsedSize={4}
          onCollapse={() => setIsCollapsed(true)}
          onExpand={() => setIsCollapsed(false)}
        >
          <div className="h-full bg-muted/30">
            <div className="flex items-center justify-between border-b px-3 py-2">
              {!isCollapsed && (
                <h3 className="text-sm font-semibold">Navigation</h3>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => setIsCollapsed(!isCollapsed)}
              >
                {isCollapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
              </Button>
            </div>
            <nav className="p-2">
              {menuItems.map((item, i) => {
                const Icon = item.icon
                return (
                  <button
                    key={i}
                    className={cn(
                      "w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent/50 transition-colors",
                      item.active && "bg-accent",
                      isCollapsed && "justify-center"
                    )}
                  >
                    <Icon className="h-4 w-4 flex-shrink-0" />
                    {!isCollapsed && (
                      <>
                        <span className="flex-1 text-left">{item.label}</span>
                        {item.badge && (
                          <span className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </button>
                )
              })}
            </nav>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={80}>
          <div className="h-full p-6">
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border p-4">
                <h3 className="font-semibold mb-2">Total Users</h3>
                <p className="text-3xl font-bold">1,234</p>
                <p className="text-sm text-muted-foreground">+12% from last month</p>
              </div>
              <div className="rounded-lg border p-4">
                <h3 className="font-semibold mb-2">Revenue</h3>
                <p className="text-3xl font-bold">$45,678</p>
                <p className="text-sm text-muted-foreground">+8% from last month</p>
              </div>
              <div className="rounded-lg border p-4">
                <h3 className="font-semibold mb-2">Active Sessions</h3>
                <p className="text-3xl font-bold">573</p>
                <p className="text-sm text-muted-foreground">Currently online</p>
              </div>
              <div className="rounded-lg border p-4">
                <h3 className="font-semibold mb-2">Conversion Rate</h3>
                <p className="text-3xl font-bold">3.4%</p>
                <p className="text-sm text-muted-foreground">+0.5% from last week</p>
              </div>
            </div>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}