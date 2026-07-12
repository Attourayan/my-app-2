import { AlbumCard } from "@/components/home/AlbumCard";
import { BarChartComponent } from "@/components/home/BarChart";
import { ChartPieDonutText } from "@/components/home/ChartPieDonutText";
import { ChartRadialText } from "@/components/home/ChartRadialText";
import { Posts } from "@/components/home/Posts";
import { Todos } from "@/components/home/Todos";
import { albumData } from "@/lib/data";
 

export default function Home() {
  return (
    <main className="p-2 bg-background dark:bg-background sm:items-start min-h-100">
      <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 2xl:grid-cols-4 gap-4 ">
        <div className="bg-ground dark:bg-primary-foreground rounded-lg p-2 col-span-2 lg:col-span-1">
          <ChartPieDonutText />
        </div>
        <div className="bg-ground dark:bg-primary-foreground rounded-lg p-2 col-span-2 lg:col-span-1">
           <ChartRadialText/>
        </div>
        <div className="bg-ground dark:bg-primary-foreground rounded-lg p-2 col-span-2  lg:col-span-2">
         <BarChartComponent/>
        </div>
        <div className="bg-ground dark:bg-primary-foreground rounded-lg p-2 col-span-2 lg:col-span-4">
         <AlbumCard   data={albumData}  />
        </div>
       
        <div className="bg-ground dark:bg-primary-foreground rounded-lg p-2 lg:col-span-2">
          <Posts/>
        </div>
        <div className="bg-ground dark:bg-primary-foreground rounded-lg p-2 lg:col-span-2">
           <Todos/>
        </div>
        <div className="bg-ground dark:bg-primary-foreground rounded-lg p-2">
          <p>Content 8</p>
        </div>
        <div className="bg-ground dark:bg-primary-foreground rounded-lg p-2 ">
          <p>Content 9</p>
        </div>
      </div>
    </main>
  );
}
