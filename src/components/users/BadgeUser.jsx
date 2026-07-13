 import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
 

export const BadgeUser = ({color,icon:Icon,title,description }) => {
  
  return (
       <HoverCard>
                <HoverCardTrigger>
                    <Icon  size={35} className= {` ${color} border-2 border-${color} rounded-full p-1`} />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h2 className="font-bold capitalize">{title}</h2>
                  <p className="text-muted-foreground text-sm">{description}</p>
                </HoverCardContent>
              </HoverCard>
  )
}
