'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import ProjectSubmissionForm from '@/components/ProjectSubmissionForm'
import CryptoPayment from '@/components/CryptoPayment'
import MessageCenter from '@/components/MessageCenter'
import { 
  FolderPlus, 
  CreditCard, 
  MessageSquare, 
  Star, 
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar,
  DollarSign,
  Package,
  Eye,
  Download,
  RefreshCw
} from 'lucide-react'
import { toast } from 'sonner'

interface ProjectFormData {
  client_name: string
  email: string
  phone: string
  company?: string
  title: string
  description: string
  requirements?: string
  project_type?: string
  estimated_duration: number
  working_price: number
  expected_completion_date: string
  sample_file?: File
  image1?: File
  image2?: File
}

interface Order {
  id: string
  title: string
  description: string
  status: 'pending' | 'in_progress' | 'review' | 'completed' | 'delivered' | 'cancelled'
  paymentStatus: 'pending' | 'partial' | 'paid' | 'refunded'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  amount: number
  createdAt: Date
  updatedAt: Date
  dueDate: Date
  completedAt?: Date
  clientName: string
  projectType: string
  progress: number
  files?: {
    name: string
    url: string
    type: string
  }[]
  messages: number
  rating?: number
  review?: string
}

const mockOrders: Order[] = [
  {
    id: '1',
    title: 'E-commerce Website Development',
    description: 'Full-stack e-commerce website with payment integration, inventory management, and admin dashboard.',
    status: 'in_progress',
    paymentStatus: 'paid',
    priority: 'high',
    amount: 2500,
    createdAt: new Date('2024-09-15'),
    updatedAt: new Date('2024-10-06'),
    dueDate: new Date('2024-10-20'),
    clientName: 'John Smith',
    projectType: 'Web Development',
    progress: 75,
    files: [
      { name: 'requirements.pdf', url: '#', type: 'pdf' },
      { name: 'wireframes.fig', url: '#', type: 'figma' }
    ],
    messages: 12
  },
  {
    id: '2',
    title: 'Mobile App UI/UX Design',
    description: 'Modern mobile application design for iOS and Android platforms with interactive prototypes.',
    status: 'completed',
    paymentStatus: 'paid',
    priority: 'medium',
    amount: 1800,
    createdAt: new Date('2024-08-10'),
    updatedAt: new Date('2024-09-25'),
    dueDate: new Date('2024-09-30'),
    completedAt: new Date('2024-09-25'),
    clientName: 'Sarah Johnson',
    projectType: 'UI/UX Design',
    progress: 100,
    files: [
      { name: 'final_designs.zip', url: '#', type: 'zip' },
      { name: 'prototype.fig', url: '#', type: 'figma' }
    ],
    messages: 8,
    rating: 5,
    review: 'Exceptional work! The designs exceeded my expectations.'
  },
  {
    id: '3',
    title: 'Brand Identity Package',
    description: 'Complete brand identity including logo design, business cards, letterhead, and brand guidelines.',
    status: 'review',
    paymentStatus: 'partial',
    priority: 'medium',
    amount: 1200,
    createdAt: new Date('2024-09-28'),
    updatedAt: new Date('2024-10-05'),
    dueDate: new Date('2024-10-15'),
    clientName: 'Mike Wilson',
    projectType: 'Branding',
    progress: 90,
    files: [
      { name: 'logo_concepts.ai', url: '#', type: 'illustrator' }
    ],
    messages: 5
  },
  {
    id: '4',
    title: 'Portfolio Website',
    description: 'Personal portfolio website showcasing photography work with gallery and contact features.',
    status: 'pending',
    paymentStatus: 'pending',
    priority: 'low',
    amount: 800,
    createdAt: new Date('2024-10-01'),
    updatedAt: new Date('2024-10-01'),
    dueDate: new Date('2024-10-25'),
    clientName: 'Emma Davis',
    projectType: 'Web Development',
    progress: 0,
    messages: 2
  }
]

interface UserOrdersManagerProps {
  userEmail: string
  userName: string
}

export function UserOrdersManager({ userEmail, userName }: UserOrdersManagerProps) {
  const [activeTab, setActiveTab] = useState('orders')
  const [showPayment, setShowPayment] = useState(false)
  const [projectData, setProjectData] = useState<ProjectFormData | null>(null)
  const [paymentAmount, setPaymentAmount] = useState(0)
  const [orders] = useState<Order[]>(mockOrders)

  const handleProjectSubmit = (data: ProjectFormData) => {
    setProjectData(data)
    setPaymentAmount(data.working_price)
    setShowPayment(true)
    setActiveTab('payment')
    toast.success('Project submitted! Please proceed with payment.')
  }

  const handlePaymentSuccess = (transactionHash: string) => {
    toast.success(`Payment successful! Transaction: ${transactionHash.slice(0, 10)}...`)
    setShowPayment(false)
    setActiveTab('orders')
  }

  const handlePaymentError = (error: string) => {
    toast.error(error)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-900/30 text-yellow-400 border-yellow-700'
      case 'in_progress': return 'bg-blue-900/30 text-blue-400 border-blue-700'
      case 'review': return 'bg-purple-900/30 text-purple-400 border-purple-700'
      case 'completed': return 'bg-green-900/30 text-green-400 border-green-700'
      case 'delivered': return 'bg-emerald-900/30 text-emerald-400 border-emerald-700'
      case 'cancelled': return 'bg-red-900/30 text-red-400 border-red-700'
      default: return 'bg-gray-700 text-gray-300 border-gray-600'
    }
  }

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-900/30 text-green-400 border-green-700'
      case 'partial': return 'bg-orange-900/30 text-orange-400 border-orange-700'
      case 'pending': return 'bg-yellow-900/30 text-yellow-400 border-yellow-700'
      case 'refunded': return 'bg-gray-700 text-gray-300 border-gray-600'
      default: return 'bg-gray-700 text-gray-300 border-gray-600'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-900/30 text-red-400 border-red-700'
      case 'high': return 'bg-orange-900/30 text-orange-400 border-orange-700'
      case 'medium': return 'bg-yellow-900/30 text-yellow-400 border-yellow-700'
      case 'low': return 'bg-green-900/30 text-green-400 border-green-700'
      default: return 'bg-gray-700 text-gray-300 border-gray-600'
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const getStats = () => {
    const totalOrders = orders.length
    const activeOrders = orders.filter(o => ['pending', 'in_progress', 'review'].includes(o.status)).length
    const completedOrders = orders.filter(o => o.status === 'completed' || o.status === 'delivered').length
    const totalSpent = orders.filter(o => o.paymentStatus === 'paid').reduce((sum, o) => sum + o.amount, 0)
    
    return { totalOrders, activeOrders, completedOrders, totalSpent }
  }

  const stats = getStats()

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 animate-slide-in">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-3 sm:p-4 lg:p-6">
            <div className="flex flex-col sm:flex-row items-center sm:space-x-3 text-center sm:text-left">
              <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-indigo-400 rounded-lg flex items-center justify-center mb-2 sm:mb-0 shrink-0">
                <Package className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-gray-900" />
              </div>
              <div className="min-w-0">
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-custom-white">{stats.totalOrders}</p>
                <p className="text-xs sm:text-sm text-gray-400">Total Orders</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-3 sm:p-4 lg:p-6">
            <div className="flex flex-col sm:flex-row items-center sm:space-x-3 text-center sm:text-left">
              <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-blue-400 rounded-lg flex items-center justify-center mb-2 sm:mb-0 shrink-0">
                <Clock className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-gray-900" />
              </div>
              <div className="min-w-0">
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-custom-white">{stats.activeOrders}</p>
                <p className="text-xs sm:text-sm text-gray-400">Active Orders</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-3 sm:p-4 lg:p-6">
            <div className="flex flex-col sm:flex-row items-center sm:space-x-3 text-center sm:text-left">
              <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-green-400 rounded-lg flex items-center justify-center mb-2 sm:mb-0 shrink-0">
                <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-gray-900" />
              </div>
              <div className="min-w-0">
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-custom-white">{stats.completedOrders}</p>
                <p className="text-xs sm:text-sm text-gray-400">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-3 sm:p-4 lg:p-6">
            <div className="flex flex-col sm:flex-row items-center sm:space-x-3 text-center sm:text-left">
              <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-yellow-400 rounded-lg flex items-center justify-center mb-2 sm:mb-0 shrink-0">
                <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-gray-900" />
              </div>
              <div className="min-w-0">
                <p className="text-base sm:text-lg lg:text-xl font-bold text-custom-white truncate">{formatCurrency(stats.totalSpent)}</p>
                <p className="text-xs sm:text-sm text-gray-400">Total Spent</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card className="bg-gray-800 border-gray-700 shadow-xl animate-scale-in" style={{animationDelay: '200ms'}}>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 bg-gray-700 m-3 sm:m-4 lg:m-6 mb-0 p-1">
            <TabsTrigger value="orders" className="flex items-center gap-1 sm:gap-2 data-[state=active]:bg-indigo-400 data-[state=active]:text-gray-900 text-xs sm:text-sm px-2 sm:px-3">
              <Package className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden xs:inline">My Orders</span>
              <span className="xs:hidden">Orders</span>
            </TabsTrigger>
            <TabsTrigger value="submit" className="flex items-center gap-1 sm:gap-2 data-[state=active]:bg-indigo-400 data-[state=active]:text-gray-900 text-xs sm:text-sm px-2 sm:px-3">
              <FolderPlus className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden xs:inline">New Order</span>
              <span className="xs:hidden">New</span>
            </TabsTrigger>
            <TabsTrigger value="payment" className="flex items-center gap-1 sm:gap-2 data-[state=active]:bg-indigo-400 data-[state=active]:text-gray-900 text-xs sm:text-sm px-2 sm:px-3">
              <CreditCard className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Payment</span>
              <span className="sm:hidden">Pay</span>
            </TabsTrigger>
            <TabsTrigger value="messages" className="flex items-center gap-1 sm:gap-2 data-[state=active]:bg-indigo-400 data-[state=active]:text-gray-900 text-xs sm:text-sm px-2 sm:px-3">
              <MessageSquare className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Messages</span>
              <span className="sm:hidden">Msg</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="p-3 sm:p-4 lg:p-6 pt-4 space-y-4 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-xl font-bold text-custom-white">Order History</h3>
                <p className="text-sm sm:text-base text-gray-400">Track and manage your project orders</p>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white shrink-0"
              >
                <RefreshCw className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                <span className="hidden sm:inline">Refresh</span>
                <span className="sm:hidden">↻</span>
              </Button>
            </div>

            <div className="space-y-4">
              {orders.map((order) => (
                <div 
                  key={order.id} 
                  className="border border-gray-600 rounded-xl p-6 hover:bg-gray-700/30 transition-all duration-200 animate-slide-in"
                  style={{animationDelay: `${parseInt(order.id) * 100}ms`}}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    {/* Order Info */}
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="text-lg font-semibold text-custom-white">{order.title}</h4>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                          {order.status.replace('_', ' ')}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPaymentStatusColor(order.paymentStatus)}`}>
                          {order.paymentStatus}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(order.priority)}`}>
                          {order.priority}
                        </span>
                      </div>
                      
                      <p className="text-gray-400 text-sm line-clamp-2">{order.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>Due: {formatDate(order.dueDate)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          <span>{formatCurrency(order.amount)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageSquare className="h-4 w-4" />
                          <span>{order.messages} messages</span>
                        </div>
                        {order.rating && (
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span>{order.rating}/5</span>
                          </div>
                        )}
                      </div>

                      {/* Progress Bar */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Progress</span>
                          <span className="text-indigo-400 font-medium">{order.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-indigo-400 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${order.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-2 min-w-[120px]">
                      <Button 
                        size="sm" 
                        className="bg-indigo-400 hover:bg-indigo-300 text-gray-900"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      {order.files && order.files.length > 0 && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Files ({order.files.length})
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="submit" className="p-6 pt-4 space-y-6">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-custom-white mb-2">Submit New Project</h3>
              <p className="text-gray-400">Tell us about your project requirements and get started</p>
            </div>
            <ProjectSubmissionForm 
              onSubmit={handleProjectSubmit}
              onPaymentRequired={setPaymentAmount}
            />
          </TabsContent>

          <TabsContent value="payment" className="p-6 pt-4 space-y-6">
            {showPayment && projectData ? (
              <div className="space-y-6">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-custom-white mb-2">Complete Payment</h3>
                  <p className="text-gray-400">Secure payment for your project: {projectData.title}</p>
                </div>
                
                <Card className="bg-gray-700 border-gray-600">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-custom-white">Project Details</h4>
                        <div className="space-y-2 text-sm">
                          <div><strong className="text-gray-300">Title:</strong> <span className="text-gray-400">{projectData.title}</span></div>
                          <div><strong className="text-gray-300">Client:</strong> <span className="text-gray-400">{projectData.client_name}</span></div>
                          <div><strong className="text-gray-300">Type:</strong> <span className="text-gray-400">{projectData.project_type}</span></div>
                          <div><strong className="text-gray-300">Duration:</strong> <span className="text-gray-400">{projectData.estimated_duration} days</span></div>
                          <div><strong className="text-gray-300">Amount:</strong> <span className="text-indigo-400 font-bold">{formatCurrency(projectData.working_price)}</span></div>
                        </div>
                      </div>
                      <div>
                        <CryptoPayment
                          amount={paymentAmount}
                          currency="USD"
                          projectId="temp-project-id"
                          onPaymentSuccess={handlePaymentSuccess}
                          onPaymentError={handlePaymentError}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="text-center py-12">
                <CreditCard className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-custom-white mb-2">No Payment Required</h3>
                <p className="text-gray-400 mb-6">Submit a project first to make a payment</p>
                <Button 
                  onClick={() => setActiveTab('submit')}
                  className="bg-indigo-400 hover:bg-indigo-300 text-gray-900"
                >
                  Submit a Project
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="messages" className="p-6 pt-4 space-y-6">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-custom-white mb-2">Project Communication</h3>
              <p className="text-gray-400">Communicate with our team about your projects</p>
            </div>
            <MessageCenter 
              userEmail={userEmail}
              userName={userName}
            />
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  )
}