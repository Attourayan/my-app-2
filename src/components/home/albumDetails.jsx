import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image";
import { Separator } from "../ui/separator";
export function AlbumDetails({album}) {
  return (
    <Dialog>
      <DialogTrigger asChild>
       <Button variant="outline"  className="w-full">View More</Button>
      </DialogTrigger>
      <DialogContent className=" sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Details</DialogTitle>
          <Separator/>
          <DialogDescription>
           {album.title}
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-2 overflow-hidden rounded-md border p-2  relative h-100">
           
                  <Image
                  src={album.url}
                  alt={album.title}
                  fill
                  className=" w-100  object-cover "
                />
            
        </div>
        <DialogFooter className="sm:justify-start">
          <DialogClose asChild>
            <Button type="button">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
