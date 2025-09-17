"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { createTask, updateTask } from "@/actions/tasks";
import { useRouter } from "next/navigation";

export function NewTaskForm(props) {
  const [task, setTask] = useState(props.taskContent ? props.taskContent : "");

  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();

    if (props.taskId) {
      await updateTask(props.taskId, task);
    } else {
      await createTask(task);
    }

    router.push("/tasks");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col gap-y-2">
        <Label>Task Content</Label>
        <Textarea
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task content"
          className="resize-none h-32"
        />
      </div>
      <Button type="submit" className="mt-5">
        Save Task
      </Button>
    </form>
  );
}
