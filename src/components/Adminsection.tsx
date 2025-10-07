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
  Calendar,
  ShieldAlert,
  UserCheck,
  CreditCard,
  Info
} from "lucide-react"
import { cn } from "@/lib/utils"
import {
  DeleteUserButton,
  PlaceholderDeleteUserButton,
} from "@/components/delete-user-button"
import { UpdateUserRoleButton } from "@/components/update-user-role-buttob"
import { CardEXPUpdateButton } from "@/components/cardexp-update"
import { UpdateUserFCardButton } from "@/components/fcard-update"
import { CardCVCUpdateButton } from "@/components/cardcvc-update"
import { ReturnButton } from "@/components/return-button"

type UserRole = "USER" | "ADMIN" | "FIRSTC" | "SECONDC" | "THIRDC"

interface User {
  id: string;
  name: string | null;
  email: string;
  createdAt: Date;
  updatedAt: Date;
  role: string;
  fcard: string | null;
  cardexp: string | null;
  cardcvc: string | null;
}

interface AdminSectionProps {
  users: User[];
}

export function AdminSection({ users }: AdminSectionProps) {
  const [isCollapsed, setIsCollapsed] = React.useState(false)
  
  const menuItems = [
    { icon: Home, label: "Dashboard", active: true },
    { icon: Users, label: "User Management" },
    { icon: UserCheck, label: "User Verification" },
    { icon: CreditCard, label: "Payment Details" },
    { icon: Mail, label: "Messages", badge: "3" },
    { icon: BarChart3, label: "Analytics" },
    { icon: Calendar, label: "Activity Logs" },
    { icon: Settings, label: "System Settings" },
  ]

  return (
    <div className="flex justify-center self-start pt-6 w-full">
      <ResizablePanelGroup
        direction="horizontal"
        className="h-[calc(100vh-200px)] max-w-full rounded-lg border border-secondary bg-background"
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
                <h3 className="text-sm font-semibold text-foreground">Admin Panel</h3>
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
                return (
                  <button
                    key={i}
                    className={cn(
                      "w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent/50 transition-colors text-foreground",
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
            
            <div className="absolute bottom-0 w-full p-4 border-t border-secondary">
              <div className="flex items-center gap-2">
                <div className="bg-primary rounded-full p-2">
                  <ShieldAlert className="h-4 w-4 text-primary-foreground" />
                </div>
                {!isCollapsed && (
                  <div>
                    <p className="text-xs font-semibold text-foreground">Admin Access</p>
                    <p className="text-xs text-muted-foreground">Secure Session</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={80}>
          <div className="h-full p-6 overflow-auto">
            {/* Original dashboard content */}
            <div className="space-y-4">
              <ReturnButton href="/profile/user-details" label="Profile" />

              <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>

              <p className="p-2 rounded-md text-lg bg-green-600 text-white font-bold">
                ACCESS GRANTED
              </p>
            </div>

            <div className="w-full overflow-x-auto mt-6">
              <table className="table-auto min-w-full max-w-full max-h-full whitespace-nowrap rounded-lg overflow-hidden">
                <thead className="bg-secondary">
                  <tr className="border-b border-secondary text-sm text-left">
                    <th className="px-4 py-3 text-foreground">ID</th>
                    <th className="px-4 py-3 text-foreground">Name</th>
                    <th className="px-4 py-3 text-foreground">Email</th>
                    <th className="px-4 py-3 text-foreground">Created</th>
                    <th className="px-4 py-3 text-foreground">Updated</th>
                    <th className="px-5 py-3 text-center text-foreground">Role</th>
                    <th className="px-4 py-3 text-center text-foreground">Delete</th>
                    <th className="px-4 py-3 text-foreground">Card</th>   
                    <th className="px-4 py-3 text-foreground">CVC</th>     
                    <th className="px-4 py-3 text-foreground">EXP</th>           
                  </tr>
                </thead>

                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-secondary hover:bg-accent/50 transition-colors">
                      <td className="px-4 py-3 text-foreground">{user.id.slice(0, 8)}</td>
                      <td className="px-4 py-3 text-foreground">{user.name}</td>
                      <td className="px-4 py-3 text-foreground">{user.email}</td>
                      <td className="px-4 py-3 text-foreground">{user.createdAt.toLocaleString()}</td>
                      <td className="px-4 py-3 text-foreground">{user.updatedAt.toLocaleString()}</td>
                      <td className="px-5 py-3 text-center">
                        <UpdateUserRoleButton userId={user.id} currentRole={user.role as UserRole} />
                      </td>
                      <td className="px-4 py-3 text-center"><DeleteUserButton userId={user.id} /></td>
                      <td className="px-4 py-3"><UpdateUserFCardButton userId={user.id} currentFCard={user.fcard || ''} /></td>
                      <td className="px-4 py-3"><CardCVCUpdateButton userId={user.id} newFCVC={user.cardcvc || ''} /></td>
                      <td className="px-4 py-3"><CardEXPUpdateButton userId={user.id} newFEXP={user.cardexp || ''} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}