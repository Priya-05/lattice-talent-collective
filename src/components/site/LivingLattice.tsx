import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
const Scene = lazy(() => import("./LatticeScene"));
export function LivingLattice() {
  return (
    <ClientOnly fallback={null}>
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </ClientOnly>
  );
}
export function highlightLattice(active: "staffing" | "engineering" | null) {
  window.dispatchEvent(new CustomEvent("lattice-highlight", { detail: active }));
}
