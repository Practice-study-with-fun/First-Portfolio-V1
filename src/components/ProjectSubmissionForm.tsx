'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Upload, Calendar, DollarSign, User, Mail, Phone, Building } from 'lucide-react'
import { toast } from 'sonner'

interface ProjectSubmissionFormProps {
  onSubmit?: (projectData: ProjectFormData) => void;
  onPaymentRequired?: (amount: number) => void;
}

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

const PROJECT_TYPES = [
  'Website Development',
  'Mobile App Development',
  'E-commerce Platform',
  'CMS Development',
  'API Development',
  'Database Design',
  'UI/UX Design',
  'Logo Design',
  'Branding',
  'Digital Marketing',
  'SEO Optimization',
  'Other'
]

export default function ProjectSubmissionForm({ onSubmit, onPaymentRequired }: ProjectSubmissionFormProps) {
  const [formData, setFormData] = useState<ProjectFormData>({
    client_name: '',
    email: '',
    phone: '',
    company: '',
    title: '',
    description: '',
    requirements: '',
    project_type: '',
    estimated_duration: 7,
    working_price: 500,
    expected_completion_date: '',
  })

  const [files, setFiles] = useState<{
    sample_file?: File;
    image1?: File;
    image2?: File;
  }>({})

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)

  const handleInputChange = (field: keyof ProjectFormData, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleFileChange = (field: 'sample_file' | 'image1' | 'image2', file: File) => {
    setFiles(prev => ({
      ...prev,
      [field]: file
    }))
  }

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(formData.client_name && formData.email && formData.phone)
      case 2:
        return !!(formData.title && formData.description && formData.project_type)
      case 3:
        return !!(formData.estimated_duration && formData.working_price && formData.expected_completion_date)
      default:
        return true
    }
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4))
    } else {
      toast.error('Please fill in all required fields')
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const submitProject = async () => {
    if (!validateStep(3)) {
      toast.error('Please fill in all required fields')
      return
    }

    setIsSubmitting(true)
    
    try {
      const projectData = {
        ...formData,
        ...files
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast.success('Project submitted successfully!')
      onSubmit?.(projectData)
      
      // Trigger payment flow
      onPaymentRequired?.(formData.working_price)
      
    } catch (error) {
      toast.error('Failed to submit project. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">Submit Your Project</CardTitle>
        <CardDescription>
          Tell us about your project and we&apos;ll get back to you with a detailed proposal.
        </CardDescription>
        
        {/* Progress Indicator */}
        <div className="flex items-center justify-between mt-4">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                step <= currentStep
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}>
                {step}
              </div>
              {step < 4 && (
                <div className={`w-16 h-1 mx-2 transition-colors ${
                  step < currentStep ? 'bg-indigo-600' : 'bg-gray-200 dark:bg-gray-700'
                }`} />
              )}
            </div>
          ))}
        </div>
        
        <div className="text-sm text-gray-600 dark:text-gray-400 text-center mt-2">
          {currentStep === 1 && 'Personal Information'}
          {currentStep === 2 && 'Project Details'}
          {currentStep === 3 && 'Timeline & Budget'}
          {currentStep === 4 && 'Review & Submit'}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Step 1: Personal Information */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="client_name" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Full Name *
                </Label>
                <Input
                  id="client_name"
                  value={formData.client_name}
                  onChange={(e) => handleInputChange('client_name', e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="Enter your phone number"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="company" className="flex items-center gap-2">
                  <Building className="h-4 w-4" />
                  Company (Optional)
                </Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  placeholder="Enter your company name"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Project Details */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Project Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Enter your project title"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="project_type">Project Type *</Label>
              <Select
                value={formData.project_type}
                onValueChange={(value) => handleInputChange('project_type', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select project type" />
                </SelectTrigger>
                <SelectContent>
                  {PROJECT_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Project Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe your project in detail..."
                rows={4}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="requirements">Specific Requirements</Label>
              <Textarea
                id="requirements"
                value={formData.requirements}
                onChange={(e) => handleInputChange('requirements', e.target.value)}
                placeholder="Any specific requirements, technologies, or features..."
                rows={3}
              />
            </div>

            {/* File Uploads */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sample_file">Requirements Document</Label>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 text-center">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <Input
                    id="sample_file"
                    type="file"
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={(e) => e.target.files?.[0] && handleFileChange('sample_file', e.target.files[0])}
                    className="hidden"
                  />
                  <Label htmlFor="sample_file" className="cursor-pointer text-sm text-gray-600 dark:text-gray-400">
                    {files.sample_file ? files.sample_file.name : 'Click to upload'}
                  </Label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image1">Reference Image 1</Label>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 text-center">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <Input
                    id="image1"
                    type="file"
                    accept="image/*"
                    onChange={(e) => e.target.files?.[0] && handleFileChange('image1', e.target.files[0])}
                    className="hidden"
                  />
                  <Label htmlFor="image1" className="cursor-pointer text-sm text-gray-600 dark:text-gray-400">
                    {files.image1 ? files.image1.name : 'Click to upload'}
                  </Label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image2">Reference Image 2</Label>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 text-center">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <Input
                    id="image2"
                    type="file"
                    accept="image/*"
                    onChange={(e) => e.target.files?.[0] && handleFileChange('image2', e.target.files[0])}
                    className="hidden"
                  />
                  <Label htmlFor="image2" className="cursor-pointer text-sm text-gray-600 dark:text-gray-400">
                    {files.image2 ? files.image2.name : 'Click to upload'}
                  </Label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Timeline & Budget */}
        {currentStep === 3 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="estimated_duration" className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Estimated Duration (days) *
                </Label>
                <Input
                  id="estimated_duration"
                  type="number"
                  min="1"
                  value={formData.estimated_duration}
                  onChange={(e) => handleInputChange('estimated_duration', parseInt(e.target.value))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="expected_completion_date">Expected Completion Date *</Label>
                <Input
                  id="expected_completion_date"
                  type="date"
                  value={formData.expected_completion_date}
                  onChange={(e) => handleInputChange('expected_completion_date', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="working_price" className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Budget (USD) *
              </Label>
              <Input
                id="working_price"
                type="number"
                min="50"
                step="50"
                value={formData.working_price}
                onChange={(e) => handleInputChange('working_price', parseFloat(e.target.value))}
                placeholder="Enter your budget in USD"
                required
              />
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Minimum budget is $50. This will be the final project cost.
              </p>
            </div>
          </div>
        )}

        {/* Step 4: Review & Submit */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">Project Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Client:</strong> {formData.client_name}
                </div>
                <div>
                  <strong>Email:</strong> {formData.email}
                </div>
                <div>
                  <strong>Project:</strong> {formData.title}
                </div>
                <div>
                  <strong>Type:</strong> {formData.project_type}
                </div>
                <div>
                  <strong>Duration:</strong> {formData.estimated_duration} days
                </div>
                <div>
                  <strong>Budget:</strong> ${formData.working_price}
                </div>
                <div className="md:col-span-2">
                  <strong>Description:</strong> {formData.description}
                </div>
              </div>
            </div>

            <div className="p-4 bg-indigo-50 dark:bg-indigo-950 rounded-lg">
              <h4 className="font-medium text-indigo-900 dark:text-indigo-100">What happens next?</h4>
              <ol className="mt-2 text-sm text-indigo-800 dark:text-indigo-200 space-y-1">
                <li>1. Your project will be reviewed by our team</li>
                <li>2. You&apos;ll receive a detailed proposal within 24 hours</li>
                <li>3. Once approved, you&apos;ll make the payment</li>
                <li>4. We&apos;ll start working on your project immediately</li>
              </ol>
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex justify-between">
        <div>
          {currentStep > 1 && (
            <Button variant="outline" onClick={prevStep}>
              Previous
            </Button>
          )}
        </div>
        <div>
          {currentStep < 4 ? (
            <Button onClick={nextStep}>
              Next
            </Button>
          ) : (
            <Button 
              onClick={submitProject}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Project'}
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  )
}