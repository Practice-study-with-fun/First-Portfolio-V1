'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { 
  Search,
  MessageSquare,
  Reply,
  Star,
  StarOff,
  Clock,
  CheckCircle,
  AlertCircle,
  User,
  Calendar,
  Send,
  Trash2,
  Archive,
  Filter,
  SortDesc,
  Eye
} from 'lucide-react'
import { toast } from 'sonner'

interface Message {
  id: string
  user_email: string
  user_name: string
  subject: string
  message: string
  phone?: string
  status: 'unread' | 'read' | 'replied'
  is_important: boolean
  admin_reply?: string
  replied_by_name?: string
  replied_at?: string
  created_at: string
  updated_at: string
}

// Mock data - replace with actual API calls
const mockMessages: Message[] = [
  {
    id: '1',
    user_email: 'john@example.com',
    user_name: 'John Smith',
    subject: 'Project Status Inquiry',
    message: 'Hi, I wanted to check on the status of my e-commerce project. It has been a few days since our last communication and I would appreciate an update on the progress.',
    phone: '+1-555-0123',
    status: 'unread',
    is_important: true,
    created_at: '2024-10-06T10:30:00Z',
    updated_at: '2024-10-06T10:30:00Z'
  },
  {
    id: '2',
    user_email: 'sarah@example.com',
    user_name: 'Sarah Johnson',
    subject: 'Payment Method Question',
    message: 'Hello! I have a question about the payment methods available. Can I pay using cryptocurrency? Specifically, I would like to use USDT if possible.',
    status: 'read',
    is_important: false,
    created_at: '2024-10-05T14:20:00Z',
    updated_at: '2024-10-06T09:15:00Z'
  },
  {
    id: '3',
    user_email: 'mike@company.com',
    user_name: 'Mike Wilson',
    subject: 'Thank you for the completed project',
    message: 'Thank you so much for the amazing work on our website redesign! The team is very happy with the results. We will definitely recommend your services to others.',
    phone: '+1-555-0789',
    status: 'replied',
    is_important: false,
    admin_reply: 'Thank you for the kind words, Mike! We\'re delighted that you\'re happy with the website redesign. It was a pleasure working with your team. Please don\'t hesitate to reach out for any future projects!',
    replied_by_name: 'Admin',
    replied_at: '2024-10-04T16:45:00Z',
    created_at: '2024-10-04T15:30:00Z',
    updated_at: '2024-10-04T16:45:00Z'
  },
  {
    id: '4',
    user_email: 'alice@startup.com',
    user_name: 'Alice Brown',
    subject: 'New Project Proposal',
    message: 'Hi there! I am interested in getting a mobile app developed for my startup. Could we schedule a call to discuss the requirements and timeline?',
    phone: '+1-555-0456',
    status: 'unread',
    is_important: false,
    created_at: '2024-10-06T08:15:00Z',
    updated_at: '2024-10-06T08:15:00Z'
  }
]

export function AdminMessagesManager() {
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [filteredMessages, setFilteredMessages] = useState<Message[]>(mockMessages)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [importantFilter, setImportantFilter] = useState<string>('all')
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [replyText, setReplyText] = useState('')
  const [isReplyDialogOpen, setIsReplyDialogOpen] = useState(false)

  useEffect(() => {
    let filtered = messages

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(message => 
        message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        message.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        message.user_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        message.message.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(message => message.status === statusFilter)
    }

    // Important filter
    if (importantFilter !== 'all') {
      const isImportant = importantFilter === 'important'
      filtered = filtered.filter(message => message.is_important === isImportant)
    }

    // Sort by created_at (newest first)
    filtered = filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

    setFilteredMessages(filtered)
  }, [messages, searchTerm, statusFilter, importantFilter])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'unread': return <AlertCircle className="h-4 w-4 text-red-500" />
      case 'read': return <Clock className="h-4 w-4 text-yellow-500" />
      case 'replied': return <CheckCircle className="h-4 w-4 text-green-500" />
      default: return <MessageSquare className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'unread': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      case 'read': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'replied': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const toggleImportant = (messageId: string) => {
    setMessages(prev => prev.map(message => 
      message.id === messageId 
        ? { ...message, is_important: !message.is_important }
        : message
    ))
    toast.success('Message importance updated')
  }

  const markAsRead = (messageId: string) => {
    setMessages(prev => prev.map(message => 
      message.id === messageId && message.status === 'unread'
        ? { ...message, status: 'read' as const, updated_at: new Date().toISOString() }
        : message
    ))
  }

  const sendReply = () => {
    if (!selectedMessage || !replyText.trim()) {
      toast.error('Please enter a reply message')
      return
    }

    setMessages(prev => prev.map(message => 
      message.id === selectedMessage.id
        ? { 
            ...message, 
            status: 'replied' as const,
            admin_reply: replyText,
            replied_by_name: 'Admin',
            replied_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        : message
    ))

    setReplyText('')
    setIsReplyDialogOpen(false)
    setSelectedMessage(null)
    toast.success('Reply sent successfully!')
  }

  const deleteMessage = (messageId: string) => {
    setMessages(prev => prev.filter(message => message.id !== messageId))
    toast.success('Message deleted')
  }

  const getUnreadCount = () => filteredMessages.filter(m => m.status === 'unread').length
  const getImportantCount = () => filteredMessages.filter(m => m.is_important).length
  const getRepliedCount = () => filteredMessages.filter(m => m.status === 'replied').length

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Message Management</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage user messages and communications
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={() => setMessages(prev => prev.map(m => ({ ...m, status: 'read' as const })))}>
            <CheckCircle className="h-4 w-4 mr-2" />
            Mark All Read
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Messages</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{filteredMessages.length}</p>
              </div>
              <MessageSquare className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Unread</p>
                <p className="text-2xl font-bold text-red-600">{getUnreadCount()}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Important</p>
                <p className="text-2xl font-bold text-yellow-600">{getImportantCount()}</p>
              </div>
              <Star className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Replied</p>
                <p className="text-2xl font-bold text-green-600">{getRepliedCount()}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-3 text-gray-400" />
                <Input
                  placeholder="Search messages, users, or subjects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="unread">Unread</SelectItem>
                <SelectItem value="read">Read</SelectItem>
                <SelectItem value="replied">Replied</SelectItem>
              </SelectContent>
            </Select>

            <Select value={importantFilter} onValueChange={setImportantFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by importance" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Messages</SelectItem>
                <SelectItem value="important">Important Only</SelectItem>
                <SelectItem value="normal">Normal Messages</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Messages List */}
      <Card>
        <CardHeader>
          <CardTitle>Messages ({filteredMessages.length})</CardTitle>
          <CardDescription>
            All user messages with reply functionality and status management
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredMessages.map((message) => (
              <div 
                key={message.id} 
                className={`border rounded-lg p-4 transition-colors cursor-pointer ${
                  message.status === 'unread' 
                    ? 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/20' 
                    : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
                onClick={() => markAsRead(message.id)}
              >
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                  {/* Message Info */}
                  <div className="lg:col-span-2 space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white">{message.subject}</h3>
                          {message.is_important && (
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                          <div className="flex items-center space-x-1">
                            <User className="h-3 w-3" />
                            <span>{message.user_name}</span>
                          </div>
                          <span>{message.user_email}</span>
                          {message.phone && (
                            <span>{message.phone}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(message.status)}
                        <Badge className={getStatusColor(message.status)}>
                          {message.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
                      {message.message}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        <Calendar className="h-3 w-3 inline mr-1" />
                        {formatDate(message.created_at)}
                      </span>
                      {message.replied_at && (
                        <span className="text-xs text-green-600">
                          Replied: {formatDate(message.replied_at)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Admin Reply (if exists) */}
                  {message.admin_reply && (
                    <div className="lg:col-span-1 space-y-2">
                      <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400">Admin Reply:</h4>
                      <p className="text-sm bg-green-50 dark:bg-green-950/20 p-2 rounded border-l-2 border-green-500">
                        {message.admin_reply}
                      </p>
                      <p className="text-xs text-gray-500">by {message.replied_by_name}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-col space-y-2">
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleImportant(message.id)
                        }}
                        className="flex-1"
                      >
                        {message.is_important ? (
                          <StarOff className="h-3 w-3" />
                        ) : (
                          <Star className="h-3 w-3" />
                        )}
                      </Button>
                      
                      <Dialog open={isReplyDialogOpen && selectedMessage?.id === message.id} onOpenChange={setIsReplyDialogOpen}>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1"
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedMessage(message)
                              setIsReplyDialogOpen(true)
                            }}
                            disabled={message.status === 'replied'}
                          >
                            <Reply className="h-3 w-3" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Reply to Message</DialogTitle>
                            <DialogDescription>
                              Send a reply to {message.user_name} ({message.user_email})
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="original-message">Original Message</Label>
                              <div className="mt-1 p-3 bg-gray-100 dark:bg-gray-800 rounded text-sm">
                                <strong>{message.subject}</strong>
                                <p className="mt-1 text-gray-700 dark:text-gray-300">{message.message}</p>
                              </div>
                            </div>
                            
                            <div>
                              <Label htmlFor="reply">Your Reply</Label>
                              <Textarea
                                id="reply"
                                value={replyText}
                                onChange={(e) => setReplyText(e.target.value)}
                                placeholder="Type your reply here..."
                                rows={5}
                                className="mt-1"
                              />
                            </div>
                          </div>

                          <DialogFooter>
                            <Button variant="outline" onClick={() => setIsReplyDialogOpen(false)}>
                              Cancel
                            </Button>
                            <Button onClick={sendReply}>
                              <Send className="h-4 w-4 mr-2" />
                              Send Reply
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          deleteMessage(message.id)
                        }}
                        className="flex-1 text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {filteredMessages.length === 0 && (
              <div className="text-center py-12">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No messages found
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