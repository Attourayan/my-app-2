import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { AlbumDetails } from "./albumDetails";
import { albumData } from "@/lib/data";
export function AlbumCard() {
  // console.log("AlbumCard data:", albums); // Log the data to check its structure

  return (
    <div className="flex flex-col items-center justify-center w-full border rounded-lg p-2 bg-ground dark:bg-primary-foreground dark:border-primary-foreground">
      <h2 className="p-4 text-2xl">list album </h2>
      <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 2xl:grid-cols-4 gap-4  w-full">
        {albumData.map((album) => {
          return (
            <Card
              className="relative mx-auto w-full max-w-sm pt-0"
              key={album.id}
            >
               <div className="h-50  overflow-hidden rounded-t-md relative">
                  <Image
                  src={album.url}
                  alt={album.title}
                  fill
                  className="relative z-20 aspect-video w-full object-cover brightness-60 hover:scale-105 transition-transform hover:brightness-100  duration-300"
                />
               </div>
              <CardHeader>
                <CardAction>
                  <Badge variant="default">Featured</Badge>
                </CardAction>
                <CardTitle className="line-clamp-1">{album.title}</CardTitle>
              
              </CardHeader>
              <CardFooter>
                <AlbumDetails  album={album}  />
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
