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
  ShoppingBag,
  Package,
  Star,
  Bell,
  Menu,
  X
} from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface ProfileSidebarProps {
  children: React.ReactNode;
}

export function ProfileSidebar({ children }: ProfileSidebarProps) {
  const [isCollapsed, setIsCollapsed] = React.useState(false)
  const [isMobile, setIsMobile] = React.useState(false)
  const pathname = usePathname()
  
  // Check if device is mobile
  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])
  
  const menuItems = [
    { 
      icon: User, 
      label: "Profile", 
      url: "/profile/user-details", 
      description: "Manage your personal information",
      badge: null 
    },
    { 
      icon: ShoppingBag, 
      label: "Orders", 
      url: "/profile/user-details/orders", 
      description: "View your project orders",
      badge: "3" 
    },
    { 
      icon: Bell, 
      label: "Notifications", 
      url: "/profile/announcements", 
      description: "Important announcements",
      badge: "2" 
    },
    { 
      icon: Settings, 
      label: "Settings", 
      url: "/profile/settings", 
      description: "Account preferences",
      badge: null 
    },
  ]

  // Mobile Layout with bottom navigation (YouTube-style)
  if (isMobile) {
    return (
      <div className="relative flex w-full bg-custom-dark min-h-screen">
        {/* Main Content */}
        <div className="flex-1">
          <div className="h-full overflow-auto bg-custom-dark pt-16 pb-20">{/* account for navbar and bottom nav */}
            {children}
          </div>
        </div>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 h-16 bg-gray-800/95 border-t border-gray-700 z-50 shadow-2xl backdrop-blur-md animate-slide-up">
          <div className="grid grid-cols-4 h-full">
            {/* Subtle glow effect */}
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
            {menuItems.map((item, i) => {
              const Icon = item.icon
              const active = pathname === item.url
              return (
                <Link
                  key={i}
                  href={item.url}
                  className={cn(
                    "relative flex flex-col items-center justify-center gap-1 text-xs font-medium transition-all duration-200 hover:scale-105 active:scale-95 touch-manipulation animate-fade-in",
                    active ? "text-indigo-400" : "text-gray-300 hover:text-white"
                  )}
                  style={{ 
                    animationDelay: `${0.3 + (i * 0.1)}s`,
                    animationFillMode: 'both'
                  }}
                  // Add subtle haptic feedback simulation on touch devices
                  onTouchStart={() => {
                    if ('vibrate' in navigator) {
                      navigator.vibrate(10);
                    }
                  }}
                >
                  {/* Active indicator */}
                  {active && (
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-indigo-400 rounded-full animate-scale-in" />
                  )}
                  
                  <div className="relative">
                    <div className={cn(
                      "p-1.5 rounded-lg transition-all duration-200",
                      active ? "bg-indigo-400/20" : "hover:bg-gray-700/50"
                    )}>
                      <Icon className={cn(
                        "h-4 w-4 transition-all duration-200",
                        active ? "scale-110" : "opacity-90 hover:opacity-100"
                      )} />
                    </div>
                    {item.badge && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-indigo-400 text-gray-900 rounded-full flex items-center justify-center text-[10px] font-bold animate-pulse border border-gray-800">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  
                  <span className={cn(
                    "truncate max-w-16 transition-all duration-200",
                    active ? "font-semibold" : "font-medium"
                  )}>
                    {item.label}
                  </span>
                </Link>
              )
            })}
          </div>
        </nav>
      </div>
    )
  }

  // Desktop Layout
  return (
    <div className="flex justify-center self-start w-full bg-custom-dark min-h-screen">
      <ResizablePanelGroup
        direction="horizontal"
        className="h-screen max-w-full"
      >
        <ResizablePanel 
          defaultSize={20} 
          minSize={15} 
          maxSize={30}
          collapsible={true}
          collapsedSize={4}
          onCollapse={() => setIsCollapsed(true)}
          onExpand={() => setIsCollapsed(false)}
          className="bg-gray-800 border-r border-gray-700"
        >
          <div className="h-full">
            {/* Desktop Header */}
            <div className="flex items-center justify-between border-b border-gray-700 px-4 py-4">
              {!isCollapsed && (
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-indigo-400 rounded-lg flex items-center justify-center">
                    <User className="h-4 w-4 text-gray-900" />
                  </div>
                  <div className="animate-fade-in">
                    <h3 className="text-sm font-semibold text-custom-white">Profile</h3>
                    <p className="text-xs text-gray-400">Manage Account</p>
                  </div>
                </div>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-gray-400 hover:text-white hover:bg-gray-700 transition-all duration-200"
                onClick={() => setIsCollapsed(!isCollapsed)}
              >
                {isCollapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
              </Button>
            </div>

            {/* Desktop Navigation */}
            <nav className="p-4 space-y-2">
              {menuItems.map((item, i) => {
                const Icon = item.icon
                const isActive = pathname === item.url
                return (
                  <Link
                    key={i}
                    href={item.url}
                    className={cn(
                      "group relative w-full flex items-center rounded-lg px-3 py-3 text-sm font-medium transition-all duration-200 transform hover:scale-105 hover:shadow-lg",
                      isActive 
                        ? "bg-indigo-400 text-gray-900 shadow-lg" 
                        : "text-gray-300 hover:bg-gray-700 hover:text-white",
                      isCollapsed ? "justify-center px-2" : "gap-3",
                      "animate-slide-in"
                    )}
                    style={{ animationDelay: `${i * 100}ms` }}
                    title={isCollapsed ? item.label : ''}
                  >
                    <div className="relative">
                      <Icon className={cn(
                        "flex-shrink-0 transition-all duration-200",
                        isActive ? "h-5 w-5" : "h-4 w-4 group-hover:h-5 group-hover:w-5"
                      )} />
                      {item.badge && isCollapsed && (
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-indigo-400 text-gray-900 rounded-full flex items-center justify-center text-xs font-bold animate-pulse">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    {!isCollapsed && (
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="truncate animate-fade-in">{item.label}</span>
                          {item.badge && (
                            <span className={cn(
                              "ml-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none rounded-full animate-pulse",
                              isActive 
                                ? "bg-gray-900 text-indigo-400" 
                                : "bg-indigo-400 text-gray-900"
                            )}>
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className={cn(
                          "text-xs mt-1 truncate transition-colors duration-200 animate-fade-in",
                          isActive ? "text-gray-700" : "text-gray-500 group-hover:text-gray-400"
                        )}>
                          {item.description}
                        </p>
                      </div>
                    )}
                  </Link>
                )
              })}
            </nav>

            {/* Desktop User Info */}
            {!isCollapsed && (
              <div className="absolute bottom-0 left-0 right-0 border-t border-gray-700 p-4 animate-slide-up">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-indigo-400 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-gray-900" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-custom-white truncate">User Profile</p>
                    <p className="text-xs text-gray-400 truncate">Manage your account</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ResizablePanel>
        <ResizableHandle className="bg-gray-700 hover:bg-indigo-400 transition-colors duration-200" withHandle />
        <ResizablePanel defaultSize={80}>
          <div className="h-full overflow-auto bg-custom-dark">
            {children}
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}