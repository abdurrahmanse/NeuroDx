import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/shared/ui/button";

export function SliderControls({ previous, next }: { previous: () => void; next: () => void }) {
  return (
    <div className="flex gap-2">
      <Button variant="outline" size="icon" aria-label="Previous slide" onClick={previous}>
        <ArrowLeft />
      </Button>
      <Button variant="outline" size="icon" aria-label="Next slide" onClick={next}>
        <ArrowRight />
      </Button>
    </div>
  );
}
