import NavigationMenuDemo from "@/components/Navigation-menu-bar"
import {ModeToggle} from "@/components/Dark-mode-btn"

export default function page() {
  return (
    <div>
      <div className="nav flex justify-between p-4">
        <div className="main-menu ml-[33%]">
      <NavigationMenuDemo />
      </div>
      <ModeToggle />
      </div>
    </div>
  )
}
