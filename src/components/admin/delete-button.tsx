"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

export function DeleteButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="ghost"
      size="sm"
      disabled={pending}
      className="text-destructive hover:text-destructive"
    >
      <Trash2 className="w-4 h-4" />
    </Button>
  );
}
