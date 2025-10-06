import { AdminDashboardOverview } from '@/components/admin/AdminDashboardOverview'
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

type UserRole = "USER" | "ADMIN" | "FIRSTC" | "SECONDC" | "THIRDC";

export default async function AdminDashboardPage() {
  const headersList = await headers();

  const session = await auth.api.getSession({
    headers: headersList,
  });

  if (!session) redirect("/auth/login");

  if (session.user.role !== "ADMIN") {
    return (
      <div className="px-8 py-16 container mx-auto max-w-screen-lg space-y-8">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-red-600">Access Denied</h1>
          <p className="text-gray-600 dark:text-gray-400">
            You don't have permission to access this page.
          </p>
        </div>
      </div>
    );
  }

  // Fetch dashboard data
  const [users, mockProjects, mockMessages] = await Promise.all([
    prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        role: true,
        emailVerified: true,
      },
    }),
    // Mock project data - replace with actual API calls
    Promise.resolve([
      { id: '1', title: 'E-commerce Website', status: 'in_progress', client: 'John Doe', payment_status: 'paid' },
      { id: '2', title: 'Mobile App', status: 'pending', client: 'Jane Smith', payment_status: 'pending' },
      { id: '3', title: 'Portfolio Site', status: 'completed', client: 'Bob Johnson', payment_status: 'paid' },
    ]),
    // Mock message data - replace with actual API calls
    Promise.resolve([
      { id: '1', user_name: 'Alice Brown', subject: 'Project Inquiry', status: 'unread', created_at: new Date() },
      { id: '2', user_name: 'Charlie Davis', subject: 'Payment Issue', status: 'read', created_at: new Date() },
    ])
  ]);

  const dashboardStats = {
    totalUsers: users.length,
    totalProjects: mockProjects.length,
    totalMessages: mockMessages.length,
    pendingProjects: mockProjects.filter(p => p.status === 'pending').length,
    activeProjects: mockProjects.filter(p => p.status === 'in_progress').length,
    completedProjects: mockProjects.filter(p => p.status === 'completed').length,
    unreadMessages: mockMessages.filter(m => m.status === 'unread').length,
    revenue: 15420, // Mock revenue data
  };

  return (
    <AdminDashboardOverview 
      stats={dashboardStats}
      recentUsers={users}
      recentProjects={mockProjects}
      recentMessages={mockMessages}
    />
  );
}
