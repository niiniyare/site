import { Ribbon } from "@/components/ui/Ribbon";
import { SimplePage } from "@/components/ui/SimplePage";

export default function NotFound() {
  return (
    <SimplePage eyebrow="Error 404" title="Page not found" summary="The address may have changed or never existed.">
      <div className="mx-auto mt-8 size-40 sm:size-48">
        <Ribbon variant="empty" />
      </div>
    </SimplePage>
  );
}
