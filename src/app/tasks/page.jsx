import { getUser } from "@/auth/getUserSession";
import { DeleteTaskButton } from "@/components/DeleteTaskButton";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { db } from "@/drizzle";
import { TaskTable } from "@/drizzle/schema";
import { and, eq } from "drizzle-orm";
import { Trash2Icon } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function TasksPage() {
  const userData = await getUser();

  if (userData == null) {
    return redirect("/sign-in");
  }

  const tasks = await db.query.TaskTable.findMany({
    where: and(
      eq(TaskTable.userId, userData.userId),
      eq(TaskTable.isDeleted, false)
    ),
  });

  if (tasks.length === 0) {
    return (
      <div className="pt-8">
        <Card className="max-w-5xl mx-auto">
          <CardHeader>
            <CardTitle>No Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/tasks/new">Create New Task</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="pt-8 space-y-5">
      {tasks.map((task) => (
        <Card key={task.id} className="max-w-3xl mx-auto">
          <Link href={`/tasks/${task.id}`} className="block">
            <CardHeader>
              <CardTitle>{task.createdAt.toString()}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="font-semibold tracking-wide text-lg">
                {task.content}
              </CardDescription>
              <CardDescription className="text-sm font-bold text-neutral-950">
                <span className="text-neutral-500 font-medium text-xs">
                  Author:
                </span>{" "}
                {userData.user.name.toUpperCase()}
              </CardDescription>
            </CardContent>
          </Link>
          <CardFooter>
            <DeleteTaskButton taskId={task.id} />
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
