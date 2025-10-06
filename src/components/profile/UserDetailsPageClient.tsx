'use client'

import { ProfileFormsClient } from "@/components/pagecomponets/Profileforms";
import { ProfileHeaderClient } from "@/components/pagecomponets/Profileheader";

interface UserDetailsPageClientProps {
  userName: string;
  userEmail: string;
  userImage: string | null;
  userRole: string;
}

export function UserDetailsPageClient({ 
  userName, 
  userEmail, 
  userImage, 
  userRole 
}: UserDetailsPageClientProps) {
  return (
    <div className="min-h-screen bg-custom-dark">
      <div className="w-full px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
        {/* Mobile Header Section */}
        <div className="mb-6 sm:mb-8 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-custom-white mb-1 sm:mb-2 leading-tight">
                Profile Settings
              </h1>
              <p className="text-sm sm:text-base text-gray-400 line-clamp-2">
                Manage your personal information and account preferences
              </p>
            </div>
            <button 
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-300 hover:text-white bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg transition-all duration-200 hover:scale-105 shrink-0 min-w-fit"
            >
              <span className="mr-1">←</span>
              <span className="hidden xs:inline">Back</span>
            </button>
          </div>
        </div>

        {/* Mobile-First Responsive Grid */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
          {/* Profile Info - Mobile: Full Width, Desktop: Sidebar */}
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-8 animate-slide-in">
              <ProfileHeaderClient 
                userName={userName} 
                userEmail={userEmail} 
                userImage={userImage}
                userRole={userRole}
              />
            </div>
          </div>
          
          {/* Forms & Data - Mobile: Full Width, Desktop: Main Content */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-4 sm:space-y-6 lg:space-y-8 animate-slide-in" style={{animationDelay: '200ms'}}>
            <ProfileFormsClient 
              userName={userName} 
              userImage={userImage} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
