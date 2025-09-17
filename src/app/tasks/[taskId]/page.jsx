import { getUser } from "@/auth/getUserSession";
import { NewTaskForm } from "@/components/NewTaskForm";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { db } from "@/drizzle";
import { TaskTable } from "@/drizzle/schema";
import { and, eq } from "drizzle-orm";
import { redirect } from "next/navigation";

export default async function TaskPage(props) {
  const { taskId } = await props.params;
  const userData = await getUser();

  if (userData == null) {
    return redirect("/sign-in");
  }

  const task = await db.query.TaskTable.findFirst({
    where: and(eq(TaskTable.id, taskId), eq(TaskTable.userId, userData.userId)),
  });

  return (
    <div className="pt-12">
      <Card className="max-w-5xl mx-auto ">
        <CardHeader>
          <CardTitle>Update Task</CardTitle>
          <CardDescription>
            To update a new task please fill the task info and click save
          </CardDescription>
        </CardHeader>
        <CardContent>
          <NewTaskForm taskId={task.id} taskContent={task.content} />
        </CardContent>
      </Card>
    </div>
  );
}
