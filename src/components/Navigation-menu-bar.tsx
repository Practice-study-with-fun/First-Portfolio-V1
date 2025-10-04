"use client"

import Image from "next/image"
import logo from "@/../public/logo.png"
import * as React from "react"
import Link from "next/link"
import { CircleCheckIcon, CircleHelpIcon, CircleIcon, MenuIcon, XIcon } from "lucide-react"
import { ModeToggle } from "./Dark-mode-btn"
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Alert Dialog",
    href: "/docs/primitives/alert-dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    title: "Hover Card",
    href: "/docs/primitives/hover-card",
    description:
      "For sighted users to preview content available behind a link.",
  },
  {
    title: "Progress",
    href: "/docs/primitives/progress",
    description:
      "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
  },
  {
    title: "Scroll-area",
    href: "/docs/primitives/scroll-area",
    description: "Visually or semantically separates content.",
  },
  {
    title: "Tabs",
    href: "/docs/primitives/tabs",
    description:
      "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
  },
  {
    title: "Tooltip",
    href: "/docs/primitives/tooltip",
    description:
      "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
  },
]

export default function NavigationMenuDemo() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <div className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container flex items-center justify-between py-3 md:py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src={logo}
            alt="Logo"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="text-xl font-bold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">Bipul Roy</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:items-center md:space-x-1">
          <NavigationMenu viewport={false}>
            <NavigationMenuList className="space-x-1">
              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-3 py-2 rounded-md hover:bg-muted transition-colors">Home</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                    <li className="row-span-3">
                      <NavigationMenuLink asChild>
                        <Link
                          className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-6 no-underline outline-hidden select-none focus:shadow-md"
                          href="/"
                        >
                          <Image
                            src={logo}
                            alt="Logo"
                            width={60}
                            height={60}
                            className="rounded-full"
                          />
                          <div className="mt-4 mb-2 text-lg font-medium">
                            Bipul Roy
                          </div>
                          <p className="text-sm leading-tight text-muted-foreground">
                            Welcome to my personal portfolio website!
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                    <ListItem href="/docs" title="Introduction">
                      Re-usable components built using Radix UI and Tailwind CSS.
                    </ListItem>
                    <ListItem href="/docs/installation" title="Installation">
                      How to install dependencies and structure your app.
                    </ListItem>
                    <ListItem href="/docs/primitives/typography" title="Typography">
                      Styles for headings, paragraphs, lists...etc
                    </ListItem>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-3 py-2 rounded-md hover:bg-muted transition-colors">Category</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {components.map((component) => (
                      <ListItem
                        key={component.title}
                        title={component.title}
                        href={component.href}
                      >
                        {component.description}
                      </ListItem>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                  <Link href="/docs" className="px-3 py-2 rounded-md hover:bg-muted transition-colors">Docs</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-3 py-2 rounded-md hover:bg-muted transition-colors">List</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[300px] gap-4 p-4">
                    <li className="space-y-3">
                      <NavigationMenuLink asChild>
                        <Link href="#" className="block p-2 rounded-md hover:bg-muted transition-colors">
                          <div className="font-medium">Components</div>
                          <div className="text-muted-foreground text-sm">
                            Browse all components in the library.
                          </div>
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link href="#" className="block p-2 rounded-md hover:bg-muted transition-colors">
                          <div className="font-medium">Documentation</div>
                          <div className="text-muted-foreground text-sm">
                            Learn how to use the library.
                          </div>
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link href="#" className="block p-2 rounded-md hover:bg-muted transition-colors">
                          <div className="font-medium">Blog</div>
                          <div className="text-muted-foreground text-sm">
                            Read our latest blog posts.
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-3 py-2 rounded-md hover:bg-muted transition-colors">Simple</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[200px] gap-2 p-4">
                    <li className="space-y-2">
                      <NavigationMenuLink asChild>
                        <Link href="#" className="block p-2 rounded-md hover:bg-muted transition-colors">Components</Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link href="#" className="block p-2 rounded-md hover:bg-muted transition-colors">Documentation</Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link href="#" className="block p-2 rounded-md hover:bg-muted transition-colors">Blocks</Link>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-3 py-2 rounded-md hover:bg-muted transition-colors">With Icon</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[200px] gap-2 p-4">
                    <li className="space-y-2">
                      <NavigationMenuLink asChild>
                        <Link href="#" className="flex items-center gap-2 p-2 rounded-md hover:bg-muted transition-colors">
                          <CircleHelpIcon className="h-4 w-4" />
                          Backlog
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link href="#" className="flex items-center gap-2 p-2 rounded-md hover:bg-muted transition-colors">
                          <CircleIcon className="h-4 w-4" />
                          To Do
                        </Link>
                      </NavigationMenuLink>
                      <NavigationMenuLink asChild>
                        <Link href="#" className="flex items-center gap-2 p-2 rounded-md hover:bg-muted transition-colors">
                          <CircleCheckIcon className="h-4 w-4" />
                          Done
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Right side buttons */}
        <div className="flex items-center space-x-2">
          <Button className='rounded-lg max-md:hidden' variant="outline" asChild>
            <Link href='#'>Login</Link>
          </Button>
          <ModeToggle />
          
          {/* Mobile menu button */}
          <Button 
            variant="outline" 
            size="icon" 
            className="md:hidden rounded-full"
            onClick={toggleMenu}
          >
            {isMenuOpen ? (
              <XIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur p-4 animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-3">
            <Link 
              href="/" 
              className="px-4 py-3 rounded-md hover:bg-muted transition-colors flex items-center"
              onClick={closeMenu}
            >
              <span>Home</span>
            </Link>
            <Link 
              href="/aboutus" 
              className="px-4 py-3 rounded-md hover:bg-muted transition-colors flex items-center"
              onClick={closeMenu}
            >
              <span>About Us</span>
            </Link>
            <Link 
              href="/contactus" 
              className="px-4 py-3 rounded-md hover:bg-muted transition-colors flex items-center"
              onClick={closeMenu}
            >
              <span>Contact</span>
            </Link>
            <Link 
              href="/docs" 
              className="px-4 py-3 rounded-md hover:bg-muted transition-colors flex items-center"
              onClick={closeMenu}
            >
              <span>Docs</span>
            </Link>
            <Link 
              href="/feauter" 
              className="px-4 py-3 rounded-md hover:bg-muted transition-colors flex items-center"
              onClick={closeMenu}
            >
              <span>Features</span>
            </Link>
            <div className="pt-4">
              <Button asChild className="w-full">
                <Link href="#">Login</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href} className="block p-3 rounded-md hover:bg-muted transition-colors">
          <div className="text-sm leading-none font-medium">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug mt-1">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  )
}