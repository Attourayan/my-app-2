"use client"; 

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import {
  Plus,
  HomeIcon,
  UserIcon,
  CogIcon,
  CreditCardIcon,
  BellIcon,
  ChevronUp,
  SettingsIcon,
  User2,
  ChevronDown,
  ChevronDownIcon,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DropdownMenuAvatar } from "./DropdownMenuAvatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";
import { sidebarLinks } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

  
const Icons = {
  HomeIcon: HomeIcon,
  UserIcon: UserIcon,
  UsersIcon: Users,
  CogIcon: CogIcon,
  CreditCardIcon: CreditCardIcon,
  BellIcon: BellIcon,
};



const AppSideBar = () => {
  const { dir } = useLanguage();
  return (
    <Sidebar collapsible="icon" side={dir === "rtl" ? "right" : "left"}>
      {/* <SidebarHeader> */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/">
                <Image src={"/107.jpg"} alt="Logo" width={32} height={32} />
                <span>My App</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      
      </SidebarHeader>

      {/*  Side bar content  */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          {/*   <SidebarGroupAction>
            <Plus /> <span className="sr-only">Add Project</span>
          </SidebarGroupAction> */}

          <SidebarGroupContent>
            <SidebarMenu>
              {sidebarLinks.map((item) => {
                const Icon = Icons[item.icon];
                return (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton
                      asChild
                      isActive={item.name === "Dashboard"}
                    >
                    <Link href={item.url}>
                      <Icon />
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                  {item.name === "Notifications" && (
                    <SidebarMenuBadge>24</SidebarMenuBadge>
                  )}
                </SidebarMenuItem>
              )})}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* group action  */}

        <SidebarGroup>
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          <SidebarGroupAction>
            <Plus /> <span className="sr-only">Add Project</span>
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/">
                    <CreditCardIcon className="mr-2 h-4 w-4" />
                    <span>Project 1</span>
                  </Link>
                </SidebarMenuButton>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton asChild>
                      <Link href="/">
                        {" "}
                        <Plus /> <span> </span> add project{" "}
                      </Link>
                    </SidebarMenuSubButton>
                    <SidebarMenuSubButton asChild>
                      <Link href="/">
                        {" "}
                        <CogIcon /> <span>manage project </span>
                      </Link>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>

                <SidebarMenuButton asChild>
                  <Link href="/">
                    <BellIcon className="mr-2 h-4 w-4" />
                    <span>Project 2</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/*  collapsible menu  */}

        <Collapsible className="group/collapsible">
          <SidebarGroup>
            <SidebarGroupLabel asChild>
              <CollapsibleTrigger>
                Projects
                <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                      <Link href="/projects/1">
                        <CreditCardIcon className="mr-2 h-4 w-4" />
                        <span>Project 1</span>
                      </Link>
                    </SidebarMenuButton>
                    <SidebarMenuButton asChild>
                      <Link href="/projects/2">
                        <BellIcon className="mr-2 h-4 w-4" />
                        <span>Project 2</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>
      </SidebarContent>

      {/* <SidebarFooter> */}

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            {/* <DropdownMenuAvatar /> */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton>
                  <User2 /> <span className="ml-auto">John Doe</span>
                  <ChevronUp />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <UserIcon />
                  Profile
                </DropdownMenuItem>

                <DropdownMenuItem>
                  <SettingsIcon />
                  Settings
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSideBar;
