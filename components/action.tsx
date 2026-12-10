import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'

export function Action({children,href,kind='secondary',className=''}:{children:ReactNode;href?:string;kind?:'primary'|'secondary'|'ghost'|'danger';className?:string}) {
  const classes=`btn ${kind} ${className}`
  const variant=kind==='primary'?'default':kind==='danger'?'destructive':kind==='ghost'?'ghost':'outline'
  return href?<Button asChild variant={variant} className={classes}><a href={href}>{children}</a></Button>:<Button type="button" variant={variant} className={classes}>{children}</Button>
}
