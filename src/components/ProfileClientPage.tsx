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
import { ChangePasswordForm } from "@/components/change-password-form";
import { SignOutButton } from "@/components/sign-out-button";
import { UpdateUserForm } from "@/components/update-user-form";
import Link from "next/link";

interface ProfileClientPageProps {
  session: {
    user: {
      name?: string | null;
      email?: string;
      image?: string | null;
      role?: string;
    };
  };
}

export default function ProfileClientPage({ session }: ProfileClientPageProps) {
  const [isCollapsed, setIsCollapsed] = React.useState(false)
  
  const menuItems = [
    { icon: CreditCard, label: "Cards", url: "/profile/cards" },
    { icon: Newspaper, label: "Announcements", url: "/profile/announcements" },
    { icon: User, label: "Profile", url: "/profile/user-details", active: true },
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
                return (
                  <Link
                    key={i}
                    href={item.url}
                    className={cn(
                      "w-full flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent/50 transition-colors text-foreground",
                      item.active && "bg-accent",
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
            
            <div className="absolute bottom-0 w-full p-4 border-t border-secondary">
              <div className="flex items-center gap-2">
                <SignOutButton />
              </div>
            </div>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={80}>
          <div className="h-full p-6 overflow-auto bg-background">
            <div className="container mx-auto max-w-screen-xl grid gap-8 md:grid-cols-3 lg:grid-cols-4">
              {/* --- Left Column: Profile Info & Actions --- */}
              <div className="md:col-span-1 lg:col-span-1 flex flex-col gap-6">
                <div className="flex justify-between gap-25 items-start">
                  <Button 
                    variant="outline" 
                    onClick={() => window.history.back()}
                    className="rounded-full border-secondary"
                  >
                    ← Back
                  </Button>
                </div>
                
                <h1 className="text-3xl font-bold text-foreground">Profile</h1>

                {/* User Image or Initials */}
                {session.user.image ? (
                  <img
                    src={session.user.image}
                    alt="User Image"
                    className="size-36 border-4 border-secondary rounded-full object-cover shadow-lg"
                  />
                ) : (
                  <div className="size-36 bg-secondary text-foreground rounded-full flex items-center justify-center shadow-lg">
                    <span className="uppercase text-3xl font-bold">
                      {session.user.name?.slice(0, 2)}
                    </span>
                  </div>
                )}

                <div className="space-y-2">
                  <h2 className="text-xl font-semibold text-foreground">
                    {session.user.name}
                  </h2>
                  <p className="text-sm text-muted-foreground">{session.user.email}</p>
                </div>
                <div className="space-y-4 pt-4 border-t border-secondary">
                  {session.user.role === "ADMIN" && (
                    <Button asChild className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-md">
                      <Link href="/admin/dashboard">Admin Dashboard</Link>
                    </Button>
                  )}
                </div>
              </div>
              {/* --- Right Column: Forms & Data --- */}
              <div className="md:col-span-2 lg:col-span-3 grid gap-8">
                {/* Update User Form */}
                <div className="bg-card p-6 sm:p-8 rounded-lg shadow-md border-t-4 border-primary">
                  <h2 className="text-2xl font-bold mb-4 text-foreground">Update User Details</h2>
                  <UpdateUserForm
                    name={session.user.name || ""}
                    image={session.user.image ?? ""}
                  />
                </div>
                {/* Change Password Form */}
                <div className="bg-card p-6 sm:p-8 rounded-lg shadow-md border-t-4 border-destructive">
                  <h2 className="text-2xl font-bold mb-4 text-foreground">Change Password</h2>
                  <ChangePasswordForm />
                </div>
              </div>
            </div>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}