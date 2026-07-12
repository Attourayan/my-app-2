"use client";
import { useState } from "react";
import { todos } from "@/lib/data";
import { Separator } from "../ui/separator";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "../ui/field";
import { Checkbox } from "../ui/checkbox";
import { Badge } from "../ui/badge";
import { Calendar } from "../ui/calendar";
import { format } from "date-fns";
import { Calendar1 } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";

export const Todos = () => {
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="flex  items-center justify-between mx-2">
        <h2 className="text-2xl   font-bold p-4">Todos</h2>

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <Calendar1 />
              {date ? format(date, "dd/MM/yyyy") : "pick a date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-auto">
            <Calendar
              mode="single"
              selected={date}
              onSelect={(date) => {
                setDate(date);
                setOpen(false);
              }}
              className="rounded-lg border"
              captionLayout="dropdown"
            />
          </PopoverContent>
        </Popover>
      </div>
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
                <Badge
                  variant={todo.completed == false ? "destructive" : "default"}
                >
                  {todo.completed == true ? "Completed" : "Pending"}
                </Badge>
              </Field>
            </FieldLabel>
          );
        })}
      </div>
    </div>
  );
};
