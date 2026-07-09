

export default function Footer(){
    return(
        <div className="bg-ground dark:bg-primary-foreground p-2  text-center">
            <p className="text-center text-sm text-muted-foreground"> 
                &copy; {new Date().getFullYear()} My App. All rights reserved.
            </p>
       </div>
    )
}