import { getUser } from "@/auth/getUserSession";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const userData = await getUser();

  if(userData != null){
    return redirect("/tasks")
  }

  return (
    <div className="h-full bg-gradient-to-br from-orange-50 to-70%">
      <div className="flex flex-col gap-y-6 items-center justify-center">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl xl:text-7xl text-center text-balance mt-16 text-neutral-800">
          Get yourself done with our Task Manager app
        </h1>
        <p className="text-center text-balance text-lg text-neutral-500">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam
          architecto reprehenderit qui? Est porro deleniti incidunt odit ad
          atque delectus suscipit ipsa nulla veritatis, eligendi vero. Eius
          repellendus nam ullam!
        </p>
        <Button size="lg" className="text-xl" asChild>
          <Link href="/tasks/new">Get Started Now</Link>
        </Button>
      </div>
    </div>
  );
}
