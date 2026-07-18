import { toast } from "sonner";

/** Returns true if the error was a permission error and a toast was shown. */
export function handlePermissionError(e: unknown, action = "perform this action"): boolean {
  const msg = (e as Error)?.message ?? "";
  if (/forbidden|not authorized|unauthorized|permission/i.test(msg)) {
    toast.error(`You don't have permission to ${action}.`);
    return true;
  }
  return false;
}
