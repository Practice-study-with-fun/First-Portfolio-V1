'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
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
  Clock,
  Mail,
  Calendar,
  Edit,
  Trash2,
  Ban,
  UserCheck,
  AlertTriangle,
  Eye,
  MoreHorizontal
} from 'lucide-react'
import { toast } from 'sonner'

interface User {
  id: string
  name: string | null
  email: string
  createdAt: Date
  updatedAt: Date
  role: 'USER' | 'ADMIN' | 'FIRSTC' | 'SECONDC' | 'THIRDC'
  emailVerified: boolean
  image?: string | null
  banned?: boolean
  banReason?: string | null
  banExpires?: Date | null
  lastLogin?: Date
  projectsCount?: number
}

// Mock data - replace with actual API calls
const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Admin',
    email: 'admin@example.com',
    createdAt: new Date('2024-09-01'),
    updatedAt: new Date('2024-10-06'),
    role: 'ADMIN',
    emailVerified: true,
    lastLogin: new Date('2024-10-06'),
    projectsCount: 0
  },
  {
    id: '2',
    name: 'John Smith',
    email: 'john@example.com',
    createdAt: new Date('2024-10-01'),
    updatedAt: new Date('2024-10-05'),
    role: 'USER',
    emailVerified: true,
    lastLogin: new Date('2024-10-05'),
    projectsCount: 2
  },
  {
    id: '3',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    createdAt: new Date('2024-10-05'),
    updatedAt: new Date('2024-10-05'),
    role: 'USER',
    emailVerified: false,
    projectsCount: 1
  },
  {
    id: '4',
    name: 'Mike Wilson',
    email: 'mike@company.com',
    createdAt: new Date('2024-09-15'),
    updatedAt: new Date('2024-10-04'),
    role: 'FIRSTC',
    emailVerified: true,
    lastLogin: new Date('2024-10-04'),
    projectsCount: 3
  },
  {
    id: '5',
    name: 'Alice Brown',
    email: 'alice@startup.com',
    createdAt: new Date('2024-10-06'),
    updatedAt: new Date('2024-10-06'),
    role: 'USER',
    emailVerified: false,
    projectsCount: 0
  }
]

export function AdminUsersManager() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [filteredUsers, setFilteredUsers] = useState<User[]>(mockUsers)
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [banReason, setBanReason] = useState('')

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
        filtered = filtered.filter(user => user.emailVerified)
      } else if (statusFilter === 'unverified') {
        filtered = filtered.filter(user => !user.emailVerified)
      } else if (statusFilter === 'banned') {
        filtered = filtered.filter(user => user.banned)
      } else if (statusFilter === 'active') {
        filtered = filtered.filter(user => !user.banned)
      }
    }

    // Sort by role priority, then by creation date
    filtered = filtered.sort((a, b) => {
      const roleOrder = { 'ADMIN': 0, 'FIRSTC': 1, 'SECONDC': 2, 'THIRDC': 3, 'USER': 4 }
      if (roleOrder[a.role] !== roleOrder[b.role]) {
        return roleOrder[a.role] - roleOrder[b.role]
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

  const updateUserRole = (userId: string, newRole: User['role']) => {
    setUsers(prev => prev.map(user => 
      user.id === userId 
        ? { ...user, role: newRole, updatedAt: new Date() }
        : user
    ))
    toast.success('User role updated successfully')
  }

  const toggleEmailVerification = (userId: string) => {
    setUsers(prev => prev.map(user => 
      user.id === userId 
        ? { ...user, emailVerified: !user.emailVerified, updatedAt: new Date() }
        : user
    ))
    toast.success('User verification status updated')
  }

  const banUser = (userId: string, reason: string) => {
    setUsers(prev => prev.map(user => 
      user.id === userId 
        ? { 
            ...user, 
            banned: true, 
            banReason: reason,
            banExpires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
            updatedAt: new Date() 
          }
        : user
    ))
    toast.success('User banned successfully')
    setBanReason('')
    setIsEditDialogOpen(false)
  }

  const unbanUser = (userId: string) => {
    setUsers(prev => prev.map(user => 
      user.id === userId 
        ? { 
            ...user, 
            banned: false, 
            banReason: null,
            banExpires: null,
            updatedAt: new Date() 
          }
        : user
    ))
    toast.success('User unbanned successfully')
  }

  const deleteUser = (userId: string) => {
    setUsers(prev => prev.filter(user => user.id !== userId))
    toast.success('User deleted successfully')
  }

  const getTotalUsers = () => filteredUsers.length
  const getVerifiedUsers = () => filteredUsers.filter(u => u.emailVerified).length
  const getBannedUsers = () => filteredUsers.filter(u => u.banned).length
  const getAdmins = () => filteredUsers.filter(u => u.role === 'ADMIN').length

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">User Management</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage user accounts, roles, and permissions
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" className="btn-modern-hover group">
            <UserPlus className="h-4 w-4 mr-2 transition-all duration-300 group-hover:scale-110" />
            Add User
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="stats-card-hover cursor-pointer group">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Total Users</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-300 transition-colors duration-300">{getTotalUsers()}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500 group-hover:text-blue-400 transition-all duration-300 group-hover:scale-110" />
            </div>
          </CardContent>
        </Card>

        <Card className="stats-card-hover cursor-pointer group">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Verified</p>
                <p className="text-2xl font-bold text-green-600 group-hover:text-green-500 transition-colors duration-300">{getVerifiedUsers()}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500 group-hover:text-green-400 transition-all duration-300 group-hover:scale-110 group-hover:animate-pulse" />
            </div>
          </CardContent>
        </Card>

        <Card className="stats-card-hover cursor-pointer group">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Admins</p>
                <p className="text-2xl font-bold text-red-600 group-hover:text-red-500 transition-colors duration-300">{getAdmins()}</p>
              </div>
              <ShieldAlert className="h-8 w-8 text-red-500 group-hover:text-red-400 transition-all duration-300 group-hover:scale-110 group-hover:animate-pulse" />
            </div>
          </CardContent>
        </Card>

        <Card className="stats-card-hover cursor-pointer group">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Banned</p>
                <p className="text-2xl font-bold text-red-600 group-hover:text-red-500 transition-colors duration-300">{getBannedUsers()}</p>
              </div>
              <Ban className="h-8 w-8 text-red-500 group-hover:text-red-400 transition-all duration-300 group-hover:scale-110 group-hover:animate-bounce" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="card-hover">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative group">
                <Search className="h-4 w-4 absolute left-3 top-3 text-gray-400 group-hover:text-indigo-400 transition-colors duration-300" />
                <Input
                  placeholder="Search users by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 hover-border-glow transition-all duration-300 focus:scale-[1.01]"
                />
              </div>
            </div>
            
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-full sm:w-48 hover-border-glow transition-all duration-300">
                <SelectValue placeholder="Filter by role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="ADMIN">Admin</SelectItem>
                <SelectItem value="FIRSTC">First Class</SelectItem>
                <SelectItem value="SECONDC">Second Class</SelectItem>
                <SelectItem value="THIRDC">Third Class</SelectItem>
                <SelectItem value="USER">User</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48 hover-border-glow transition-all duration-300">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="unverified">Unverified</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="banned">Banned</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users List */}
      <Card className="card-hover">
        <CardHeader>
          <CardTitle className="group-hover:text-indigo-300 transition-colors duration-300">Users ({filteredUsers.length})</CardTitle>
          <CardDescription className="group-hover:text-gray-200 transition-colors duration-300">
            Complete user management with role assignment and status control
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredUsers.map((user, index) => (
              <div 
                key={user.id} 
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover-lift cursor-pointer group/user animate-fade-in transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-800/80"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                  {/* User Info */}
                  <div className="lg:col-span-2 space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center transition-all duration-300 group-hover/user:scale-110 group-hover/user:bg-indigo-500 group-hover/user:shadow-lg group-hover/user:shadow-indigo-500/50">
                          <span className="text-sm text-white font-medium">
                            {user.name?.charAt(0) || user.email.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white group-hover/user:text-indigo-300 transition-colors duration-300">
                            {user.name || 'Unknown User'}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 group-hover/user:text-gray-300 transition-colors duration-300">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="group-hover/user:scale-110 transition-transform duration-300">
                          {getRoleIcon(user.role)}
                        </div>
                        <Badge className={`${getRoleColor(user.role)} transition-all duration-300 group-hover/user:scale-105`}>
                          {user.role}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 group-hover/user:text-gray-300 transition-colors duration-300">
                      <div className="flex items-center space-x-1 hover-slide-right">
                        <Calendar className="h-3 w-3 group-hover/user:text-indigo-400 transition-colors duration-300" />
                        <span>Joined {formatDate(user.createdAt)}</span>
                      </div>
                      {user.lastLogin && (
                        <div className="flex items-center space-x-1 hover-slide-right">
                          <Clock className="h-3 w-3 group-hover/user:text-indigo-400 transition-colors duration-300" />
                          <span>Last active {formatDateTime(user.lastLogin)}</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-1 hover-slide-right">
                        <span>{user.projectsCount || 0} projects</span>
                      </div>
                    </div>

                    {/* Status Indicators */}
                    <div className="flex items-center space-x-2">
                      {user.emailVerified ? (
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 transition-all duration-300 group-hover/user:scale-105 group-hover/user:animate-pulse">
                          ✓ Verified
                        </Badge>
                      ) : (
                        <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300 transition-all duration-300 group-hover/user:scale-105 group-hover/user:animate-pulse">
                          ⚠ Unverified
                        </Badge>
                      )}
                      
                      {user.banned && (
                        <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300 transition-all duration-300 group-hover/user:scale-105 group-hover/user:animate-pulse">
                          🚫 Banned
                        </Badge>
                      )}
                    </div>

                    {user.banned && user.banReason && (
                      <div className="text-sm text-red-600 dark:text-red-400">
                        <strong>Ban reason:</strong> {user.banReason}
                      </div>
                    )}
                  </div>

                  {/* User Details */}
                  <div className="space-y-2">
                    <div className="text-sm">
                      <div className="text-gray-600 dark:text-gray-400">Updated:</div>
                      <div>{formatDate(user.updatedAt)}</div>
                    </div>
                    {user.banExpires && (
                      <div className="text-sm">
                        <div className="text-red-600 dark:text-red-400">Ban expires:</div>
                        <div>{formatDate(user.banExpires)}</div>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col space-y-2">
                    <Select onValueChange={(value) => updateUserRole(user.id, value as User['role'])}>
                      <SelectTrigger className="w-full hover-border-glow transition-all duration-300">
                        <SelectValue placeholder="Change Role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ADMIN">Admin</SelectItem>
                        <SelectItem value="FIRSTC">First Class</SelectItem>
                        <SelectItem value="SECONDC">Second Class</SelectItem>
                        <SelectItem value="THIRDC">Third Class</SelectItem>
                        <SelectItem value="USER">User</SelectItem>
                      </SelectContent>
                    </Select>

                    <div className="flex space-x-1">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => toggleEmailVerification(user.id)}
                        className="flex-1 btn-modern-hover group/verify"
                      >
                        {user.emailVerified ? 
                          <XCircle className="h-3 w-3 group-hover/verify:scale-110 transition-transform duration-300" /> : 
                          <CheckCircle className="h-3 w-3 group-hover/verify:scale-110 transition-transform duration-300" />
                        }
                      </Button>
                      
                      {user.banned ? (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => unbanUser(user.id)}
                          className="flex-1 text-green-600 btn-modern-hover group/unban"
                        >
                          <UserCheck className="h-3 w-3 group-hover/unban:scale-110 transition-transform duration-300" />
                        </Button>
                      ) : (
                        <Dialog open={isEditDialogOpen && selectedUser?.id === user.id} onOpenChange={setIsEditDialogOpen}>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setSelectedUser(user)}
                              className="flex-1 text-red-600 btn-modern-hover group/ban"
                            >
                              <Ban className="h-3 w-3 group-hover/ban:scale-110 transition-transform duration-300" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Ban User</DialogTitle>
                              <DialogDescription>
                                Ban {user.name} ({user.email})
                              </DialogDescription>
                            </DialogHeader>
                            
                            <div className="space-y-4">
                              <div>
                                <Label htmlFor="ban-reason">Ban Reason</Label>
                                <Input
                                  id="ban-reason"
                                  value={banReason}
                                  onChange={(e) => setBanReason(e.target.value)}
                                  placeholder="Enter reason for ban..."
                                  className="mt-1"
                                />
                              </div>
                            </div>

                            <DialogFooter>
                              <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                                Cancel
                              </Button>
                              <Button 
                                variant="destructive"
                                onClick={() => banUser(user.id, banReason)}
                                disabled={!banReason.trim()}
                              >
                                Ban User
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      )}
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteUser(user.id)}
                        className="flex-1 text-red-600 hover:text-red-700 btn-modern-hover group/delete"
                      >
                        <Trash2 className="h-3 w-3 group-hover/delete:scale-110 transition-transform duration-300" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {filteredUsers.length === 0 && (
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No users found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Try adjusting your search or filter criteria.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}