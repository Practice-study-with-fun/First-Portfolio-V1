'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  Search,
  Star,
  StarOff,
  TrendingUp,
  MessageSquare,
  Calendar,
  User,
  Eye,
  EyeOff,
  Trash2,
  Reply,
  Flag,
  CheckCircle,
  XCircle,
  AlertTriangle,
  BarChart3,
  Filter
} from 'lucide-react'
import { toast } from 'sonner'

interface Rating {
  id: string
  projectId: string
  projectTitle: string
  userId: string
  userName: string
  userEmail: string
  rating: number
  review?: string
  createdAt: Date
  updatedAt: Date
  isVisible: boolean
  isFlagged: boolean
  flagReason?: string
  adminResponse?: string
  adminResponseAt?: Date
  adminResponseBy?: string
}

// Mock data - replace with actual API calls
const mockRatings: Rating[] = [
  {
    id: '1',
    projectId: 'proj-1',
    projectTitle: 'E-commerce Website',
    userId: 'user-1',
    userName: 'John Smith',
    userEmail: 'john@example.com',
    rating: 5,
    review: 'Absolutely fantastic work! The website exceeded my expectations. Great attention to detail and excellent communication throughout.',
    createdAt: new Date('2024-10-01'),
    updatedAt: new Date('2024-10-01'),
    isVisible: true,
    isFlagged: false
  },
  {
    id: '2',
    projectId: 'proj-2',
    projectTitle: 'Mobile App Development',
    userId: 'user-2',
    userName: 'Sarah Johnson',
    userEmail: 'sarah@example.com',
    rating: 4,
    review: 'Very professional service. The app works great and was delivered on time. Minor issues with the initial design but were quickly resolved.',
    createdAt: new Date('2024-09-28'),
    updatedAt: new Date('2024-09-28'),
    isVisible: true,
    isFlagged: false
  },
  {
    id: '3',
    projectId: 'proj-3',
    projectTitle: 'Brand Identity Design',
    userId: 'user-3',
    userName: 'Mike Wilson',
    userEmail: 'mike@company.com',
    rating: 2,
    review: 'The work was okay but not what I expected. Communication could have been better and deadlines were missed.',
    createdAt: new Date('2024-09-25'),
    updatedAt: new Date('2024-10-05'),
    isVisible: false,
    isFlagged: true,
    flagReason: 'Disputed review - client had unrealistic expectations',
    adminResponse: 'Thank you for your feedback. We have reached out to address your concerns and improve our communication process.',
    adminResponseAt: new Date('2024-10-05'),
    adminResponseBy: 'Admin'
  },
  {
    id: '4',
    projectId: 'proj-4',
    projectTitle: 'Website Redesign',
    userId: 'user-4',
    userName: 'Alice Brown',
    userEmail: 'alice@startup.com',
    rating: 5,
    review: 'Outstanding work! The new design has significantly improved our conversion rates. Highly recommend!',
    createdAt: new Date('2024-10-03'),
    updatedAt: new Date('2024-10-03'),
    isVisible: true,
    isFlagged: false
  },
  {
    id: '5',
    projectId: 'proj-5',
    projectTitle: 'API Development',
    userId: 'user-5',
    userName: 'David Chen',
    userEmail: 'david@tech.com',
    rating: 4,
    review: 'Solid technical work. API is well-documented and performs as expected. Would work with again.',
    createdAt: new Date('2024-09-30'),
    updatedAt: new Date('2024-09-30'),
    isVisible: true,
    isFlagged: false
  },
  {
    id: '6',
    projectId: 'proj-6',
    projectTitle: 'Logo Design',
    userId: 'user-6',
    userName: 'Emma Davis',
    userEmail: 'emma@creative.com',
    rating: 1,
    review: 'Very disappointing. The logo was nothing like what was discussed. Poor communication and multiple revisions needed.',
    createdAt: new Date('2024-09-20'),
    updatedAt: new Date('2024-09-20'),
    isVisible: true,
    isFlagged: true,
    flagReason: 'Review under investigation - potential competitor'
  }
]

export function AdminRatingsManager() {
  const [ratings, setRatings] = useState<Rating[]>(mockRatings)
  const [filteredRatings, setFilteredRatings] = useState<Rating[]>(mockRatings)
  const [searchTerm, setSearchTerm] = useState('')
  const [ratingFilter, setRatingFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedRating, setSelectedRating] = useState<Rating | null>(null)
  const [isResponseDialogOpen, setIsResponseDialogOpen] = useState(false)
  const [adminResponse, setAdminResponse] = useState('')
  const [flagReason, setFlagReason] = useState('')

  useEffect(() => {
    let filtered = ratings

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(rating => 
        rating.projectTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rating.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rating.review?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Rating filter
    if (ratingFilter !== 'all') {
      if (ratingFilter === '5') {
        filtered = filtered.filter(rating => rating.rating === 5)
      } else if (ratingFilter === '4-5') {
        filtered = filtered.filter(rating => rating.rating >= 4)
      } else if (ratingFilter === '3') {
        filtered = filtered.filter(rating => rating.rating === 3)
      } else if (ratingFilter === '1-2') {
        filtered = filtered.filter(rating => rating.rating <= 2)
      }
    }

    // Status filter
    if (statusFilter !== 'all') {
      if (statusFilter === 'visible') {
        filtered = filtered.filter(rating => rating.isVisible)
      } else if (statusFilter === 'hidden') {
        filtered = filtered.filter(rating => !rating.isVisible)
      } else if (statusFilter === 'flagged') {
        filtered = filtered.filter(rating => rating.isFlagged)
      } else if (statusFilter === 'responded') {
        filtered = filtered.filter(rating => rating.adminResponse)
      }
    }

    // Sort by creation date (newest first)
    filtered = filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    setFilteredRatings(filtered)
  }, [ratings, searchTerm, ratingFilter, statusFilter])

  const renderStars = (rating: number, size: 'sm' | 'lg' = 'sm') => {
    const starSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'
    return (
      <div className="flex items-center space-x-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${starSize} ${
              star <= rating
                ? 'text-yellow-400 fill-current'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    )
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

  const toggleVisibility = (ratingId: string) => {
    setRatings(prev => prev.map(rating => 
      rating.id === ratingId 
        ? { ...rating, isVisible: !rating.isVisible, updatedAt: new Date() }
        : rating
    ))
    toast.success('Rating visibility updated')
  }

  const flagRating = (ratingId: string, reason: string) => {
    setRatings(prev => prev.map(rating => 
      rating.id === ratingId 
        ? { 
            ...rating, 
            isFlagged: true, 
            flagReason: reason,
            updatedAt: new Date() 
          }
        : rating
    ))
    toast.success('Rating flagged successfully')
  }

  const unflagRating = (ratingId: string) => {
    setRatings(prev => prev.map(rating => 
      rating.id === ratingId 
        ? { 
            ...rating, 
            isFlagged: false, 
            flagReason: undefined,
            updatedAt: new Date() 
          }
        : rating
    ))
    toast.success('Rating unflagged successfully')
  }

  const addAdminResponse = (ratingId: string, response: string) => {
    setRatings(prev => prev.map(rating => 
      rating.id === ratingId 
        ? { 
            ...rating, 
            adminResponse: response,
            adminResponseAt: new Date(),
            adminResponseBy: 'Admin',
            updatedAt: new Date() 
          }
        : rating
    ))
    toast.success('Admin response added successfully')
    setAdminResponse('')
    setIsResponseDialogOpen(false)
  }

  const deleteRating = (ratingId: string) => {
    setRatings(prev => prev.filter(rating => rating.id !== ratingId))
    toast.success('Rating deleted successfully')
  }

  const getAverageRating = () => {
    if (filteredRatings.length === 0) return 0
    return filteredRatings.reduce((sum, rating) => sum + rating.rating, 0) / filteredRatings.length
  }

  const getTotalRatings = () => filteredRatings.length
  const getFlaggedCount = () => filteredRatings.filter(r => r.isFlagged).length
  const getPositiveReviews = () => filteredRatings.filter(r => r.rating >= 4).length

  const getRatingColor = (rating: number) => {
    if (rating >= 4) return 'text-green-600'
    if (rating === 3) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Ratings & Reviews</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage customer feedback and ratings for your projects
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <BarChart3 className="h-4 w-4 mr-2" />
            Analytics
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Average Rating</p>
                <div className="flex items-center space-x-2">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {getAverageRating().toFixed(1)}
                  </p>
                  {renderStars(Math.round(getAverageRating()))}
                </div>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Reviews</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{getTotalRatings()}</p>
              </div>
              <MessageSquare className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Positive Reviews</p>
                <p className="text-2xl font-bold text-green-600">{getPositiveReviews()}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Flagged</p>
                <p className="text-2xl font-bold text-red-600">{getFlaggedCount()}</p>
              </div>
              <Flag className="h-8 w-8 text-red-500" />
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
                  placeholder="Search by project, user, or review content..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={ratingFilter} onValueChange={setRatingFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by rating" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Ratings</SelectItem>
                <SelectItem value="5">5 Stars</SelectItem>
                <SelectItem value="4-5">4+ Stars</SelectItem>
                <SelectItem value="3">3 Stars</SelectItem>
                <SelectItem value="1-2">1-2 Stars</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="visible">Visible</SelectItem>
                <SelectItem value="hidden">Hidden</SelectItem>
                <SelectItem value="flagged">Flagged</SelectItem>
                <SelectItem value="responded">Admin Responded</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Ratings List */}
      <Card>
        <CardHeader>
          <CardTitle>Reviews & Ratings ({filteredRatings.length})</CardTitle>
          <CardDescription>
            Manage customer feedback and respond to reviews
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {filteredRatings.map((rating) => (
              <div 
                key={rating.id} 
                className={`border rounded-lg p-6 space-y-4 ${
                  rating.isFlagged 
                    ? 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20' 
                    : 'border-gray-200 dark:border-gray-700'
                } hover:shadow-sm transition-shadow`}
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                      <span className="text-sm text-white font-medium">
                        {rating.userName.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {rating.userName}
                        </h3>
                        <div className="flex items-center space-x-2">
                          {renderStars(rating.rating)}
                          <span className={`font-semibold ${getRatingColor(rating.rating)}`}>
                            {rating.rating}/5
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {rating.projectTitle} • {formatDate(rating.createdAt)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {rating.isFlagged && (
                      <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">
                        <Flag className="h-3 w-3 mr-1" />
                        Flagged
                      </Badge>
                    )}
                    {!rating.isVisible && (
                      <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300">
                        <EyeOff className="h-3 w-3 mr-1" />
                        Hidden
                      </Badge>
                    )}
                    {rating.adminResponse && (
                      <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                        <Reply className="h-3 w-3 mr-1" />
                        Responded
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Review Content */}
                {rating.review && (
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      &quot;{rating.review}&quot;
                    </p>
                  </div>
                )}

                {/* Flag Reason */}
                {rating.isFlagged && rating.flagReason && (
                  <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg p-3">
                    <div className="flex items-center space-x-2 text-red-700 dark:text-red-300">
                      <AlertTriangle className="h-4 w-4" />
                      <span className="font-medium">Flag Reason:</span>
                    </div>
                    <p className="text-red-600 dark:text-red-400 mt-1">{rating.flagReason}</p>
                  </div>
                )}

                {/* Admin Response */}
                {rating.adminResponse && (
                  <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2 text-blue-700 dark:text-blue-300">
                        <Reply className="h-4 w-4" />
                        <span className="font-medium">Admin Response</span>
                      </div>
                      {rating.adminResponseAt && (
                        <span className="text-sm text-blue-600 dark:text-blue-400">
                          {formatDateTime(rating.adminResponseAt)}
                        </span>
                      )}
                    </div>
                    <p className="text-blue-800 dark:text-blue-200">{rating.adminResponse}</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                    <User className="h-4 w-4" />
                    <span>{rating.userEmail}</span>
                    <Calendar className="h-4 w-4 ml-4" />
                    <span>Updated {formatDate(rating.updatedAt)}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleVisibility(rating.id)}
                    >
                      {rating.isVisible ? <EyeOff className="h-3 w-3 mr-2" /> : <Eye className="h-3 w-3 mr-2" />}
                      {rating.isVisible ? 'Hide' : 'Show'}
                    </Button>
                    
                    {rating.isFlagged ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => unflagRating(rating.id)}
                        className="text-green-600"
                      >
                        <CheckCircle className="h-3 w-3 mr-2" />
                        Unflag
                      </Button>
                    ) : (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="text-red-600">
                            <Flag className="h-3 w-3 mr-2" />
                            Flag
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Flag Review</DialogTitle>
                            <DialogDescription>
                              Flag this review for inappropriate content or policy violations
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="flag-reason">Reason for flagging</Label>
                              <Textarea
                                id="flag-reason"
                                value={flagReason}
                                onChange={(e) => setFlagReason(e.target.value)}
                                placeholder="Enter reason for flagging this review..."
                                className="mt-1"
                              />
                            </div>
                          </div>

                          <DialogFooter>
                            <Button variant="outline" onClick={() => setFlagReason('')}>
                              Cancel
                            </Button>
                            <Button 
                              variant="destructive"
                              onClick={() => {
                                flagRating(rating.id, flagReason)
                                setFlagReason('')
                              }}
                              disabled={!flagReason.trim()}
                            >
                              Flag Review
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    )}
                    
                    <Dialog open={isResponseDialogOpen && selectedRating?.id === rating.id} onOpenChange={setIsResponseDialogOpen}>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedRating(rating)}
                        >
                          <Reply className="h-3 w-3 mr-2" />
                          Respond
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Respond to Review</DialogTitle>
                          <DialogDescription>
                            Add an admin response to {rating.userName}&apos;s review
                          </DialogDescription>
                        </DialogHeader>
                        
                        <div className="space-y-4">
                          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                            <div className="flex items-center space-x-2 mb-2">
                              {renderStars(rating.rating)}
                              <span className="font-medium">{rating.userName}</span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              &quot;{rating.review}&quot;
                            </p>
                          </div>
                          <div>
                            <Label htmlFor="admin-response">Admin Response</Label>
                            <Textarea
                              id="admin-response"
                              value={adminResponse}
                              onChange={(e) => setAdminResponse(e.target.value)}
                              placeholder="Write your response to this review..."
                              className="mt-1"
                              rows={4}
                            />
                          </div>
                        </div>

                        <DialogFooter>
                          <Button variant="outline" onClick={() => setIsResponseDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button 
                            onClick={() => addAdminResponse(rating.id, adminResponse)}
                            disabled={!adminResponse.trim()}
                          >
                            Send Response
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => deleteRating(rating.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            {filteredRatings.length === 0 && (
              <div className="text-center py-12">
                <Star className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No ratings found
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