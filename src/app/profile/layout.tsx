import { ProfileSidebar } from "@/components/pagecomponets/Profilesidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ProfileSidebar>
      {children}
    </ProfileSidebar>
  )
}