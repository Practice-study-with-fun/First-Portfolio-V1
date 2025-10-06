'use client'

import React, { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  LayoutDashboard,
  FolderOpen,
  MessageSquare,
  Users,
  Star,
  Settings,
  ChevronLeft,
  ChevronRight,
  Bell,
  BarChart3,
  FileText,
  Shield,
  LogOut,
  Home
} from 'lucide-react'

interface NavigationItem {
  id: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  href: string
  badge?: string | number
  description?: string
}

const navigationItems: NavigationItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    icon: LayoutDashboard,
    href: '/admin/dashboard',
    description: 'Dashboard overview and statistics'
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: FolderOpen,
    href: '/admin/dashboard/projects',
    badge: 5,
    description: 'Manage client projects and status'
  },
  {
    id: 'messages',
    label: 'Messages',
    icon: MessageSquare,
    href: '/admin/dashboard/messages',
    badge: 3,
    description: 'User messages and communication'
  },
  {
    id: 'users',
    label: 'Users',
    icon: Users,
    href: '/admin/dashboard/users',
    description: 'User management and administration'
  },
  {
    id: 'ratings',
    label: 'Ratings & Reviews',
    icon: Star,
    href: '/admin/dashboard/ratings',
    description: 'Project feedback and reviews'
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: BarChart3,
    href: '/admin/dashboard/analytics',
    description: 'Performance metrics and insights'
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: FileText,
    href: '/admin/dashboard/reports',
    description: 'Generate and view reports'
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    href: '/admin/dashboard/settings',
    description: 'System settings and configuration'
  }
]

export function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  const isActive = (href: string) => {
    if (href === '/admin/dashboard') {
      return pathname === href
    }
    return pathname?.startsWith(href)
  }

  const getTotalBadgeCount = () => {
    return navigationItems.reduce((total, item) => {
      if (item.badge && typeof item.badge === 'number') {
        return total + item.badge
      }
      return total
    }, 0)
  }

  return (
    <div className={`bg-gray-800 border-r border-gray-700 transition-all duration-300 ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-indigo-400 rounded-lg">
              <Shield className="h-5 w-5 text-gray-900" />
            </div>
            <div>
              <h2 className="font-semibold text-custom-white">Admin Panel</h2>
              <p className="text-xs text-gray-400">Portfolio Management</p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 text-gray-400 hover:text-white hover:bg-gray-700"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Quick Stats */}
      {!collapsed && (
        <div className="p-4 bg-gradient-to-r from-indigo-900/30 to-blue-900/30 border-b border-gray-700">
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="bg-gray-750 rounded-lg p-2 shadow-sm">
              <div className="text-lg font-bold text-indigo-400">8</div>
              <div className="text-xs text-gray-400">Total Notifications</div>
            </div>
            <div className="bg-gray-750 rounded-lg p-2 shadow-sm">
              <div className="text-lg font-bold text-green-400">24</div>
              <div className="text-xs text-gray-400">Active Projects</div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.href)
          
          return (
            <Button
              key={item.id}
              variant={active ? 'default' : 'ghost'}
              className={`w-full justify-start transition-all duration-200 ${
                collapsed ? 'px-2' : 'px-3'
              } ${
                active 
                  ? 'bg-indigo-400 text-gray-900 hover:bg-indigo-300' 
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
              onClick={() => router.push(item.href)}
              title={collapsed ? item.label : ''}
            >
              <Icon className={`h-5 w-5 ${collapsed ? '' : 'mr-3'} flex-shrink-0`} />
              {!collapsed && (
                <div className="flex items-center justify-between w-full">
                  <span className="font-medium">{item.label}</span>
                  {item.badge && (
                    <Badge 
                      variant={active ? 'secondary' : 'default'}
                      className="ml-2 text-xs"
                    >
                      {item.badge}
                    </Badge>
                  )}
                </div>
              )}
            </Button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700 space-y-2">
        <Button
          variant="ghost"
          className="w-full justify-start text-gray-400 hover:text-white hover:bg-gray-700"
          onClick={() => router.push('/')}
        >
          <Home className={`h-5 w-5 ${collapsed ? '' : 'mr-3'}`} />
          {!collapsed && <span>Back to Site</span>}
        </Button>
        
        <Button
          variant="ghost"
          className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-gray-700"
        >
          <LogOut className={`h-5 w-5 ${collapsed ? '' : 'mr-3'}`} />
          {!collapsed && <span>Sign Out</span>}
        </Button>

        {!collapsed && (
          <div className="mt-4 pt-4 border-t border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-indigo-400 rounded-full flex items-center justify-center">
                <span className="text-xs text-gray-900 font-medium">A</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-custom-white truncate">Admin User</p>
                <p className="text-xs text-gray-400 truncate">admin@example.com</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}