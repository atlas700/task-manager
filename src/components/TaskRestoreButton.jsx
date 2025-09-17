"use client";

import { ArchiveRestoreIcon } from "lucide-react";
import { Button } from "./ui/button";
import { restoreTask } from "@/actions/tasks";
import { useRouter } from "next/navigation";

export function TaskRestoreButton(props) {
  const router = useRouter();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={async () => {
        restoreTask(props.taskId);

        router.refresh();
      }}
    >
      <ArchiveRestoreIcon /> Restore
    </Button>
  );
}
