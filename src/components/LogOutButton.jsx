"use client";

import { logout } from "@/actions/auth";
import { Button } from "./ui/button";

export function LogOutButton() {
  return <Button onClick={async () => await logout()}>Log Out</Button>;
}
