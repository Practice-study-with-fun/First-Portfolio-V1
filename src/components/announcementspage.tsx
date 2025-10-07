'use client';
import useSWR from 'swr'
import React, { useState, useEffect } from 'react';
import { Calendar, Clock, AlertCircle, RefreshCw, Bell, ChevronRight, User, Hash, Link } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSession } from '@/lib/auth-client';

type Announcement = {
  id?: string | number;
  title?: string;
  subject?: string;
  content?: string;
  description?: string;
  message?: string;
  created_at?: string;
  createdAt?: string;
  updated_at?: string;
  updatedAt?: string;
  author?: string;
  priority?: string;
  urgent?: boolean;
};

const AnnouncementsPage: React.FC = () => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedCards, setExpandedCards] = useState<Set<string | number>>(new Set());
  
  // Use client-side session hook
  const { data: session } = useSession();

  const fetchAnnouncements = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://127.0.0.1:8000/api/announcements/', {
        method: 'GET'
      });
      const data = await response.json();
      setAnnouncements(data);
      console.log('Fetch response:', response);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError(errorMessage);
      console.error('Error fetching announcements:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const toggleCard = (id: string | number | undefined) => {
    if (!id) return;
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedCards(newExpanded);
  };

  const getAnnouncementPriority = (announcement: Announcement) => {
    if (announcement.priority === 'high' || announcement.urgent) {
      return 'high';
    } else if (announcement.priority === 'medium') {
      return 'medium';
    }
    return 'normal';
  };

  const getPriorityStyles = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-gradient-to-r from-red-500 to-pink-500';
      case 'medium':
        return 'bg-gradient-to-r from-yellow-500 to-orange-500';
      default:
        return 'bg-gradient-to-r from-blue-500 to-indigo-500';
    }
  };

  const getPriorityBadgeStyles = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  };

  const formatDateTime = (dateString?: string) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-blue-200 rounded-full animate-ping"></div>
              </div>
              <RefreshCw className="relative w-12 h-12 animate-spin text-blue-600" />
              <div className="space-y-4 pt-4 border-t border-gray-200">
            
          </div>
            </div>
            <span className="mt-6 text-lg font-medium text-gray-700 animate-pulse">
              Loading announcements...
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-red-500 to-pink-500 p-1">
              <div className="bg-white p-6">
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-red-100 rounded-full">
                    <AlertCircle className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="ml-4 text-xl font-bold text-gray-900">
                    Connection Error
                  </h3>
                </div>
                <p className="text-gray-600 mb-6">{error}</p>
                <button
                  onClick={fetchAnnouncements}
                  className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-medium rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  <RefreshCw className="inline-block w-4 h-4 mr-2" />
                  Try Again
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-6 sm:py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 lg:mb-12">
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg">
                  <Bell className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text ">
                    Announcements
                  </h1>
                  <p className="text-sm sm:text-base text-gray-600 mt-1">
                    {announcements.length} {announcements.length === 1 ? 'update' : 'updates'} available
                  </p>
                </div>
              </div>
              <button
                onClick={fetchAnnouncements}
                className="flex items-center justify-center px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 font-medium"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </button>
            </div>
          </div>
        </div>

        {/* Announcements Grid */}
        {announcements.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="p-6 bg-gray-100 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <AlertCircle className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                No Announcements Yet
              </h3>
              <p className="text-gray-600 leading-relaxed">
                There are no announcements to display at this time. Check back later for updates.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {announcements.map((announcement, index) => {
              const priority = getAnnouncementPriority(announcement);
              const isExpanded = expandedCards.has(announcement.id || index);
              const content = announcement.content || announcement.description || announcement.message || 'No content available';
              const truncatedContent = content.length > 150 && !isExpanded ? content.substring(0, 150) + '...' : content;
              
              return (
                <div
                  key={announcement.id || index}
                  className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
                >
                  {/* Priority Indicator Bar */}
                  <div className={`h-1 ${getPriorityStyles(priority)}`}></div>
                  
                  <div className="p-5 sm:p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1 pr-3">
                        <div className="flex items-center gap-2 mb-2">
                          {announcement.id && (
                            <span className="flex items-center text-xs text-gray-500">
                              <Hash className="w-3 h-3 mr-1" />
                              {announcement.id}
                            </span>
                          )}
                          {priority === 'high' && (
                            <span className="animate-pulse px-3 py-1 text-xs font-bold bg-red-100 text-red-700 rounded-full border border-red-200">
                              URGENT
                            </span>
                          )}
                          {priority === 'medium' && (
                            <span className="px-3 py-1 text-xs font-bold bg-yellow-100 text-yellow-700 rounded-full border border-yellow-200">
                              IMPORTANT
                            </span>
                          )}
                        </div>
                        <h2 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {announcement.title || announcement.subject || 'Announcement'}
                        </h2>
                      </div>
                      <button
                        onClick={() => toggleCard(announcement.id || index)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <ChevronRight 
                          className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                            isExpanded ? 'rotate-90' : ''
                          }`}
                        />
                      </button>
                    </div>

                    {/* Content */}
                    <div className="mb-4">
                      <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                        {truncatedContent}
                      </p>
                      {content.length > 150 && !isExpanded && (
                        <button
                          onClick={() => toggleCard(announcement.id || index)}
                          className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
                        >
                          Read more →
                        </button>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="pt-4 border-t border-gray-100">
                      <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-500">
                        {announcement.author && (
                          <div className="flex items-center">
                            <User className="w-4 h-4 mr-1.5 text-gray-400" />
                            <span className="font-medium">{announcement.author}</span>
                          </div>
                        )}
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1.5 text-gray-400" />
                          <span>{formatDateTime(announcement.created_at || announcement.createdAt)}</span>
                        </div>
                        {(announcement.updated_at || announcement.updatedAt) && 
                         (announcement.updated_at !== announcement.created_at) && (
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1.5 text-gray-400" />
                            <span>Updated {formatDateTime(announcement.updated_at || announcement.updatedAt)}</span>
                          </div>
                        )}

                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnnouncementsPage;