import { getUser } from "@/auth/getUserSession";
import { NewTaskForm } from "@/components/NewTaskForm";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { redirect } from "next/navigation";

export default async  function NewTaskPage() {

  const userData = await getUser();

  if(userData == null) {
    return redirect("/sign-in")
  }

  return (
    <div className="pt-12">
    <Card className="max-w-5xl mx-auto ">
      <CardHeader>
        <CardTitle>New Task</CardTitle>
        <CardDescription>
          To create a new task please fill the task info and click save
        </CardDescription>
      </CardHeader>
      <CardContent>
        <NewTaskForm/>
      </CardContent>
    </Card>
    </div>
  );
}
