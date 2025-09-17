import { getUser } from "@/auth/getUserSession";
import {
  ClipboardListIcon,
  ListTodoIcon,
  LogInIcon,
  PlusIcon,
  Trash2Icon,
  User2Icon,
} from "lucide-react";
import Link from "next/link";

export async function Header() {
  const userData = await getUser();

  return (
    <header className="w-full h-16 border-b border-neutral-200 fixed top-0 backdrop-blur-md">
      <div className="flex justify-between items-center h-full px-6">
        <Link href="/" className="flex justify-center items-center gap-2">
          <ClipboardListIcon className="w-6 h-6" />
          {userData != null ? (
            <span className="border border-neutral-200 rounded-full bg-secondary size-8 flex items-center justify-center font-semibold text-xl text-neutral-700 shadow hover:scale-110 transition-all hover:text-2xl">
              {userData.user.name.at(0)}
            </span>
          ) : null}
        </Link>

        <ul className="flex gap-x-5 items-center">
          <li>
            <Link
              href="/tasks"
              className="flex items-center justify-center gap-x-1"
            >
              <ListTodoIcon className="inline-block w-5 h-5" />
              <span className="text-lg">Tasks</span>
            </Link>
          </li>
          <li>
            <Link href="/tasks/new">
              <PlusIcon className="inline-block w-5 h-5" /> New Task
            </Link>
          </li>
          <li>
            <Link href="/tasks/trash">
              <Trash2Icon className="inline-block w-5 h-5" /> Trash
            </Link>
          </li>
          {userData ? (
            <li>
              <Link href="/profile">
                <User2Icon className="inline-block w-5 h-5" /> Profile
              </Link>
            </li>
          ) : (
            <li>
              <Link href="/sign-in">
                <LogInIcon className="inline-block w-5 h-5" /> Log In
              </Link>
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}
