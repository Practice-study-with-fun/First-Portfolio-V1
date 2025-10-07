'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import ProjectSubmissionForm from '@/components/ProjectSubmissionForm'
import CryptoPayment from '@/components/CryptoPayment'
import MessageCenter from '@/components/MessageCenter'
import { FolderPlus, CreditCard, MessageSquare, Star, FileText } from 'lucide-react'
import { toast } from 'sonner'

interface ProjectFormData {
  client_name: string;
  email: string;
  phone: string;
  company?: string;
  title: string;
  description: string;
  requirements?: string;
  project_type?: string;
  estimated_duration: number;
  working_price: number;
  expected_completion_date: string;
  sample_file?: File;
  image1?: File;
  image2?: File;
}

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState('submit')
  const [showPayment, setShowPayment] = useState(false)
  const [projectData, setProjectData] = useState<ProjectFormData | null>(null)
  const [paymentAmount, setPaymentAmount] = useState(0)

  // Mock user data - in real app this would come from auth context
  const userEmail = 'user@example.com'
  const userName = 'John Doe'

  const handleProjectSubmit = (data: ProjectFormData) => {
    setProjectData(data)
    setPaymentAmount(data.working_price)
    setShowPayment(true)
    setActiveTab('payment')
    toast.success('Project submitted! Please proceed with payment.')
  }

  const handlePaymentSuccess = (transactionHash: string) => {
    toast.success(`Payment successful! Transaction: ${transactionHash.slice(0, 10)}...`)
    // In a real app, you would update the project status here
    setShowPayment(false)
    setActiveTab('messages')
  }

  const handlePaymentError = (error: string) => {
    toast.error(error)
  }

  return (
    <div className="min-h-screen bg-custom-dark">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-custom-white mb-4">
              Project Management Center
            </h1>
            <p className="text-lg text-gray-400">
              Submit projects, make payments, and communicate with our team
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="submit" className="flex items-center gap-2">
                <FolderPlus className="h-4 w-4" />
                Submit Project
              </TabsTrigger>
              <TabsTrigger value="payment" className="flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                Payment
              </TabsTrigger>
              <TabsTrigger value="messages" className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Messages
              </TabsTrigger>
              <TabsTrigger value="feedback" className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                Feedback
              </TabsTrigger>
            </TabsList>

            <TabsContent value="submit" className="space-y-6">
              <ProjectSubmissionForm 
                onSubmit={handleProjectSubmit}
                onPaymentRequired={setPaymentAmount}
              />
            </TabsContent>

            <TabsContent value="payment" className="space-y-6">
              {showPayment && projectData ? (
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Payment Required</CardTitle>
                      <CardDescription>
                        Complete payment for your project: {projectData.title}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h3 className="text-lg font-semibold">Project Details</h3>
                          <div className="space-y-2 text-sm">
                            <div><strong>Title:</strong> {projectData.title}</div>
                            <div><strong>Client:</strong> {projectData.client_name}</div>
                            <div><strong>Type:</strong> {projectData.project_type}</div>
                            <div><strong>Duration:</strong> {projectData.estimated_duration} days</div>
                            <div><strong>Amount:</strong> ${projectData.working_price}</div>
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
                <Card>
                  <CardHeader>
                    <CardTitle>No Payment Required</CardTitle>
                    <CardDescription>
                      Submit a project first to make a payment
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center py-8">
                    <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">
                      Once you submit a project, you&apos;ll be able to make payment here.
                    </p>
                    <Button 
                      onClick={() => setActiveTab('submit')}
                      className="mt-4"
                    >
                      Submit a Project
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="messages" className="space-y-6">
              <MessageCenter 
                userEmail={userEmail}
                userName={userName}
              />
            </TabsContent>

            <TabsContent value="feedback" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Project Feedback & Reviews</CardTitle>
                  <CardDescription>
                    Rate completed projects and leave reviews
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Star className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                      No Completed Projects
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      You can rate and review projects once they are completed and delivered.
                    </p>
                    <div className="space-y-4">
                      <div className="text-left max-w-md mx-auto space-y-2">
                        <h4 className="font-medium">How it works:</h4>
                        <ol className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                          <li>1. Submit your project</li>
                          <li>2. Make the payment</li>
                          <li>3. We develop your project</li>
                          <li>4. Project gets delivered</li>
                          <li>5. Rate and review your experience</li>
                        </ol>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <FolderPlus className="h-8 w-8 text-indigo-600" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">0</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Active Projects</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <FileText className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">0</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Completed</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">0</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Messages</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Star className="h-8 w-8 text-yellow-600" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">-</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Avg Rating</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}