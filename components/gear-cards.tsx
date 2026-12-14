/* import type { Item } from '@/data/market'
import { money, units } from '@/data/market'
import { FiChevronRight, FiHeart, FiMapPin } from 'react-icons/fi'
import { Status } from '@/components/status'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'


export function GearCards({items=equipment}:{items?:Item[]}) {
  return <div className="gear-grid">{items.map(i=><article key={i.id}><Card className="gear-card glass h-full">
    <div className="gear-photo"><img src={i.image} alt={i.name}/><div className="absolute left-3 top-3"><Status tone={i.quantity?'positive':'negative'}>{i.quantity?'Available':'Unavailable'}</Status></div><Button type="button" variant="outline" className="icon-btn favorite absolute right-3 top-3" aria-label={`Add ${i.name} to favorites`}><FiHeart size={19} className="shrink-0" aria-hidden="true"/></Button></div>
    <div className="gear-body"><p className="gear-category">{i.category}</p><h3>{i.name}</h3><p className="muted flex items-center gap-1.5 mt-2"><FiMapPin size={16} className="shrink-0" aria-hidden="true"/>{i.location}</p><div className="gear-bottom"><p><strong>{money(i.price)}</strong><span className="muted"> / {units[i.type]}</span></p><a className="details-btn" href={`/equipment/item-${i.id}/`}>View details <FiChevronRight size={16} className="shrink-0" aria-hidden="true"/></a></div></div>
  </Card></article>)}</div>
}
 */