'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Search,
  Filter,
  Plus,
  FolderOpen,
  Calendar,
  DollarSign,
  User,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
  Download,
  Upload,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
} from 'lucide-react'
import { toast } from 'sonner'

interface Project {
  id: string
  title: string
  client_name: string
  email: string
  phone: string
  status: 'pending' | 'approved' | 'in_progress' | 'completed' | 'delivered' | 'cancelled'
  payment_status: 'pending' | 'paid' | 'refunded'
  payment_method?: string
  working_price: number
  paid_amount: number
  project_type?: string
  estimated_duration: number
  expected_completion_date: string
  actual_completion_date?: string
  created_at: string
  is_overdue: boolean
  completion_percentage: number
  priority: number
}

// Mock data - replace with actual API calls
const mockProjects: Project[] = [
  {
    id: '1',
    title: 'E-commerce Platform Development',
    client_name: 'John Smith',
    email: 'john@example.com',
    phone: '+1-555-0123',
    status: 'in_progress',
    payment_status: 'paid',
    payment_method: 'crypto_eth',
    working_price: 5000,
    paid_amount: 5000,
    project_type: 'Website Development',
    estimated_duration: 30,
    expected_completion_date: '2024-11-15',
    created_at: '2024-10-01',
    is_overdue: false,
    completion_percentage: 65,
    priority: 1
  },
  {
    id: '2',
    title: 'Mobile App UI/UX Design',
    client_name: 'Sarah Johnson',
    email: 'sarah@example.com',
    phone: '+1-555-0456',
    status: 'pending',
    payment_status: 'pending',
    working_price: 3000,
    paid_amount: 0,
    project_type: 'UI/UX Design',
    estimated_duration: 20,
    expected_completion_date: '2024-11-30',
    created_at: '2024-10-05',
    is_overdue: false,
    completion_percentage: 0,
    priority: 2
  },
  {
    id: '3',
    title: 'Corporate Website Redesign',
    client_name: 'Mike Wilson',
    email: 'mike@company.com',
    phone: '+1-555-0789',
    status: 'completed',
    payment_status: 'paid',
    payment_method: 'bkash',
    working_price: 2500,
    paid_amount: 2500,
    project_type: 'Website Development',
    estimated_duration: 15,
    expected_completion_date: '2024-10-20',
    actual_completion_date: '2024-10-18',
    created_at: '2024-09-15',
    is_overdue: false,
    completion_percentage: 100,
    priority: 3
  }
]

export function AdminProjectsManager() {
  const [projects, setProjects] = useState<Project[]>(mockProjects)
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(mockProjects)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [paymentFilter, setPaymentFilter] = useState<string>('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  useEffect(() => {
    let filtered = projects

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(project => 
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(project => project.status === statusFilter)
    }

    // Payment filter
    if (paymentFilter !== 'all') {
      filtered = filtered.filter(project => project.payment_status === paymentFilter)
    }

    setFilteredProjects(filtered)
  }, [projects, searchTerm, statusFilter, paymentFilter])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4 text-yellow-500" />
      case 'approved': return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'in_progress': return <FolderOpen className="h-4 w-4 text-blue-500" />
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'delivered': return <CheckCircle className="h-4 w-4 text-emerald-600" />
      case 'cancelled': return <AlertTriangle className="h-4 w-4 text-red-500" />
      default: return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'approved': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'in_progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'delivered': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300'
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      case 'paid': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'refunded': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  const getPriorityColor = (priority: number) => {
    switch (priority) {
      case 1: return 'bg-red-500'
      case 2: return 'bg-orange-500'
      case 3: return 'bg-yellow-500'
      case 4: return 'bg-green-500'
      case 5: return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  const updateProjectStatus = (projectId: string, newStatus: string) => {
    setProjects(prev => prev.map(project => 
      project.id === projectId 
        ? { ...project, status: newStatus as Project['status'] }
        : project
    ))
    toast.success(`Project status updated to ${newStatus}`)
  }

  const updatePaymentStatus = (projectId: string, newStatus: string) => {
    setProjects(prev => prev.map(project => 
      project.id === projectId 
        ? { ...project, payment_status: newStatus as Project['payment_status'] }
        : project
    ))
    toast.success(`Payment status updated to ${newStatus}`)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getOverdueProjects = () => filteredProjects.filter(p => p.is_overdue)
  const getPendingApproval = () => filteredProjects.filter(p => p.status === 'pending')
  const getActiveProjects = () => filteredProjects.filter(p => p.status === 'in_progress')

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Project Management</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage and track all client projects
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" className="btn-modern-hover group/export">
            <Download className="h-4 w-4 mr-2 transition-all duration-300 group-hover/export:scale-110" />
            Export
          </Button>
          <Button className="btn-modern-hover group/new">
            <Plus className="h-4 w-4 mr-2 transition-all duration-300 group-hover/new:scale-110" />
            New Project
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="stats-card-hover cursor-pointer group">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Total Projects</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-300 transition-colors duration-300">{filteredProjects.length}</p>
              </div>
              <FolderOpen className="h-8 w-8 text-blue-500 group-hover:text-blue-400 transition-all duration-300 group-hover:scale-110" />
            </div>
          </CardContent>
        </Card>

        <Card className="stats-card-hover cursor-pointer group">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Pending Approval</p>
                <p className="text-2xl font-bold text-yellow-600 group-hover:text-yellow-500 transition-colors duration-300">{getPendingApproval().length}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500 group-hover:text-yellow-400 transition-all duration-300 group-hover:scale-110 group-hover:animate-pulse" />
            </div>
          </CardContent>
        </Card>

        <Card className="stats-card-hover cursor-pointer group">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Active Projects</p>
                <p className="text-2xl font-bold text-blue-600 group-hover:text-blue-500 transition-colors duration-300">{getActiveProjects().length}</p>
              </div>
              <FolderOpen className="h-8 w-8 text-blue-500 group-hover:text-blue-400 transition-all duration-300 group-hover:scale-110" />
            </div>
          </CardContent>
        </Card>

        <Card className="stats-card-hover cursor-pointer group">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Overdue</p>
                <p className="text-2xl font-bold text-red-600 group-hover:text-red-500 transition-colors duration-300">{getOverdueProjects().length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500 group-hover:text-red-400 transition-all duration-300 group-hover:scale-110 group-hover:animate-bounce" />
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
                  placeholder="Search projects, clients, or emails..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 hover-border-glow transition-all duration-300 focus:scale-[1.01]"
                />
              </div>
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48 hover-border-glow transition-all duration-300">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>

            <Select value={paymentFilter} onValueChange={setPaymentFilter}>
              <SelectTrigger className="w-full sm:w-48 hover-border-glow transition-all duration-300">
                <SelectValue placeholder="Filter by payment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Payments</SelectItem>
                <SelectItem value="pending">Payment Pending</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="refunded">Refunded</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Projects List */}
      <Card className="card-hover">
        <CardHeader>
          <CardTitle className="group-hover:text-indigo-300 transition-colors duration-300">Projects ({filteredProjects.length})</CardTitle>
          <CardDescription className="group-hover:text-gray-200 transition-colors duration-300">
            Comprehensive list of all projects with status tracking and management options
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredProjects.map((project, index) => (
              <div 
                key={project.id} 
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover-lift cursor-pointer group/project animate-fade-in transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-800/80"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                  {/* Project Info */}
                  <div className="lg:col-span-2 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover/project:text-indigo-300 transition-colors duration-300">{project.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 group-hover/project:text-gray-300 transition-colors duration-300">{project.project_type}</p>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className={`w-2 h-2 rounded-full ${getPriorityColor(project.priority)} group-hover/project:animate-pulse`}></div>
                        <span className="text-xs text-gray-500 group-hover/project:text-gray-400 transition-colors duration-300">P{project.priority}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 group-hover/project:text-gray-300 transition-colors duration-300">
                      <div className="flex items-center space-x-1 hover-slide-right">
                        <User className="h-3 w-3 group-hover/project:text-indigo-400 transition-colors duration-300" />
                        <span>{project.client_name}</span>
                      </div>
                      <div className="flex items-center space-x-1 hover-slide-right">
                        <Calendar className="h-3 w-3 group-hover/project:text-indigo-400 transition-colors duration-300" />
                        <span>{formatDate(project.expected_completion_date)}</span>
                      </div>
                      <div className="flex items-center space-x-1 hover-slide-right">
                        <DollarSign className="h-3 w-3 group-hover/project:text-green-400 transition-colors duration-300" />
                        <span>{formatCurrency(project.working_price)}</span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 group-hover/project:bg-gray-600 transition-colors duration-300">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-500 group-hover/project:bg-indigo-500 group-hover/project:shadow-lg group-hover/project:shadow-indigo-500/50"
                        style={{ width: `${project.completion_percentage}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 group-hover/project:text-gray-400 transition-colors duration-300">{project.completion_percentage}% complete</p>
                  </div>

                  {/* Status and Actions */}
                  <div className="space-y-3">
                    <div className="flex flex-col space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="group-hover/project:scale-110 transition-transform duration-300">
                          {getStatusIcon(project.status)}
                        </div>
                        <Badge className={`${getStatusColor(project.status)} transition-all duration-300 group-hover/project:scale-105`}>
                          {project.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      <Badge className={`${getStatusColor(project.payment_status)} transition-all duration-300 group-hover/project:scale-105`}>
                        {project.payment_status}
                      </Badge>
                      {project.is_overdue && (
                        <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300 transition-all duration-300 group-hover/project:scale-105 group-hover/project:animate-pulse">
                          ⚠️ Overdue
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col space-y-2">
                    <Select onValueChange={(value) => updateProjectStatus(project.id, value)}>
                      <SelectTrigger className="w-full hover-border-glow transition-all duration-300">
                        <SelectValue placeholder="Update Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="approved">Approved</SelectItem>
                        <SelectItem value="in_progress">In Progress</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="delivered">Delivered</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select onValueChange={(value) => updatePaymentStatus(project.id, value)}>
                      <SelectTrigger className="w-full hover-border-glow transition-all duration-300">
                        <SelectValue placeholder="Update Payment" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="paid">Paid</SelectItem>
                        <SelectItem value="refunded">Refunded</SelectItem>
                      </SelectContent>
                    </Select>

                    <div className="flex space-x-1">
                      <Button variant="outline" size="sm" className="flex-1 btn-modern-hover group/eye">
                        <Eye className="h-3 w-3 group-hover/eye:scale-110 transition-transform duration-300" />
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 btn-modern-hover group/edit">
                        <Edit className="h-3 w-3 group-hover/edit:scale-110 transition-transform duration-300" />
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 btn-modern-hover group/file">
                        <FileText className="h-3 w-3 group-hover/file:scale-110 transition-transform duration-300" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {filteredProjects.length === 0 && (
              <div className="text-center py-12">
                <FolderOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No projects found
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