import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

export function PopoverBasic({icon,trigger,children}) {
  return (
    <Popover>
      <PopoverContent align="start" className="w-auto">
     {/*    <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>
            Set the dimensions for the layer.
          </PopoverDescription>
        </PopoverHeader> */}
        {children}
      </PopoverContent>
    </Popover>
  )
}
