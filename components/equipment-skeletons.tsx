import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function EquipmentCardSkeleton() {
  return (
    <Card className="marketplace-equipment-card group gap-0 overflow-hidden rounded-2xl p-0">
      <Skeleton className="glass-skeleton h-44 w-full rounded-none sm:h-48" />

      <CardContent className="space-y-3 p-4">
        <div className="space-y-2">
          <Skeleton className="glass-skeleton h-5 w-3/4" />
          <Skeleton className="glass-skeleton h-4 w-full" />
          <Skeleton className="glass-skeleton h-4 w-2/3" />
        </div>

        <div className="flex items-center justify-between gap-3">
          <Skeleton className="glass-skeleton h-4 w-2/5" />
          <Skeleton className="glass-skeleton h-4 w-1/4" />
        </div>

        <Skeleton className="glass-skeleton h-10 w-full rounded-xl" />
      </CardContent>
    </Card>
  )
}

export function EquipmentCardGridSkeleton({
  count = 6,
  className = "equipment-card-grid",
}: {
  count?: number
  className?: string
}) {
  return (
    <div className={className} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <EquipmentCardSkeleton key={index} />
      ))}
    </div>
  )
}

export function EquipmentDetailsSkeleton() {
  return (
    <section
      className="equipment-detail-page min-h-screen py-10"
      aria-label="Loading equipment details"
      aria-busy="true"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="space-y-6 lg:col-span-2">
            <Card className="equipment-detail-main-card overflow-hidden rounded-2xl">
              <CardContent className="space-y-6 p-4 sm:p-6">
                <Skeleton className="glass-skeleton h-64 w-full rounded-xl sm:h-80 lg:h-[380px]" />

                <div className="flex flex-wrap gap-2">
                  <Skeleton className="glass-skeleton h-7 w-28 rounded-full" />
                  <Skeleton className="glass-skeleton h-7 w-24 rounded-full" />
                  <Skeleton className="glass-skeleton h-7 w-32 rounded-full" />
                </div>

                <div className="space-y-3">
                  <Skeleton className="glass-skeleton h-9 w-3/4" />
                  <Skeleton className="glass-skeleton h-5 w-2/5" />
                </div>

                <div className="border-t border-white/10" />

                <div className="space-y-3">
                  <Skeleton className="glass-skeleton h-6 w-40" />
                  <Skeleton className="glass-skeleton h-4 w-full" />
                  <Skeleton className="glass-skeleton h-4 w-full" />
                  <Skeleton className="glass-skeleton h-4 w-4/5" />
                </div>

                <div className="border-t border-white/10" />

                <div className="space-y-4">
                  <Skeleton className="glass-skeleton h-6 w-56" />
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                    {Array.from({ length: 5 }, (_, index) => (
                      <div
                        key={index}
                        className="equipment-detail-tile space-y-3 rounded-xl p-4"
                      >
                        <Skeleton className="glass-skeleton h-3 w-2/5" />
                        <Skeleton className="glass-skeleton h-5 w-3/4" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10" />

                <div className="space-y-4">
                  <Skeleton className="glass-skeleton h-6 w-44" />
                  <div className="equipment-detail-tile flex items-center gap-3 rounded-xl p-4">
                    <Skeleton className="glass-skeleton h-12 w-12 shrink-0 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="glass-skeleton h-4 w-2/5" />
                      <Skeleton className="glass-skeleton h-3 w-3/5" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="equipment-booking-card gap-5 overflow-hidden rounded-2xl p-5 sm:p-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-2">
                <Skeleton className="glass-skeleton h-8 w-32" />
                <Skeleton className="glass-skeleton h-3 w-24" />
              </div>
              <Skeleton className="glass-skeleton h-7 w-24 rounded-full" />
            </div>

            <Skeleton className="glass-skeleton h-16 w-full rounded-xl" />

            <div className="space-y-4">
              {Array.from({ length: 6 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <Skeleton className="glass-skeleton h-4 w-2/5" />
                  <Skeleton className="glass-skeleton h-11 w-full rounded-lg" />
                </div>
              ))}
            </div>

            <div className="equipment-detail-tile space-y-3 rounded-xl p-4">
              <Skeleton className="glass-skeleton h-4 w-full" />
              <Skeleton className="glass-skeleton h-4 w-4/5" />
              <div className="border-t border-white/10" />
              <Skeleton className="glass-skeleton h-6 w-3/4" />
            </div>

            <Skeleton className="glass-skeleton h-12 w-full rounded-xl" />
          </Card>
        </div>
      </div>
    </section>
  )
}
