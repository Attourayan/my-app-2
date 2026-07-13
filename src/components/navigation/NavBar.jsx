"use client";

import { Moon, PanelsTopLeft } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { DropdownMenuAvatar } from "./DropdownMenuAvatar";
import { ModeToggle } from "./ModeToggle";
import { SidebarTrigger, useSidebar } from "../ui/sidebar";
import { Button } from "../ui/button";
import LanguageSwitcher from "./LanguageSwitcher";


const NavBar = () => {

  const {toggleSidebar} = useSidebar()
  return (
    <nav className=  "flex justify-between items-center sticky top-0 z-40 bg-sidebar p-2 border border-sidebar-border   dark:bg-primary-foreground   ">
            {/* Left side bar */}
      <div className="text-sidebar-foreground   ">
         <SidebarTrigger/> 
       {/* <Button  variant="online"  onClick={toggleSidebar}><PanelsTopLeft size={64} /></Button>*/}
        </div>

      {/* right side bar */}

      <div className="flex gap-4 items-center text-sidebar-foreground dark:text-sidebar-foreground">
        <Link href="/" className="capitalize">
          dashboard
        </Link>
        <Link href="/profile" className="capitalize">
          profile
        </Link>
        <LanguageSwitcher />
        <ModeToggle  />
       <DropdownMenuAvatar/>
      </div>

    </nav>
  )
}

export default NavBar

