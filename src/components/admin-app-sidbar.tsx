import { Calendar, CreditCard,  Inbox, InfoIcon, Newspaper, Search, Settings, Users2Icon } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Cards from "@/app/cards/page"
import { profile } from "node:console"
import { Profiler } from "react"
import Link from 'next/link';
import { UserInformation } from "./userinformation"
const items = [
  {
    title: "Cards",
    url: "/profile/cards",
    icon: CreditCard,
  },
  {
    title: "Announcements",
    url: "/profile/announcements",
    icon: Newspaper,
  },
  {
    title: "Profile",
    url: "/profile/user-details",
    icon: Settings,
  },
  {
    title: "User Details",
    url: "/admin/dashboard",
    icon: Users2Icon,
  },
  {
    title: "User Information",
    url: "/admin/dashboard/us-data",
    icon: InfoIcon,
  }

]

export function AdminAppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}