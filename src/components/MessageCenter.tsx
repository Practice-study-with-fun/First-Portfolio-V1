'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Send, MessageSquare, Clock, CheckCircle, Reply, AlertCircle, User, Calendar } from 'lucide-react'
import { toast } from 'sonner'

interface MessageCenterProps {
  userEmail: string;
  userName: string;
}

interface Message {
  id: string;
  user_email: string;
  user_name: string;
  subject: string;
  message: string;
  phone?: string;
  status: 'unread' | 'read' | 'replied';
  is_important: boolean;
  admin_reply?: string;
  replied_by_name?: string;
  replied_at?: string;
  created_at: string;
  updated_at: string;
  is_replied: boolean;
}

interface NewMessage {
  user_email: string;
  user_name: string;
  subject: string;
  message: string;
  phone?: string;
}

export default function MessageCenter({ userEmail, userName }: MessageCenterProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [showNewMessage, setShowNewMessage] = useState(false)
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  
  const [newMessage, setNewMessage] = useState<NewMessage>({
    user_email: userEmail,
    user_name: userName,
    subject: '',
    message: '',
    phone: '',
  })

  useEffect(() => {
    fetchMessages()
  }, [userEmail])

  const fetchMessages = async () => {
    setIsLoading(true)
    try {
      // Simulate API call to fetch user messages
      const response = await fetch(`/api/messages/user-messages?user_email=${encodeURIComponent(userEmail)}`)
      if (response.ok) {
        const data = await response.json()
        setMessages(data)
      }
    } catch (error) {
      toast.error('Failed to fetch messages')
    } finally {
      setIsLoading(false)
    }
  }

  const sendMessage = async () => {
    if (!newMessage.subject.trim() || !newMessage.message.trim()) {
      toast.error('Please fill in subject and message')
      return
    }

    setIsSending(true)
    try {
      // Simulate API call to send message
      const response = await fetch('/api/messages/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newMessage),
      })

      if (response.ok) {
        toast.success('Message sent successfully!')
        setNewMessage({
          user_email: userEmail,
          user_name: userName,
          subject: '',
          message: '',
          phone: '',
        })
        setShowNewMessage(false)
        fetchMessages() // Refresh messages
      } else {
        toast.error('Failed to send message')
      }
    } catch (error) {
      toast.error('Failed to send message')
    } finally {
      setIsSending(false)
    }
  }

  const getStatusIcon = (status: string, isReplied: boolean) => {
    if (isReplied) {
      return <CheckCircle className="h-4 w-4 text-green-500" />
    }
    
    switch (status) {
      case 'unread':
        return <AlertCircle className="h-4 w-4 text-red-500" />
      case 'read':
        return <Clock className="h-4 w-4 text-yellow-500" />
      default:
        return <MessageSquare className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusText = (status: string, isReplied: boolean) => {
    if (isReplied) return 'Replied'
    
    switch (status) {
      case 'unread':
        return 'Sent'
      case 'read':
        return 'Read by Admin'
      case 'replied':
        return 'Replied'
      default:
        return 'Unknown'
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  if (showNewMessage) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Send className="h-5 w-5" />
            Send New Message
          </CardTitle>
          <CardDescription>
            Send a message to the admin team. We&apos;ll get back to you as soon as possible.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="user_name">Your Name</Label>
              <Input
                id="user_name"
                value={newMessage.user_name}
                onChange={(e) => setNewMessage(prev => ({ ...prev, user_name: e.target.value }))}
                placeholder="Enter your name"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone">Phone (Optional)</Label>
              <Input
                id="phone"
                value={newMessage.phone}
                onChange={(e) => setNewMessage(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject">Subject *</Label>
            <Input
              id="subject"
              value={newMessage.subject}
              onChange={(e) => setNewMessage(prev => ({ ...prev, subject: e.target.value }))}
              placeholder="Enter message subject"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message *</Label>
            <Textarea
              id="message"
              value={newMessage.message}
              onChange={(e) => setNewMessage(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Type your message here..."
              rows={6}
              required
            />
          </div>
        </CardContent>

        <CardFooter className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={() => setShowNewMessage(false)}
          >
            Cancel
          </Button>
          <Button 
            onClick={sendMessage}
            disabled={isSending}
          >
            {isSending ? 'Sending...' : 'Send Message'}
          </Button>
        </CardFooter>
      </Card>
    )
  }

  if (selectedMessage) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              {selectedMessage.subject}
            </CardTitle>
            <div className="flex items-center gap-2">
              {selectedMessage.is_important && (
                <Badge variant="destructive" className="text-xs">Important</Badge>
              )}
              <Badge variant={selectedMessage.is_replied ? 'default' : 'secondary'} className="text-xs">
                {getStatusText(selectedMessage.status, selectedMessage.is_replied)}
              </Badge>
            </div>
          </div>
          <CardDescription className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {formatDate(selectedMessage.created_at)}
            </span>
            {selectedMessage.phone && (
              <span>Phone: {selectedMessage.phone}</span>
            )}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Original Message */}
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-gray-600 dark:text-gray-400">Your Message:</h4>
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
              <p className="whitespace-pre-wrap">{selectedMessage.message}</p>
            </div>
          </div>

          {/* Admin Reply */}
          {selectedMessage.admin_reply && (
            <>
              <Separator />
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium text-sm text-gray-600 dark:text-gray-400">
                    Admin Reply:
                  </h4>
                  {selectedMessage.replied_by_name && (
                    <Badge variant="outline" className="text-xs">
                      by {selectedMessage.replied_by_name}
                    </Badge>
                  )}
                  {selectedMessage.replied_at && (
                    <span className="text-xs text-gray-500">
                      {formatDate(selectedMessage.replied_at)}
                    </span>
                  )}
                </div>
                <div className="p-4 bg-indigo-50 dark:bg-indigo-950 border-l-4 border-indigo-500 rounded-r-lg">
                  <p className="whitespace-pre-wrap">{selectedMessage.admin_reply}</p>
                </div>
              </div>
            </>
          )}
        </CardContent>

        <CardFooter>
          <Button 
            variant="outline" 
            onClick={() => setSelectedMessage(null)}
          >
            Back to Messages
          </Button>
        </CardFooter>
      </Card>
    )
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Message Center
              </CardTitle>
              <CardDescription>
                Send messages to the admin team and view your conversation history.
              </CardDescription>
            </div>
            <Button onClick={() => setShowNewMessage(true)}>
              <Send className="h-4 w-4 mr-2" />
              New Message
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin h-8 w-8 border-2 border-indigo-600 border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400">Loading messages...</p>
            </div>
          ) : messages.length === 0 ? (
            <div className="text-center py-8">
              <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No messages yet</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Send your first message to start a conversation with our team.
              </p>
              <Button onClick={() => setShowNewMessage(true)}>
                Send Message
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  onClick={() => setSelectedMessage(message)}
                  className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-gray-900 dark:text-white truncate">
                          {message.subject}
                        </h4>
                        {message.is_important && (
                          <Badge variant="destructive" className="text-xs">!</Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                        {message.message}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>{formatDate(message.created_at)}</span>
                        {message.is_replied && message.replied_at && (
                          <span>Replied: {formatDate(message.replied_at)}</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      {getStatusIcon(message.status, message.is_replied)}
                      <Badge 
                        variant={message.is_replied ? 'default' : 'secondary'}
                        className="text-xs whitespace-nowrap"
                      >
                        {getStatusText(message.status, message.is_replied)}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}