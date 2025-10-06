'use client'

import { UserOrdersManager } from "@/components/profile/UserOrdersManager";

interface OrdersPageClientProps {
  userEmail: string;
  userName: string;
}

export function OrdersPageClient({ userEmail, userName }: OrdersPageClientProps) {
  return (
    <div className="min-h-screen bg-custom-dark">
      <div className="w-full px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
        {/* Mobile Header Section */}
        <div className="mb-6 sm:mb-8 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-custom-white mb-1 sm:mb-2 leading-tight">
                My Orders
              </h1>
              <p className="text-sm sm:text-base text-gray-400 line-clamp-2">
                Track your project orders and manage submissions
              </p>
            </div>
            <button 
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-300 hover:text-white bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg transition-all duration-200 hover:scale-105 shrink-0 min-w-fit"
            >
              <span className="mr-1">←</span>
              <span className="hidden xs:inline">Back to Profile</span>
            </button>
          </div>
        </div>

        {/* Orders Manager */}
        <UserOrdersManager 
          userEmail={userEmail} 
          userName={userName} 
        />
      </div>
    </div>
  );
}
