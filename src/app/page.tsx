import NavigationMenuDemo from "@/components/Navigation-menu-bar"
import {ModeToggle} from "@/components/Dark-mode-btn"

export default function Navbarcomponent() {
  return (
    <div className="bg-custom-dark min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-custom-white mb-6">Bipul</h1>
        <p className="text-custom-white text-lg mb-8">
          Welcome to my portfolio website. I'm a full-stack developer passionate about creating modern, 
          scalable web applications that deliver exceptional user experiences.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-custom-white mb-3">Projects</h2>
            <p className="text-custom-white">
              Check out my latest projects showcasing my skills in web development.
            </p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-custom-white mb-3">About Me</h2>
            <p className="text-custom-white">
              Learn more about my background, experience, and technical expertise.
            </p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-custom-white mb-3">Contact</h2>
            <p className="text-custom-white">
              Get in touch with me for collaborations or job opportunities.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}