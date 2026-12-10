import type { ReactNode } from 'react'

export function Heading({label,title,copy,action,level=2}:{label?:string;title:string;copy?:string;action?:ReactNode;level?:1|2}) {
  const Tag=level===1?'h1':'h2'
  return <div className="section-heading"><div>{label&&<p className="eyebrow"><i/>{label}</p>}<Tag className="screen-title">{title}</Tag>{copy&&<p className="muted mt-2">{copy}</p>}</div>{action}</div>
}
