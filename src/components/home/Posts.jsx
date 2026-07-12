import { posts } from "@/lib/data";
import { Card, CardFooter, CardHeader } from "../ui/card";
import Image from "next/image";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";

export const Posts = () => {
  return (
    <div className="flex flex-col gap-2 ">
      <h2 className="p-4 text-2xl">Posts</h2>
      <ScrollArea className="h-[500px]  rounded-md border p-4">
        {posts.map((post) => {
          return (
            <Card
              key={post.id}
              className="flex flex-row gap-2 m-2 items-start justify-start px-4 hover:bg-muted-foreground/20  transition-colors duration-300"
            >
              <div className="rounded-lg overflow-hidden ">
                <Image
                  alt={post.id}
                  src={post.url}
                  width={50}
                  height={100}
                />{" "}
              </div>
              <div className="text-center flex-1 space-y-1">
                <div> {post.title}</div>
                <Badge variant="outline">{post.category}</Badge>
              </div>
              <Badge>{post.review}</Badge>
            </Card>
          );
        })}
      </ScrollArea>
    </div>
  );
};
