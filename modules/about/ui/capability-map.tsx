"use client";

import type { Service } from "@/modules/services";
import { useRotation } from "@/shared/ui/sliders/use-rotation";
import { CapabilityDetail } from "./capability-detail";
import { CapabilityWheel } from "./capability-wheel";

/** Everything the team does, as a wheel around one hub that turns through them. */
export function CapabilityMap({ services }: { services: Service[] }) {
  const { ref, active, setActive, hold } = useRotation(services.length, 3500);

  return (
    <div ref={ref} {...hold} className="grid items-center gap-10 lg:grid-cols-2">
      <CapabilityWheel services={services} active={active} onSelect={setActive} />
      <CapabilityDetail service={services[active]} number={active + 1} />
    </div>
  );
}
