"use client"
import * as React from "react"
import { ChangePasswordForm } from "@/components/change-password-form";
import { UpdateUserForm } from "@/components/update-user-form";

interface ProfileFormsClientProps {
  userName: string;
  userImage: string | null;
}

export function ProfileFormsClient({ userName, userImage }: ProfileFormsClientProps) {
  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8">
      {/* Update User Form */}
      <div className="bg-gray-800 border border-gray-700 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-xl animate-scale-in">
        <div className="flex items-start sm:items-center space-x-3 mb-4 sm:mb-6">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-indigo-400 rounded-lg flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-custom-white leading-tight">Update Profile</h2>
            <p className="text-gray-400 text-xs sm:text-sm mt-1">Manage your personal information and profile picture</p>
          </div>
        </div>
        <UpdateUserForm
          name={userName || ""}
          image={userImage ?? ""}
        />
      </div>
      
      {/* Change Password Form */}
      <div className="bg-gray-800 border border-gray-700 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-xl animate-scale-in" style={{animationDelay: '100ms'}}>
        <div className="flex items-start sm:items-center space-x-3 mb-4 sm:mb-6">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-400 rounded-lg flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-custom-white leading-tight">Security Settings</h2>
            <p className="text-gray-400 text-xs sm:text-sm mt-1">Update your password and security preferences</p>
          </div>
        </div>
        <ChangePasswordForm />
      </div>
      
      {/* Account Stats Card */}
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-xl animate-scale-in" style={{animationDelay: '200ms'}}>
        <div className="flex items-start sm:items-center space-x-3 mb-4 sm:mb-6">
          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-400 rounded-lg flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-custom-white leading-tight">Account Activity</h2>
            <p className="text-gray-400 text-xs sm:text-sm mt-1">Overview of your account statistics and activity</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-gray-700/50 rounded-lg p-3 sm:p-4 text-center">
            <div className="text-lg sm:text-xl lg:text-2xl font-bold text-indigo-400 mb-1">15</div>
            <div className="text-xs sm:text-sm text-gray-400">Total Projects</div>
          </div>
          <div className="bg-gray-700/50 rounded-lg p-3 sm:p-4 text-center">
            <div className="text-lg sm:text-xl lg:text-2xl font-bold text-green-400 mb-1">12</div>
            <div className="text-xs sm:text-sm text-gray-400">Completed</div>
          </div>
          <div className="bg-gray-700/50 rounded-lg p-3 sm:p-4 text-center">
            <div className="text-lg sm:text-xl lg:text-2xl font-bold text-yellow-400 mb-1">3</div>
            <div className="text-xs sm:text-sm text-gray-400">In Progress</div>
          </div>
          <div className="bg-gray-700/50 rounded-lg p-3 sm:p-4 text-center">
            <div className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-400 mb-1">4.9</div>
            <div className="text-xs sm:text-sm text-gray-400">Avg Rating</div>
          </div>
        </div>
        
        <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-700">
          <h3 className="text-base sm:text-lg font-semibold text-custom-white mb-3 sm:mb-4">Recent Activity</h3>
          <div className="space-y-2 sm:space-y-3">
            <div className="flex items-start sm:items-center justify-between p-3 bg-gray-700/30 rounded-lg">
              <div className="flex items-start sm:items-center space-x-3 min-w-0 flex-1">
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-400 rounded-full flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs sm:text-sm font-medium text-custom-white">Project submitted</p>
                  <p className="text-xs text-gray-400 truncate">E-commerce Website</p>
                </div>
              </div>
              <span className="text-xs text-gray-500 ml-2 shrink-0">2 hours ago</span>
            </div>
            
            <div className="flex items-start sm:items-center justify-between p-3 bg-gray-700/30 rounded-lg">
              <div className="flex items-start sm:items-center space-x-3 min-w-0 flex-1">
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-green-400 rounded-full flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs sm:text-sm font-medium text-custom-white">Project completed</p>
                  <p className="text-xs text-gray-400 truncate">Mobile App Development</p>
                </div>
              </div>
              <span className="text-xs text-gray-500 ml-2 shrink-0">1 day ago</span>
            </div>
            
            <div className="flex items-start sm:items-center justify-between p-3 bg-gray-700/30 rounded-lg">
              <div className="flex items-start sm:items-center space-x-3 min-w-0 flex-1">
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-yellow-400 rounded-full flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs sm:text-sm font-medium text-custom-white">Review received</p>
                  <p className="text-xs text-gray-400 truncate">5 stars for Portfolio Website</p>
                </div>
              </div>
              <span className="text-xs text-gray-500 ml-2 shrink-0">3 days ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}