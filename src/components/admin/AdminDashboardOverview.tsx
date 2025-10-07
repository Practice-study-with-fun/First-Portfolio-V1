'use client'

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Users,
  FolderOpen,
  MessageSquare,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Eye,
  ArrowRight,
  Calendar,
  Activity
} from 'lucide-react'

interface DashboardStats {
  totalUsers: number
  totalProjects: number
  totalMessages: number
  pendingProjects: number
  activeProjects: number
  completedProjects: number
  unreadMessages: number
  revenue: number
}

interface User {
  id: string
  name: string | null
  email: string
  createdAt: Date
  role: string
  emailVerified: boolean
}

interface Project {
  id: string
  title: string
  status: string
  client: string
  payment_status: string
}

interface Message {
  id: string
  user_name: string
  subject: string
  status: string
  created_at: Date
}

interface AdminDashboardOverviewProps {
  stats: DashboardStats
  recentUsers: User[]
  recentProjects: Project[]
  recentMessages: Message[]
}

export function AdminDashboardOverview({ 
  stats, 
  recentUsers, 
  recentProjects, 
  recentMessages 
}: AdminDashboardOverviewProps) {

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'in_progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'delivered': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300'
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      case 'paid': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'unread': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      case 'read': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      case 'replied': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date))
  }

  return (
    <div className="min-h-screen bg-custom-dark p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-custom-white">Admin Dashboard</h1>
          <p className="text-gray-300 mt-1">
            Welcome back! Here&apos;s what&apos;s happening with your portfolio business.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" className="border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white btn-modern-hover group/calendar">
            <Calendar className="h-4 w-4 mr-2 transition-all duration-300 group-hover/calendar:scale-110" />
            Last 30 days
          </Button>
          <Button size="sm" className="bg-indigo-400 text-gray-900 hover:bg-indigo-300 btn-modern-hover group/reports">
            <Activity className="h-4 w-4 mr-2 transition-all duration-300 group-hover/reports:scale-110" />
            View Reports
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gray-800 border-gray-700 stats-card-hover cursor-pointer group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
              Total Revenue
            </CardTitle>
            <DollarSign className="h-4 w-4 text-green-400 group-hover:text-green-300 transition-all duration-300 group-hover:scale-110" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-custom-white group-hover:text-green-300 transition-colors duration-300">
              {formatCurrency(stats.revenue)}
            </div>
            <div className="flex items-center text-xs text-green-400 mt-1 group-hover:text-green-300 transition-colors duration-300">
              <TrendingUp className="h-3 w-3 mr-1 group-hover:animate-pulse" />
              +12.3% from last month
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700 stats-card-hover cursor-pointer group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
              Active Projects
            </CardTitle>
            <FolderOpen className="h-4 w-4 text-indigo-400 group-hover:text-indigo-300 transition-all duration-300 group-hover:scale-110" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-custom-white group-hover:text-indigo-300 transition-colors duration-300">
              {stats.activeProjects}
            </div>
            <div className="text-xs text-gray-400 mt-1 group-hover:text-indigo-300 transition-colors duration-300">
              {stats.pendingProjects} pending approval
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700 stats-card-hover cursor-pointer group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
              Total Users
            </CardTitle>
            <Users className="h-4 w-4 text-indigo-400 group-hover:text-indigo-300 transition-all duration-300 group-hover:scale-110" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-custom-white group-hover:text-indigo-300 transition-colors duration-300">
              {stats.totalUsers}
            </div>
            <div className="text-xs text-gray-400 mt-1 group-hover:text-indigo-300 transition-colors duration-300">
              +2 new this week
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700 stats-card-hover cursor-pointer group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
              Unread Messages
            </CardTitle>
            <MessageSquare className="h-4 w-4 text-red-400 group-hover:text-red-300 transition-all duration-300 group-hover:scale-110" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-custom-white group-hover:text-red-300 transition-colors duration-300">
              {stats.unreadMessages}
            </div>
            <div className="text-xs text-gray-400 mt-1 group-hover:text-red-300 transition-colors duration-300">
              {stats.totalMessages} total messages
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 bg-gray-800 border-gray-700 card-hover group">
          <CardHeader>
            <CardTitle className="text-lg text-custom-white group-hover:text-indigo-300 transition-colors duration-300">Project Status Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between hover-slide-right p-2 rounded-lg transition-all duration-300 hover:bg-gray-700/50">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-indigo-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-300">Active</span>
              </div>
              <span className="font-semibold text-custom-white">{stats.activeProjects}</span>
            </div>
            <div className="flex items-center justify-between hover-slide-right p-2 rounded-lg transition-all duration-300 hover:bg-gray-700/50">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-300">Pending</span>
              </div>
              <span className="font-semibold text-custom-white">{stats.pendingProjects}</span>
            </div>
            <div className="flex items-center justify-between hover-slide-right p-2 rounded-lg transition-all duration-300 hover:bg-gray-700/50">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-300">Completed</span>
              </div>
              <span className="font-semibold text-custom-white">{stats.completedProjects}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 bg-gray-800 border-gray-700 card-hover group">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg text-custom-white group-hover:text-indigo-300 transition-colors duration-300">Recent Projects</CardTitle>
            <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-gray-700 btn-modern-hover">
              View All
              <ArrowRight className="h-4 w-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentProjects.slice(0, 3).map((project, index) => (
                <div 
                  key={project.id} 
                  className="flex items-center justify-between p-3 border border-gray-600 rounded-lg bg-gray-750 hover-lift cursor-pointer group/item animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-1">
                    <div className="font-medium text-custom-white group-hover/item:text-indigo-300 transition-colors duration-300">{project.title}</div>
                    <div className="text-sm text-gray-400 group-hover/item:text-gray-300 transition-colors duration-300">Client: {project.client}</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={`${getStatusColor(project.status)} transition-all duration-300 group-hover/item:scale-105`}>
                      {project.status}
                    </Badge>
                    <Badge className={`${getStatusColor(project.payment_status)} transition-all duration-300 group-hover/item:scale-105`}>
                      {project.payment_status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-800 border-gray-700 card-hover group">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg text-custom-white group-hover:text-indigo-300 transition-colors duration-300">Recent Users</CardTitle>
            <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-gray-700 btn-modern-hover">
              Manage Users
              <ArrowRight className="h-4 w-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentUsers.slice(0, 5).map((user, index) => (
                <div 
                  key={user.id} 
                  className="flex items-center justify-between p-2 rounded-lg hover-lift cursor-pointer group/user animate-fade-in transition-all duration-300 hover:bg-gray-700/50"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-indigo-400 rounded-full flex items-center justify-center transition-all duration-300 group-hover/user:scale-110 group-hover/user:bg-indigo-300">
                      <span className="text-xs text-gray-900 font-medium">
                        {user.name?.charAt(0) || user.email.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-custom-white group-hover/user:text-indigo-300 transition-colors duration-300">
                        {user.name || 'Unknown'}
                      </div>
                      <div className="text-sm text-gray-400 group-hover/user:text-gray-300 transition-colors duration-300">
                        {user.email}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-xs transition-all duration-300 group-hover/user:scale-105">
                      {user.role}
                    </Badge>
                    {user.emailVerified ? (
                      <CheckCircle className="h-4 w-4 text-green-400 transition-all duration-300 group-hover/user:scale-110" />
                    ) : (
                      <Clock className="h-4 w-4 text-yellow-400 transition-all duration-300 group-hover/user:scale-110" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700 card-hover group">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg text-custom-white group-hover:text-indigo-300 transition-colors duration-300">Recent Messages</CardTitle>
            <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-gray-700 btn-modern-hover">
              View All
              <ArrowRight className="h-4 w-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentMessages.map((message, index) => (
                <div 
                  key={message.id} 
                  className="flex items-start justify-between p-3 border border-gray-600 rounded-lg bg-gray-750 hover-lift cursor-pointer group/message animate-fade-in transition-all duration-300 hover:bg-gray-700/80"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-1">
                    <div className="font-medium text-custom-white group-hover/message:text-indigo-300 transition-colors duration-300">{message.subject}</div>
                    <div className="text-sm text-gray-400 group-hover/message:text-gray-300 transition-colors duration-300">From: {message.user_name}</div>
                    <div className="text-xs text-gray-500 mt-1 group-hover/message:text-gray-400 transition-colors duration-300">{formatDate(message.created_at)}</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={`${getStatusColor(message.status)} transition-all duration-300 group-hover/message:scale-105`}>
                      {message.status}
                    </Badge>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-gray-600 btn-modern-hover transition-all duration-300 group-hover/message:scale-110">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
              {recentMessages.length === 0 && (
                <div className="text-center py-6 text-gray-400 animate-fade-in">
                  No recent messages
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="bg-gray-800 border-gray-700 card-hover group">
        <CardHeader>
          <CardTitle className="text-lg text-custom-white group-hover:text-indigo-300 transition-colors duration-300">Quick Actions</CardTitle>
          <CardDescription className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">
            Commonly used admin functions for efficient management
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2 border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white hover:border-indigo-400 btn-modern-hover group/btn animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <FolderOpen className="h-6 w-6 transition-all duration-300 group-hover/btn:scale-110 group-hover/btn:text-indigo-300" />
              <span className="text-sm transition-all duration-300 group-hover/btn:font-medium">New Project</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2 border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white hover:border-indigo-400 btn-modern-hover group/btn animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <Users className="h-6 w-6 transition-all duration-300 group-hover/btn:scale-110 group-hover/btn:text-indigo-300" />
              <span className="text-sm transition-all duration-300 group-hover/btn:font-medium">Manage Users</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2 border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white hover:border-indigo-400 btn-modern-hover group/btn animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <MessageSquare className="h-6 w-6 transition-all duration-300 group-hover/btn:scale-110 group-hover/btn:text-indigo-300" />
              <span className="text-sm transition-all duration-300 group-hover/btn:font-medium">Reply Messages</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2 border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white hover:border-indigo-400 btn-modern-hover group/btn animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <Activity className="h-6 w-6 transition-all duration-300 group-hover/btn:scale-110 group-hover/btn:text-indigo-300" />
              <span className="text-sm transition-all duration-300 group-hover/btn:font-medium">View Reports</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}