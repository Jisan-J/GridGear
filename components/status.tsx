import type { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'

export function Status({children,tone='neutral'}:{children:ReactNode;tone?:'neutral'|'positive'|'negative'}) {
  return <Badge variant="outline" className={`badge ${tone}`}><i/>{children}</Badge>
}
