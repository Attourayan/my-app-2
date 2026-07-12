import { todos } from "@/lib/data";
import { Separator } from "../ui/separator";
import { Field, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "../ui/field";
import { Checkbox } from "../ui/checkbox";
import { Badge } from "../ui/badge";

export const Todos = () => {
  return (
    <div>
      <h2 className="text-2xl font-medium font-bold p-4">Todos</h2>
      <Separator />
      <div className="flex m-2 flex-col ">
        {todos.map((todo) => {
          return (
            <FieldLabel key={todo.id} className="my-1">
              <Field orientation="horizontal">
                <Checkbox id="toggle-checkbox-2" name="toggle-checkbox-2" />
                <FieldContent>
                  <FieldTitle>{todo.title}</FieldTitle>
                 {/*  <FieldDescription>
                    You can enable or disable notifications at any time.
                  </FieldDescription> */}
                    
                </FieldContent>
                <Badge variant={todo.completed==false?'destructive':'default'}>{todo.completed==true?"Completed":"Pending"}</Badge> 
              </Field>
            </FieldLabel>
          );
        })}
      </div>
    </div>
  );
};
