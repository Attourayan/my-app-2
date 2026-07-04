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
  SidebarMenuButton,
  SidebarMenuItem,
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
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DropdownMenuAvatar } from "./DropdownMenuAvatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";

const items = [
  { name: "Dashboard", url: "/", icon: HomeIcon },
  { name: "Profile", url: "/profile", icon: UserIcon },
  { name: "Settings", url: "/settings", icon: CogIcon },
  { name: "Billing", url: "/billing", icon: CreditCardIcon },
  { name: "Notifications", url: "/notifications", icon: BellIcon },
];

const AppSideBar = () => {
  return (
    <Sidebar  collapsible="icon"  >
      {/* <SidebarHeader> */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/" >
                <Image src={"/107.jpg"} alt="Logo" width={32} height={32} />
                <span >My App</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarSeparator /> 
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
              {items.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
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
