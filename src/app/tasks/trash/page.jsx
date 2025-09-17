import { DropTaskButton } from "@/components/DropTaskButton";
import { TaskRestoreButton } from "@/components/TaskRestoreButton";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { db } from "@/drizzle";
import { TaskTable } from "@/drizzle/schema";
import { eq } from "drizzle-orm";
import { ArchiveRestoreIcon, Trash2Icon } from "lucide-react";

export default async function TrashPage() {
  const tasks = await db.query.TaskTable.findMany({
    where: eq(TaskTable.isDeleted, true),
  });

  return (
    <div className="pt-8">
      {tasks.map((task) => (
        <Card key={task.id} className="max-w-3xl mx-auto">
          <CardHeader>
            <CardDescription>{task.content}</CardDescription>
          </CardHeader>
          <CardFooter className="flex justify-end gap-x-2">
            <TaskRestoreButton taskId={task.id} />
            <DropTaskButton taskId={task.id} />
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
