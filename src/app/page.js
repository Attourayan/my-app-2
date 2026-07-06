import { BarChartComponent } from "@/components/BarChart";
import { ChartPieDonutText } from "@/components/ChartPieDonutText";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <main className="p-2 bg-background dark:bg-background sm:items-start min-h-100">
      <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 2xl:grid-cols-4 gap-4 ">
        <div className="bg-primary dark:bg-primary-foreground rounded p-2">
          <ChartPieDonutText />
        </div>
        <div className="bg-primary dark:bg-primary-foreground rounded p-2 lg:col-span-1">
          <p>Content 2</p>
        </div>
        <div className="bg-primary dark:bg-primary-foreground rounded p-2 col-span-2  lg:col-span-2">
         <BarChartComponent/>
        </div>
        <div className="bg-primary dark:bg-primary-foreground rounded p-2 lg:col-span-2">
          <p>Content 4</p>
        </div>
        <div className="bg-primary dark:bg-primary-foreground rounded p-2">
          <p>Content 5</p>
        </div>
        <div className="bg-primary dark:bg-primary-foreground rounded p-2">
          <p>Content 6</p>
        </div>
        <div className="bg-primary dark:bg-primary-foreground rounded p-2">
          <p>Content 7</p>
        </div>
        <div className="bg-primary dark:bg-primary-foreground rounded p-2">
          <p>Content 8</p>
        </div>
        <div className="bg-primary dark:bg-primary-foreground rounded p-2 lg:col-span-2">
          <p>Content 9</p>
        </div>
      </div>
    </main>
  );
}
