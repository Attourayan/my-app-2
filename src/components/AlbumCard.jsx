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

export function AlbumCard({ data }) {
  // console.log("AlbumCard data:", albums); // Log the data to check its structure

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <h2 className="p-4 text-2xl">list album </h2>
      <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 2xl:grid-cols-4 gap-4  w-full">
        {data.map((album) => {
          return (
            <Card
              className="relative mx-auto w-full max-w-sm pt-0"
              key={album.id}
            >
               
                <Image
                  src={album.url}
                  alt={album.title}
                  fill
                  className="relative z-20 aspect-video w-full object-cover hover:scale-105 transition-transform hover:brightness-60  duration-300"
                />
              

              <CardHeader>
                <CardAction>
                  <Badge variant="secondary">Featured</Badge>
                </CardAction>
                <CardTitle>{album.title}</CardTitle>
                <CardDescription>
                  A practical talk on component APIs, accessibility, and
                  shipping faster.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button className="w-full">View Event</Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
