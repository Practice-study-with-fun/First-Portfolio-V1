"use client"
import * as React from "react"
import Link from "next/link"
import { SignOutButton } from "@/components/sign-out-button"

interface ProfileHeaderClientProps {
  userName: string;
  userEmail: string;
  userImage: string | null;
  userRole: string;
}

export function ProfileHeaderClient({ 
  userName, 
  userEmail, 
  userImage,
  userRole
}: ProfileHeaderClientProps) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl animate-scale-in">
      {/* Header */}
      <div className="text-center mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-xl font-bold text-custom-white mb-1">Profile Information</h2>
        <p className="text-gray-400 text-xs sm:text-sm">Your account details and settings</p>
      </div>

      {/* User Avatar */}
      <div className="flex justify-center mb-4 sm:mb-6">
        {userImage ? (
          <div className="relative">
            <img
              src={userImage}
              alt="User Avatar"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-3 sm:border-4 border-indigo-400 shadow-lg transition-transform duration-300 hover:scale-110"
            />
            <div className="absolute -bottom-1 sm:-bottom-2 -right-1 sm:-right-2 w-6 h-6 sm:w-8 sm:h-8 bg-green-400 border-2 border-gray-800 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-600 rounded-full animate-pulse"></div>
            </div>
          </div>
        ) : (
          <div className="relative">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-indigo-400 to-purple-400 text-gray-900 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-110">
              <span className="uppercase text-lg sm:text-2xl font-bold">
                {userName?.slice(0, 2) || 'U'}
              </span>
            </div>
            <div className="absolute -bottom-1 sm:-bottom-2 -right-1 sm:-right-2 w-6 h-6 sm:w-8 sm:h-8 bg-green-400 border-2 border-gray-800 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-600 rounded-full animate-pulse"></div>
            </div>
          </div>
        )}
      </div>

      {/* User Info */}
      <div className="text-center space-y-1 sm:space-y-2 mb-4 sm:mb-6">
        <h3 className="text-base sm:text-lg font-semibold text-custom-white truncate px-2">
          {userName || 'Unknown User'}
        </h3>
        <p className="text-xs sm:text-sm text-gray-400 break-all px-2">{userEmail}</p>
        {userRole && (
          <span className={`inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs font-medium mx-auto ${
            userRole === 'ADMIN' 
              ? 'bg-red-900/30 text-red-400 border border-red-700'
              : userRole === 'FIRSTC'
              ? 'bg-blue-900/30 text-blue-400 border border-blue-700'
              : userRole === 'SECONDC'
              ? 'bg-green-900/30 text-green-400 border border-green-700'
              : userRole === 'THIRDC'
              ? 'bg-yellow-900/30 text-yellow-400 border border-yellow-700'
              : 'bg-gray-700 text-gray-300 border border-gray-600'
          }`}>
            <span className="hidden xs:inline">
              {userRole === 'FIRSTC' ? 'First Class' :
               userRole === 'SECONDC' ? 'Second Class' :
               userRole === 'THIRDC' ? 'Third Class' :
               userRole}
            </span>
            <span className="xs:hidden">
              {userRole === 'FIRSTC' ? '1st' :
               userRole === 'SECONDC' ? '2nd' :
               userRole === 'THIRDC' ? '3rd' :
               userRole}
            </span>
          </span>
        )}
      </div>

      {/* Admin Dashboard Link */}
      {userRole === "ADMIN" && (
        <div className="border-t border-gray-700 pt-3 sm:pt-4">
          <Link 
            href="/admin/dashboard" 
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-400 hover:bg-indigo-300 text-gray-900 text-xs sm:text-sm font-medium shadow-md px-3 sm:px-4 py-2 transition-all duration-200 hover:scale-105 hover:shadow-lg"
          >
            <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            <span className="hidden xs:inline">Admin Dashboard</span>
            <span className="xs:hidden">Dashboard</span>
          </Link>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-gray-700">
        <div className="text-center">
          <div className="text-base sm:text-lg font-bold text-indigo-400">12</div>
          <div className="text-xs text-gray-400">Projects</div>
        </div>
        <div className="text-center">
          <div className="text-base sm:text-lg font-bold text-green-400">8</div>
          <div className="text-xs text-gray-400">Completed</div>
        </div>
        <div className="text-center">
          <div className="text-base sm:text-lg font-bold text-yellow-400">4.9</div>
          <div className="text-xs text-gray-400">Rating</div>
        </div>
      </div>

      {/* Logout Button */}
      <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-gray-700">
        <SignOutButton />
      </div>
    </div>
  );
}