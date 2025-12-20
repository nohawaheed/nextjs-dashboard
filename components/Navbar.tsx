import Link from 'next/link'
import React from 'react'
import { LogOut, Settings, User } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SidebarTrigger } from './ui/sidebar';
import UserAvatar from './UserAvatar';
export default function Navbar() : React.ReactNode {
  return (
    <nav className='flex justify-between items-center'>
      <SidebarTrigger />
      <div className='flex items-center gap-4 p-4'>
        <Link href="/">Dashboard</Link>
          <ThemeToggle/>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <UserAvatar src="https://github.com/shadcn.png" alt="avatar"/>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <User/>
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings/>
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem variant='destructive'>
                  <LogOut/>
                  Log out
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
      </div>
    </nav>
  )
}
