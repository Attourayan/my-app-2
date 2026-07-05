"use client";

import { Moon, PanelsTopLeft } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { DropdownMenuAvatar } from "./DropdownMenuAvatar";
import { ModeToggle } from "./ModeToggle";
import { SidebarTrigger, useSidebar } from "./ui/sidebar";
import { Button } from "./ui/button";


const NavBar = () => {

  const {toggleSidebar} = useSidebar()
  return (
    <nav className=  "bg-gray-800 p-4 dark:bg-black   flex justify-between items-center">
            {/* Left side bar */}
      <div className="text-gray-400">
         <SidebarTrigger/> 
       {/* <Button  variant="online"  onClick={toggleSidebar}><PanelsTopLeft size={64} /></Button>*/}
        </div>

      {/* right side bar */}

      <div className="flex gap-4 items-center text-gray-400 dark:text-gray-400">
        <Link href="/" className="capitalize">
          dashboard
        </Link>
        <Link href="/profile" className="capitalize">
          profile
        </Link>
        <ModeToggle  />
       <DropdownMenuAvatar/>
      </div>

    </nav>
  )
}

export default NavBar

