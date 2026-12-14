import type { Item } from '@/data/market'
import { money, units } from '@/data/market'
import { FiArrowLeft, FiArrowRight, FiHeart, FiMapPin } from 'react-icons/fi'
import { Action } from '@/components/action'
import { Heading } from '@/components/heading'
import { Status } from '@/components/status'
import { Card } from '@/components/ui/card'

export function EquipmentDetail({item}:{item:Item}) {
  return <main className="shell main"><Action kind="ghost" href="/equipment/"><FiArrowLeft size={17} className="shrink-0" aria-hidden="true"/> Back to equipment</Action><div className="detail-layout mt-4"><Card className="detail-image glass"><img src={item.image} alt={item.name}/></Card><Card className="glass padded">
    <Heading level={1} label={item.category} title={item.name} copy={item.description}/>
    <div className="flex flex-wrap items-center gap-3"><Status tone={item.quantity?'positive':'negative'}>{item.quantity?'Available':'Unavailable'}</Status><span className="muted flex gap-1 items-center"><FiMapPin size={16} className="shrink-0" aria-hidden="true"/>{item.location}</span></div>
    <dl className="detail-specs">{[['Rental type',item.type],['Available quantity',item.quantity],['Condition',item.condition],['Brand / model',`${item.brand} ${item.model}`],['Owner',item.owner==='owner'?'Jordan Lee':'Studio Supply Co.']].map(([label,value])=><div key={label}><dt className="muted">{label}</dt><dd>{value}</dd></div>)}</dl>
    <p className="mb-4"><strong className="text-3xl">{money(item.price)}</strong><span className="muted"> / {units[item.type]}</span></p><div className="flex flex-wrap gap-2"><Action kind="primary">Book now <FiArrowRight size={17} className="shrink-0" aria-hidden="true"/></Action><Action><FiHeart size={17} className="shrink-0" aria-hidden="true"/> Add to favorites</Action></div>
    </Card></div><Card className="glass padded mt-5"><h2 className="text-xl font-bold mb-2">Rental terms and conditions</h2><p className="muted">{item.terms}</p></Card>
  </main>
}
