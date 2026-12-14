import type { ReactNode } from 'react'
import { Action } from '@/components/action'
import { Heading } from '@/components/heading'
import { FiBox, FiCheck, FiClock, FiCreditCard, FiHeart, FiPlus, FiUser } from 'react-icons/fi'
import type { IconType } from 'react-icons'
import { Card } from '@/components/ui/card'

type NavItem = [label:string,href:string,icon:IconType]
type Metric = [label:string,count:number,icon:IconType]
const customerNav:NavItem[]=[['My Rentals','/dashboards/customer/',FiClock],['Favorites','/dashboards/customer/favorites/',FiHeart],['Profile','/dashboards/customer/profile/',FiUser]]
const ownerNav:NavItem[]=[['My Equipment','/dashboards/owner/',FiBox],['Add Equipment','/dashboards/owner/add-equipment/',FiPlus],['My Equipment Rental','/dashboards/owner/rentals/',FiClock],['My Profile','/dashboards/owner/profile/',FiUser]]
const adminNav:NavItem[]=[['All Equipment','/dashboards/admin/',FiBox],['All Users','/dashboards/admin/users/',FiUser],['All Rentals','/dashboards/admin/rentals/',FiClock],['My Profile','/dashboards/admin/profile/',FiUser]]

function Dashboard({title,label,copy,nav,active,metrics,children,action}:{title:string;label:string;copy:string;nav:NavItem[];active:string;metrics:Metric[];children:ReactNode;action?:ReactNode}) {
  return <main className="shell main">
    <div className="dash-intro"><Heading level={1} label={label} title={title} copy={copy}/><div className="flex flex-wrap items-center gap-2"><span className="demo-label">Static preview</span><Action kind="ghost">Logout</Action></div></div>
    <div className="metrics">{metrics.map(([name,count,Icon])=><Card className="glass metric" key={name}><span className="icon-tile"><Icon size={20} className="shrink-0" aria-hidden="true"/></span><div><b>{count}</b><p className="muted">{name}</p></div></Card>)}</div>
    <div className="dashboard-layout"><nav className="dash-nav glass" aria-label={label}>{nav.map(([name,href,Icon])=><a key={name} href={href} aria-current={name===active?'page':undefined} className={name===active?'active':''}><Icon size={18} className="shrink-0" aria-hidden="true"/>{name}</a>)}</nav><section className="min-w-0"><Heading title={active} action={action}/>{children}</section></div>
  </main>
}

export function CustomerFrame({active,children}:{active:string;children:ReactNode}) {
  return <Dashboard title="Welcome, Alex" label="Customer workspace" copy="Track your rentals, saved equipment, and account details." nav={customerNav} active={active} metrics={ [['My rentals',1,FiBox],['Confirmed',0,FiClock],['Saved equipment',1,FiHeart]] }>{children}</Dashboard>
}
export function OwnerFrame({active,children,action}:{active:string;children:ReactNode;action?:ReactNode}) {
  return <Dashboard title="Welcome, Jordan" label="Owner workspace" copy="Manage your listings and see how often your equipment is rented." nav={ownerNav} active={active} metrics={ [['Listings posted',4,FiBox],['Approved',3,FiCheck],['Pending review',1,FiClock],['Units booked',1,FiCreditCard]] } action={action}>{children}</Dashboard>
}
export function AdminFrame({active,children}:{active:string;children:ReactNode}) {
  return {/* <Dashboard title="Welcome, Sam" label="Admin workspace" copy="Review listings, manage users, and monitor rentals." nav={adminNav} active={active} metrics={ [['All equipment',7,FiBox],['Pending review',1,FiClock],['Registered users',4,FiUser],['Total rentals',1,FiCreditCard]] }>{children}</Dashboard> */}
}
