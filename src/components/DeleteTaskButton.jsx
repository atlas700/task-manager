"use client";

import { Trash2Icon } from "lucide-react";
import { Button } from "./ui/button";
import { deleteTask } from "@/actions/tasks";
import { useRouter } from "next/navigation";

export function DeleteTaskButton(props) {
  const router = useRouter();

  return (
    <Button
      variant="destructive"
      size="sm"
      className="ml-auto"
      onClick={async () => {
        deleteTask(props.taskId);

        router.refresh();
      }}
    >
      <span className="sr-only">Delete Task</span>
      <Trash2Icon />
    </Button>
  );
}
