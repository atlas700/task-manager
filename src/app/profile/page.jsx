import { getUser } from "@/auth/getUserSession";
import { LogOutButton } from "@/components/LogOutButton";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function ProfilePage() {
  const userData = await getUser();

  if (userData == null) {
    return redirect("/sign-in");
  }

  return (
    <div className="pt-8">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>{userData.user.name}</CardTitle>
          <CardDescription>{userData.user.email}</CardDescription>
        </CardHeader>
        <CardFooter>
          <LogOutButton />
        </CardFooter>
      </Card>
    </div>
  );
}
