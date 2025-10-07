'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { 
  Search,
  Users,
  UserPlus,
  Shield,
  ShieldCheck,
  ShieldAlert,
  CheckCircle,
  XCircle,
  Trash2,
  Ban,
  UserCheck,
  Eye,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react'
import { toast } from 'sonner'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { admin, useSession } from '@/lib/auth-client'

type UserRole = 'USER' | 'ADMIN' | 'FIRSTC' | 'SECONDC' | 'THIRDC'

interface User {
  id: string
  name: string | null
  email: string
  createdAt: Date
  updatedAt: Date
  role: UserRole
  emailVerified: Date | null
  image?: string | null
  banned?: boolean
  banReason?: string | null
  banExpires?: Date | null
}

export function AdminUsersManager() {
  const { data: session } = useSession()
  const [users, setUsers] = useState<User[]>([])
  const [filteredUsers, setFilteredUsers] = useState<User[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isAddUserDialogOpen, setIsAddUserDialogOpen] = useState(false)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)
  const [banReason, setBanReason] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'USER' as UserRole })

  // Fetch users from Better Auth
  const fetchUsers = async () => {
    try {
      setIsLoading(true)
      
      // Check if admin client is available
      if (!admin || typeof admin.listUsers !== 'function') {
        console.error('Admin client is not properly initialized')
        toast.error('Admin functionality is not available')
        setUsers([])
        return
      }
      
      const response = await admin.listUsers()
      console.log('Better Auth response:', response) // Debug log
      
      let usersArray: unknown[] = []
      
      // Handle different possible response structures
      if (response?.data) {
        if (Array.isArray(response.data)) {
          usersArray = response.data
        } else if (response.data.users && Array.isArray(response.data.users)) {
          usersArray = response.data.users
        } else {
          console.error('Unexpected response structure:', response.data)
          toast.error('Unexpected response structure from server')
          return
        }
      } else if (Array.isArray(response)) {
        usersArray = response
      } else {
        console.error('No user data found in response:', response)
        toast.error('No user data found')
        return
      }
      
      // Check if usersArray is empty
      if (usersArray.length === 0) {
        console.log('No users found in response')
        setUsers([])
        return
      }
      
      const formattedUsers: User[] = usersArray.map((user: { id: string; name: string | null; email: string; createdAt: string; updatedAt: string; role: string; emailVerified: Date | null; image?: string | null; banned?: boolean; banReason?: string | null; banExpires?: string | null }) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: new Date(user.createdAt),
        updatedAt: new Date(user.updatedAt),
        role: user.role as UserRole,
        emailVerified: user.emailVerified,
        image: user.image,
        banned: user.banned,
        banReason: user.banReason,
        banExpires: user.banExpires ? new Date(user.banExpires) : undefined
      }))
      
      console.log('Formatted users:', formattedUsers)
      setUsers(formattedUsers)
    } catch (error) {
      console.error('Failed to fetch users:', error)
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
      toast.error(`Failed to fetch users: ${errorMessage}`)
      
      // Set empty array as fallback
      setUsers([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (session?.user?.role === 'ADMIN') {
      fetchUsers()
    }
  }, [session])

  useEffect(() => {
    let filtered = users

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(user => 
        user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Role filter
    if (roleFilter !== 'all') {
      filtered = filtered.filter(user => user.role === roleFilter)
    }

    // Status filter
    if (statusFilter !== 'all') {
      if (statusFilter === 'verified') {
        filtered = filtered.filter(user => user.emailVerified !== null)
      } else if (statusFilter === 'unverified') {
        filtered = filtered.filter(user => user.emailVerified === null)
      } else if (statusFilter === 'banned') {
        filtered = filtered.filter(user => user.banned)
      } else if (statusFilter === 'active') {
        filtered = filtered.filter(user => !user.banned)
      }
    }

    // Sort by role priority, then by creation date
    filtered = filtered.sort((a, b) => {
      const roleOrder: Record<UserRole, number> = { 'ADMIN': 0, 'FIRSTC': 1, 'SECONDC': 2, 'THIRDC': 3, 'USER': 4 }
      const aRoleOrder = roleOrder[a.role] ?? 5 // Default value for unknown roles
      const bRoleOrder = roleOrder[b.role] ?? 5
      
      if (aRoleOrder !== bRoleOrder) {
        return aRoleOrder - bRoleOrder
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

    setFilteredUsers(filtered)
  }, [users, searchTerm, roleFilter, statusFilter])

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'ADMIN': return <ShieldAlert className="h-4 w-4 text-red-500" />
      case 'FIRSTC': return <ShieldCheck className="h-4 w-4 text-blue-500" />
      case 'SECONDC': return <Shield className="h-4 w-4 text-green-500" />
      case 'THIRDC': return <Shield className="h-4 w-4 text-yellow-500" />
      default: return <UserCheck className="h-4 w-4 text-gray-500" />
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      case 'FIRSTC': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      case 'SECONDC': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'THIRDC': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatDateTime = (date: Date) => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const updateUserRole = async (userId: string, newRole: UserRole) => {
    try {
      setIsLoading(true)
      await admin.setRole({ userId, role: newRole })
      await fetchUsers()
      toast.success('User role updated successfully')
    } catch (error) {
      console.error('Failed to update user role:', error)
      toast.error('Failed to update user role')
    } finally {
      setIsLoading(false)
    }
  }

  const banUser = async (userId: string, reason: string) => {
    try {
      setIsLoading(true)
      await admin.banUser({ 
        userId, 
        reason,
        expiresIn: 30 * 24 * 60 * 60 // 30 days in seconds
      })
      await fetchUsers()
      toast.success('User banned successfully')
      setBanReason('')
      setIsEditDialogOpen(false)
    } catch (error) {
      console.error('Failed to ban user:', error)
      toast.error('Failed to ban user')
    } finally {
      setIsLoading(false)
    }
  }

  const unbanUser = async (userId: string) => {
    try {
      setIsLoading(true)
      await admin.unbanUser({ userId })
      await fetchUsers()
      toast.success('User unbanned successfully')
    } catch (error) {
      console.error('Failed to unban user:', error)
      toast.error('Failed to unban user')
    } finally {
      setIsLoading(false)
    }
  }

  const createUser = async () => {
    if (!newUser.name.trim() || !newUser.email.trim()) {
      toast.error('Please fill in all required fields')
      return
    }

    try {
      setIsLoading(true)
      await admin.createUser({
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      })
      await fetchUsers()
      setNewUser({ name: '', email: '', role: 'USER' })
      setIsAddUserDialogOpen(false)
      toast.success('User created successfully')
    } catch (error) {
      console.error('Failed to create user:', error)
      toast.error('Failed to create user')
    } finally {
      setIsLoading(false)
    }
  }

  const deleteUser = async (userId: string) => {
    try {
      setIsLoading(true)
      await admin.deleteUser({ userId })
      await fetchUsers()
      setSelectedUser(null)
      toast.success('User deleted successfully')
    } catch (error) {
      console.error('Failed to delete user:', error)
      toast.error('Failed to delete user')
    } finally {
      setIsLoading(false)
    }
  }

  const getTotalUsers = () => filteredUsers.length
  const getVerifiedUsers = () => filteredUsers.filter(u => u.emailVerified !== null).length
  const getBannedUsers = () => filteredUsers.filter(u => u.banned).length
  const getAdmins = () => filteredUsers.filter(u => u.role === 'ADMIN').length

  // Check if user has admin permissions
  if (!session?.user || session.user.role !== 'ADMIN') {
    return (
      <div className="min-h-screen bg-custom-dark p-6 flex items-center justify-center">
        <div className="youtube-card p-8 max-w-md text-center">
          <ShieldAlert className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Access Denied</h2>
          <p className="text-gray-400">You don&apos;t have permission to access this page.</p>
        </div>
      </div>
    )
  }

  if (isLoading && users.length === 0) {
    return (
      <div className="min-h-screen bg-custom-dark p-6 flex items-center justify-center">
        <div className="youtube-card p-8 max-w-md text-center">
          <RefreshCw className="h-16 w-16 text-indigo-500 mx-auto mb-4 animate-spin" />
          <h2 className="text-xl font-bold text-white mb-2">Loading Users</h2>
          <p className="text-gray-400">Please wait while we fetch the user data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-custom-dark p-6 space-y-6">
      {/* Header */}
      <div className="youtube-card p-6 flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-white animate-fade-in">
            User Management
          </h1>
          <p className="text-gray-300 text-lg animate-slide-in">
            Manage user accounts, roles, and permissions with advanced controls
          </p>
          <div className="flex items-center space-x-4 mt-2">
            <Badge className="bg-blue-600 text-white hover:bg-blue-500 transition-colors duration-300">
              {getTotalUsers()} Total Users
            </Badge>
            <Badge className="bg-green-600 text-white hover:bg-green-500 transition-colors duration-300">
              {getVerifiedUsers()} Verified
            </Badge>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Button 
            variant="outline" 
            className="youtube-btn group"
            onClick={fetchUsers}
            disabled={isLoading}
            data-tooltip="Refresh Data"
          >
            <RefreshCw className="h-4 w-4 mr-2 transition-all duration-300 group-hover:rotate-180" />
            Refresh
          </Button>
          <Button 
            onClick={() => setIsAddUserDialogOpen(true)}
            className="youtube-btn bg-indigo-600 hover:bg-indigo-500 group"
          >
            <UserPlus className="h-4 w-4 mr-2 transition-all duration-300 group-hover:scale-110" />
            Add User
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="youtube-card cursor-pointer group p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm text-gray-400 group-hover:text-blue-300 transition-colors duration-300">Total Users</p>
              <p className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">{getTotalUsers()}</p>
              <div className="w-12 h-1 bg-blue-500 rounded-full transition-all duration-300 group-hover:w-16"></div>
            </div>
            <div className="relative">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center group-hover:bg-blue-500/30 transition-colors duration-300 group-hover:scale-110 transform">
                <Users className="h-6 w-6 text-blue-400 group-hover:text-blue-300 transition-colors duration-300" />
              </div>
            </div>
          </div>
        </div>

        <div className="youtube-card cursor-pointer group p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm text-gray-400 group-hover:text-green-300 transition-colors duration-300">Verified</p>
              <p className="text-3xl font-bold text-white group-hover:text-green-400 transition-colors duration-300">{getVerifiedUsers()}</p>
              <div className="w-12 h-1 bg-green-500 rounded-full transition-all duration-300 group-hover:w-16"></div>
            </div>
            <div className="relative">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center group-hover:bg-green-500/30 transition-colors duration-300 group-hover:scale-110 transform">
                <CheckCircle className="h-6 w-6 text-green-400 group-hover:text-green-300 transition-colors duration-300 group-hover:animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        <div className="youtube-card cursor-pointer group p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm text-gray-400 group-hover:text-purple-300 transition-colors duration-300">Admins</p>
              <p className="text-3xl font-bold text-white group-hover:text-purple-400 transition-colors duration-300">{getAdmins()}</p>
              <div className="w-12 h-1 bg-purple-500 rounded-full transition-all duration-300 group-hover:w-16"></div>
            </div>
            <div className="relative">
              <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center group-hover:bg-purple-500/30 transition-colors duration-300 group-hover:scale-110 transform">
                <ShieldAlert className="h-6 w-6 text-purple-400 group-hover:text-purple-300 transition-colors duration-300 group-hover:animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        <div className="youtube-card cursor-pointer group p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm text-gray-400 group-hover:text-red-300 transition-colors duration-300">Banned</p>
              <p className="text-3xl font-bold text-white group-hover:text-red-400 transition-colors duration-300">{getBannedUsers()}</p>
              <div className="w-12 h-1 bg-red-500 rounded-full transition-all duration-300 group-hover:w-16"></div>
            </div>
            <div className="relative">
              <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center group-hover:bg-red-500/30 transition-colors duration-300 group-hover:scale-110 transform">
                <Ban className="h-6 w-6 text-red-400 group-hover:text-red-300 transition-colors duration-300 group-hover:animate-bounce" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Filters */}
      <div className="youtube-card p-6 space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <Filter className="h-5 w-5 text-indigo-400" />
          <h2 className="text-xl font-semibold text-white">Search & Filters</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div className="lg:col-span-2">
            <div className="relative group">
              <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-indigo-400 transition-colors duration-300" />
              <Input
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-gray-800 border-gray-600 text-white placeholder-gray-400 youtube-sidebar-item transition-all duration-300 focus:border-indigo-400 focus:ring-indigo-400"
              />
            </div>
          </div>
          
          {/* Role Filter */}
          <div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="bg-gray-800 border-gray-600 text-white youtube-sidebar-item transition-all duration-300">
                <SelectValue placeholder="Filter by role" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-600">
                <SelectItem value="all" className="text-white hover:bg-gray-700">All Roles</SelectItem>
                <SelectItem value="ADMIN" className="text-white hover:bg-gray-700">Admin</SelectItem>
                <SelectItem value="FIRSTC" className="text-white hover:bg-gray-700">First Class</SelectItem>
                <SelectItem value="SECONDC" className="text-white hover:bg-gray-700">Second Class</SelectItem>
                <SelectItem value="THIRDC" className="text-white hover:bg-gray-700">Third Class</SelectItem>
                <SelectItem value="USER" className="text-white hover:bg-gray-700">User</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Status Filter */}
          <div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="bg-gray-800 border-gray-600 text-white youtube-sidebar-item transition-all duration-300">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-600">
                <SelectItem value="all" className="text-white hover:bg-gray-700">All Status</SelectItem>
                <SelectItem value="verified" className="text-white hover:bg-gray-700">Verified</SelectItem>
                <SelectItem value="unverified" className="text-white hover:bg-gray-700">Unverified</SelectItem>
                <SelectItem value="active" className="text-white hover:bg-gray-700">Active</SelectItem>
                <SelectItem value="banned" className="text-white hover:bg-gray-700">Banned</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filters */}
        {(searchTerm || roleFilter !== 'all' || statusFilter !== 'all') && (
          <div className="flex items-center space-x-2 pt-2 border-t border-gray-600">
            <span className="text-sm text-gray-400">Active filters:</span>
            {searchTerm && (
              <Badge className="bg-blue-600 text-white">
                Search: &quot;{searchTerm}&quot;
              </Badge>
            )}
            {roleFilter !== 'all' && (
              <Badge className="bg-purple-600 text-white">
                Role: {roleFilter}
              </Badge>
            )}
            {statusFilter !== 'all' && (
              <Badge className="bg-green-600 text-white">
                Status: {statusFilter}
              </Badge>
            )}
          </div>
        )}
      </div>

      {/* Users List */}
      <div className="youtube-card">
        <div className="p-6 border-b border-gray-600">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
                <Users className="h-6 w-6 text-indigo-400" />
                <span>Users ({filteredUsers.length})</span>
              </h2>
              <p className="text-gray-400 mt-1">
                Complete user management with role assignment and status control
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button className="youtube-btn" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {filteredUsers.map((user, index) => (
              <div 
                key={user.id} 
                className="youtube-sidebar-item p-6 group/user animate-fade-in bg-gray-800/50 border border-gray-700 rounded-lg"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                  {/* User Avatar and Basic Info */}
                  <div className="xl:col-span-4 flex items-center space-x-4">
                    <div className="relative">
                      <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center transition-all duration-300 group-hover/user:scale-110 group-hover/user:shadow-lg group-hover/user:shadow-indigo-500/30">
                        <span className="text-xl text-white font-bold">
                          {user.name?.charAt(0) || user.email.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-gray-800 ${
                        user.banned ? 'bg-red-500' : user.emailVerified ? 'bg-green-500' : 'bg-yellow-500'
                      } transition-all duration-300 group-hover/user:scale-110`}></div>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-bold text-lg text-white group-hover/user:text-indigo-300 transition-colors duration-300 truncate">
                          {user.name || 'Unknown User'}
                        </h3>
                        <div className="group-hover/user:scale-110 transition-transform duration-300">
                          {getRoleIcon(user.role)}
                        </div>
                      </div>
                      <p className="text-sm text-gray-400 group-hover/user:text-gray-300 transition-colors duration-300 mb-2 truncate">
                        {user.email}
                      </p>
                      
                      {/* Role Badge */}
                      <Badge className={`${getRoleColor(user.role)} transition-all duration-300 group-hover/user:scale-105 text-xs`}>
                        {user.role === 'FIRSTC' ? 'First Class' :
                         user.role === 'SECONDC' ? 'Second Class' :
                         user.role === 'THIRDC' ? 'Third Class' : user.role}
                      </Badge>
                    </div>
                  </div>

                  {/* User Stats and Status */}
                  <div className="xl:col-span-3 space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-2 bg-blue-500/10 rounded-lg youtube-sidebar-item">
                        <div className="text-sm text-blue-400 font-medium">Projects</div>
                        <div className="text-lg font-bold text-white">{user.projectsCount || 0}</div>
                      </div>
                      <div className="text-center p-2 bg-purple-500/10 rounded-lg youtube-sidebar-item">
                        <div className="text-sm text-purple-400 font-medium">Days</div>
                        <div className="text-lg font-bold text-white">
                          {Math.floor((Date.now() - user.createdAt.getTime()) / (1000 * 60 * 60 * 24))}
                        </div>
                      </div>
                    </div>
                    
                    {/* Status Badges */}
                    <div className="flex flex-wrap gap-2">
                      {user.emailVerified !== null ? (
                        <Badge className="bg-green-600 text-white transition-all duration-300 group-hover/user:scale-105">
                          ✓ Verified
                        </Badge>
                      ) : (
                        <Badge className="bg-yellow-600 text-white transition-all duration-300 group-hover/user:scale-105">
                          ⚠ Unverified
                        </Badge>
                      )}
                      
                      {user.banned && (
                        <Badge className="bg-red-600 text-white transition-all duration-300 group-hover/user:scale-105 animate-pulse">
                          🚫 Banned
                        </Badge>
                      )}
                    </div>
                    
                    {/* Last Activity */}
                    <div className="text-xs text-gray-400">
                      {user.lastLogin ? `Active ${formatDateTime(user.lastLogin)}` : 'Never logged in'}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="xl:col-span-3 space-y-3">
                    <Select onValueChange={(value) => updateUserRole(user.id, value as UserRole)}>
                      <SelectTrigger className="bg-gray-700 border-gray-600 text-white youtube-sidebar-item">
                        <SelectValue placeholder="Change Role" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-600">
                        <SelectItem value="ADMIN" className="text-white hover:bg-gray-700">Admin</SelectItem>
                        <SelectItem value="FIRSTC" className="text-white hover:bg-gray-700">First Class</SelectItem>
                        <SelectItem value="SECONDC" className="text-white hover:bg-gray-700">Second Class</SelectItem>
                        <SelectItem value="THIRDC" className="text-white hover:bg-gray-700">Third Class</SelectItem>
                        <SelectItem value="USER" className="text-white hover:bg-gray-700">User</SelectItem>
                      </SelectContent>
                    </Select>

                    <div className="grid grid-cols-2 gap-2">
                      <Button 
                        size="sm"
                        className="youtube-btn group/view bg-indigo-600 hover:bg-indigo-500"
                        onClick={() => {
                          setSelectedUser(user)
                          setIsViewDialogOpen(true)
                        }}
                        data-tooltip="View Details"
                      >
                        <Eye className="h-4 w-4 group-hover/view:scale-110 transition-transform duration-300" />
                      </Button>
                      
                      {user.banned ? (
                        <Button 
                          size="sm"
                          onClick={() => unbanUser(user.id)}
                          className="youtube-btn bg-green-600 hover:bg-green-500 group/unban"
                          data-tooltip="Unban User"
                        >
                          <UserCheck className="h-4 w-4 group-hover/unban:scale-110 transition-transform duration-300" />
                        </Button>
                      ) : (
                        <Button 
                          size="sm"
                          onClick={() => {
                            setSelectedUser(user)
                            setIsEditDialogOpen(true)
                          }}
                          className="youtube-btn bg-orange-600 hover:bg-orange-500 group/ban"
                          data-tooltip="Ban User"
                        >
                          <Ban className="h-4 w-4 group-hover/ban:scale-110 transition-transform duration-300" />
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* More Actions */}
                  <div className="xl:col-span-2 flex xl:flex-col flex-row gap-2">
                    <Button
                      size="sm"
                      onClick={() => {
                        setSelectedUser(user)
                        setIsViewDialogOpen(true)
                      }}
                      className="youtube-btn bg-blue-600 hover:bg-blue-500 group/view flex-1"
                      data-tooltip="View Details"
                    >
                      <Eye className="h-4 w-4 mr-2 group-hover/view:scale-110 transition-transform duration-300" />
                      View
                    </Button>
                    
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          size="sm"
                          onClick={() => setSelectedUser(user)}
                          className="youtube-btn bg-red-600 hover:bg-red-500 group/delete flex-1"
                          data-tooltip="Delete User"
                        >
                          <Trash2 className="h-4 w-4 mr-2 group-hover/delete:scale-110 transition-transform duration-300" />
                          Delete
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="bg-gray-800 border-gray-600">
                        <AlertDialogHeader>
                          <AlertDialogTitle className="text-white">Delete User</AlertDialogTitle>
                          <AlertDialogDescription className="text-gray-300">
                            Are you sure you want to delete {user.name} ({user.email})? This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel className="bg-gray-700 text-white hover:bg-gray-600">Cancel</AlertDialogCancel>
                          <AlertDialogAction 
                            onClick={() => deleteUser(user.id)}
                            className="bg-red-600 hover:bg-red-500 text-white"
                          >
                            Delete User
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
                
                {/* Ban Reason Display */}
                {user.banned && user.banReason && (
                  <div className="mt-4 p-3 bg-red-900/20 border border-red-700 rounded-lg">
                    <div className="text-sm text-red-400">
                      <strong>Ban Reason:</strong> {user.banReason}
                    </div>
                    {user.banExpires && (
                      <div className="text-xs text-red-500 mt-1">
                        Expires: {formatDate(user.banExpires)}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            {filteredUsers.length === 0 && (
              <div className="text-center py-16">
                <div className="youtube-card p-8 max-w-md mx-auto">
                  <Users className="h-16 w-16 text-gray-500 mx-auto mb-4 animate-bounce" />
                  <h3 className="text-xl font-semibold text-white mb-2">
                    No users found
                  </h3>
                  <p className="text-gray-400 mb-4">
                    Try adjusting your search or filter criteria.
                  </p>
                  <Button 
                    onClick={() => {
                      setSearchTerm('')
                      setRoleFilter('all')
                      setStatusFilter('all')
                    }}
                    className="youtube-btn"
                  >
                    Clear Filters
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add User Dialog */}
      <Dialog open={isAddUserDialogOpen} onOpenChange={setIsAddUserDialogOpen}>
        <DialogContent className="bg-gray-800 border-gray-600 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center space-x-2">
              <UserPlus className="h-5 w-5 text-indigo-400" />
              <span>Add New User</span>
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Create a new user account with specified role and details.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="user-name" className="text-white">Full Name</Label>
              <Input
                id="user-name"
                value={newUser.name}
                onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter full name..."
                className="bg-gray-700 border-gray-600 text-white youtube-sidebar-item mt-1"
              />
            </div>
            <div>
              <Label htmlFor="user-email" className="text-white">Email Address</Label>
              <Input
                id="user-email"
                type="email"
                value={newUser.email}
                onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Enter email address..."
                className="bg-gray-700 border-gray-600 text-white youtube-sidebar-item mt-1"
              />
            </div>
            <div>
              <Label className="text-white">User Role</Label>
            <Select value={newUser.role} onValueChange={(value) => setNewUser(prev => ({ ...prev, role: value as UserRole }))}>
              <SelectTrigger className="bg-gray-700 border-gray-600 text-white youtube-sidebar-item mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-600">
                <SelectItem value="USER" className="text-white hover:bg-gray-700">User</SelectItem>
                <SelectItem value="FIRSTC" className="text-white hover:bg-gray-700">First Class</SelectItem>
                <SelectItem value="SECONDC" className="text-white hover:bg-gray-700">Second Class</SelectItem>
                <SelectItem value="THIRDC" className="text-white hover:bg-gray-700">Third Class</SelectItem>
                <SelectItem value="ADMIN" className="text-white hover:bg-gray-700">Admin</SelectItem>
              </SelectContent>
            </Select>
            </div>
          </div>

          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsAddUserDialogOpen(false)
                setNewUser({ name: '', email: '', role: 'USER' })
              }}
              className="bg-gray-700 text-white hover:bg-gray-600 border-gray-600"
            >
              Cancel
            </Button>
            <Button 
              onClick={createUser}
              disabled={isLoading || !newUser.name.trim() || !newUser.email.trim()}
              className="youtube-btn bg-indigo-600 hover:bg-indigo-500"
            >
              {isLoading ? (
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <UserPlus className="h-4 w-4 mr-2" />
              )}
              {isLoading ? 'Creating...' : 'Create User'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Ban User Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-gray-800 border-gray-600">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center space-x-2">
              <Ban className="h-5 w-5 text-orange-400" />
              <span>Ban User</span>
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Ban {selectedUser?.name} ({selectedUser?.email}) from the platform.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="ban-reason" className="text-white">Ban Reason</Label>
              <Input
                id="ban-reason"
                value={banReason}
                onChange={(e) => setBanReason(e.target.value)}
                placeholder="Enter detailed reason for ban..."
                className="bg-gray-700 border-gray-600 text-white youtube-sidebar-item mt-1"
              />
            </div>
            <div className="text-sm text-gray-400">
              The user will be banned for 30 days and can be unbanned manually.
            </div>
          </div>

          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsEditDialogOpen(false)
                setBanReason('')
              }}
              className="bg-gray-700 text-white hover:bg-gray-600 border-gray-600"
            >
              Cancel
            </Button>
            <Button 
              onClick={() => selectedUser && banUser(selectedUser.id, banReason)}
              disabled={!banReason.trim()}
              className="youtube-btn bg-orange-600 hover:bg-orange-500"
            >
              <Ban className="h-4 w-4 mr-2" />
              Ban User
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View User Details Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="bg-gray-800 border-gray-600 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center space-x-2">
              <Eye className="h-5 w-5 text-blue-400" />
              <span>User Details</span>
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Complete information for {selectedUser?.name || 'Unknown User'}
            </DialogDescription>
          </DialogHeader>
          
          {selectedUser && (
            <div className="space-y-6">
              {/* User Header */}
              <div className="flex items-center space-x-4 p-4 bg-gray-700/50 rounded-lg">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-xl text-white font-bold">
                    {selectedUser.name?.charAt(0) || selectedUser.email.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white">{selectedUser.name || 'Unknown User'}</h3>
                  <p className="text-gray-400">{selectedUser.email}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    {getRoleIcon(selectedUser.role)}
                    <Badge className={getRoleColor(selectedUser.role)}>
                      {selectedUser.role}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* User Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-blue-500/10 p-4 rounded-lg text-center">
                  <div className="text-blue-400 font-semibold">Projects</div>
                  <div className="text-2xl font-bold text-white">{selectedUser.projectsCount || 0}</div>
                </div>
                <div className="bg-green-500/10 p-4 rounded-lg text-center">
                  <div className="text-green-400 font-semibold">Status</div>
                  <div className="text-sm font-bold text-white">
                    {selectedUser.banned ? 'Banned' : selectedUser.emailVerified !== null ? 'Verified' : 'Unverified'}
                  </div>
                </div>
                <div className="bg-purple-500/10 p-4 rounded-lg text-center">
                  <div className="text-purple-400 font-semibold">Joined</div>
                  <div className="text-sm font-bold text-white">{formatDate(selectedUser.createdAt)}</div>
                </div>
                <div className="bg-orange-500/10 p-4 rounded-lg text-center">
                  <div className="text-orange-400 font-semibold">Last Active</div>
                  <div className="text-sm font-bold text-white">
                    {selectedUser.lastLogin ? formatDateTime(selectedUser.lastLogin) : 'Never'}
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-white font-semibold mb-2">Account Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">User ID:</span>
                        <span className="text-white font-mono">{selectedUser.id}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Email Verified:</span>
                        <span className={selectedUser.emailVerified !== null ? 'text-green-400' : 'text-yellow-400'}>
                          {selectedUser.emailVerified !== null ? 'Yes' : 'No'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Last Updated:</span>
                        <span className="text-white">{formatDate(selectedUser.updatedAt)}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-2">Activity Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Total Projects:</span>
                        <span className="text-white">{selectedUser.projectsCount || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Account Age:</span>
                        <span className="text-white">
                          {Math.floor((Date.now() - selectedUser.createdAt.getTime()) / (1000 * 60 * 60 * 24))} days
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Status:</span>
                        <span className={selectedUser.banned ? 'text-red-400' : 'text-green-400'}>
                          {selectedUser.banned ? 'Banned' : 'Active'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {selectedUser.banned && selectedUser.banReason && (
                  <div className="bg-red-900/20 border border-red-700 p-4 rounded-lg">
                    <h4 className="text-red-400 font-semibold mb-2">Ban Information</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-gray-400">Reason: </span>
                        <span className="text-white">{selectedUser.banReason}</span>
                      </div>
                      {selectedUser.banExpires && (
                        <div>
                          <span className="text-gray-400">Expires: </span>
                          <span className="text-white">{formatDate(selectedUser.banExpires)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          <DialogFooter>
            <Button 
              onClick={() => setIsViewDialogOpen(false)}
              className="youtube-btn bg-gray-700 hover:bg-gray-600"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
