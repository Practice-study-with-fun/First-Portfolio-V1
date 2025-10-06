'use client'

import React from 'react'
import { AdminSidebar } from '@/components/admin/AdminSidebar'

export default function AdminDashboardLayout({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  return (
    <div className="flex h-screen bg-custom-dark">
      <AdminSidebar />
      <main className="flex-1 overflow-hidden">
        <div className="h-full overflow-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
