import { AlbumCard } from "@/components/home/AlbumCard";
import { BarChartComponent } from "@/components/home/BarChart";
import { Posts } from "@/components/home/Posts";
import { Todos } from "@/components/home/Todos";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { BadgeUser } from "@/components/users/BadgeUser";

import { BadgeCheck, Candy, Citrus, Shield } from "lucide-react";
const singleUser = () => {
  return (
    <main className="p-1  sm:items-start min-h-100">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/users">Users</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>username</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* container */}
      <div className="mt-4  flex flex-col xl:flex-row gap-2 ">
        {/*  left side   */}
        <div className="w-full xl:w-1/3 space-y-4">
          {/* badges user */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            <h1 className="text-lg font-semibold text-primary dark:text-primary mb-2">
              {" "}
              Badges user{" "}
            </h1>
            <div className="flex gap-2">
              <BadgeUser
                color="bg-blue-500/30"
                icon={BadgeCheck}
                title="verified user"
                description="this user has been verified by the Admin"
              />
              <BadgeUser
                color="bg-red-500/30"
                icon={Shield}
                title="Admin"
                description="Admin users have access to all feaures and manage users."
              />
              <BadgeUser
                color="bg-yellow-500/30"
                icon={Candy}
                title="awarded"
                description="this user has been awarded by the Admin for their contributions."
              />
               <BadgeUser
                color="bg-orange-500/30"
                icon={Citrus}
                title="popular"
                description="this user has been popular in the community."
              />
            </div>
          </div>
          {/* information user */}
          <div className="bg-primary-foreground p-4 rounded-lg"></div>
          {/*  card list user */}
          <div className="bg-primary-foreground p-4 rounded-lg"></div>
        </div>

        {/* right part*/}
        <div className="w-full xl:w-2/3 space-y-4">
          {/* user card */}
          <div className="bg-primary-foreground p-4 rounded-lg"></div>
          {/* user chart */}
          <div className="bg-primary-foreground p-4 rounded-lg"></div>
        </div>
      </div>
    </main>
  );
};

export default singleUser;
