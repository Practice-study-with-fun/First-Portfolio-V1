import Link from "next/link"

export default function AdminOptions() {
  return (
    <>
    <aside className='bg-white h-full w-full lg:w-1/5  top-0 mt-10 left-0 z-10 shadow-lg'>
      <div className='p-5'>
        <h2 className='text-2xl font-bold'>Admin Dashboard</h2>
        <ul className='flex   flex-col gap-3 mt-5'>
            <li><Link className="hover:text-[#4f46e5] hover:bg-gray-100 mt-3" href="http://localhost:3000/admin/manage-users">Manage Users</Link></li>
            <li><Link className="hover:text-[#4f46e5] hover:bg-gray-100 mt-3" href="http://localhost:3000/admin/site-settings">Site Settings</Link></li>
            <li><Link className="hover:text-[#4f46e5] hover:bg-gray-100 mt-3" href="http://localhost:3000/admin/annoucements">Announcements</Link></li>
            <li><Link className="hover:text-[#4f46e5] hover:bg-gray-100 mt-3" href="http://localhost:3000/admin/payments">Payments</Link></li>
            <li><Link className="hover:text-[#4f46e5] hover:bg-gray-100 mt-3" href="http://localhost:3000/admin/notifications">Notifications</Link></li>
        </ul>
        </div>
    </aside>
    </>
  )
}
