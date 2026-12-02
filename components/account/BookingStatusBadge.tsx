import type { BookingStatus } from "@/lib/api/types";
import { STATUS_INFO } from "@/lib/format";
import { cn } from "@/lib/utils";

export default function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const info = STATUS_INFO[status];
  return (
    <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium", info.tone)}>
      {info.label}
    </span>
  );
}
