import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { EquipmentCardGridSkeleton } from "@/components/equipment-skeletons"

export default function Loading() {
  return (
    <main className="equipment-layout shell" aria-busy="true">
      <aside className="catalog-sidebar">
        <div className="section-heading">
          <div className="w-full space-y-3">
            <Skeleton className="glass-skeleton h-4 w-40" />
            <Skeleton className="glass-skeleton h-10 w-56" />
            <Skeleton className="glass-skeleton h-4 w-full" />
          </div>
        </div>

        <Card className="glass filters catalog-filter-card" aria-hidden="true">
          <Skeleton className="glass-skeleton h-11 w-full rounded-lg" />

          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="field">
              <Skeleton className="glass-skeleton h-4 w-2/5" />
              <Skeleton className="glass-skeleton h-11 w-full rounded-lg" />
            </div>
          ))}
        </Card>

        <div className="catalog-bar" aria-hidden="true">
          <Skeleton className="glass-skeleton h-4 w-44" />
          <div className="flex flex-wrap gap-2">
            <Skeleton className="glass-skeleton h-11 w-36 rounded-lg" />
            <Skeleton className="glass-skeleton h-11 w-32 rounded-lg" />
          </div>
        </div>
      </aside>

      <section className="equipment-results" aria-label="Loading equipment">
        <div className="section-heading equipment-results-heading">
          <div className="w-full space-y-3">
            <Skeleton className="glass-skeleton h-4 w-52" />
            <Skeleton className="glass-skeleton h-10 w-64" />
            <Skeleton className="glass-skeleton h-4 w-80 max-w-full" />
          </div>
          <Skeleton className="glass-skeleton h-5 w-32 shrink-0" />
        </div>

        <EquipmentCardGridSkeleton count={6} />
      </section>
    </main>
  )
}
