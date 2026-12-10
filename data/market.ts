import type { IconType } from 'react-icons'
import { FaHardHat, FaTractor } from 'react-icons/fa'
import { FiCamera, FiCpu, FiTruck, FiVolume2 } from 'react-icons/fi'

export type Category = [name: string, icon: IconType]
export const categories: Category[] = [
  ['Construction', FaHardHat], ['Photography', FiCamera], ['Transportation', FiTruck],
  ['Agriculture', FaTractor], ['Electronics', FiCpu], ['Event Equipment', FiVolume2],
]
export type Role = 'Customer'|'Owner'|'Admin'
export type Status = 'Approved'|'Pending'|'Rejected'
export type Item = {id:number; name:string; category:string; price:number; type:string; location:string; quantity:number; image:string; owner:string; status:Status; description:string; condition:string; brand:string; model:string; terms:string}
export const money=(v:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(v)
export const units:Record<string,string>={Daily:'day',Weekly:'week',Monthly:'month'}
const seed = [
  ['CAT 306 CR Mini Excavator',285,'Austin, TX','CAT','306 CR','Compact and powerful, this tracked excavator makes light work of trenching, grading, and tight jobsite access.'],
  ['Sony Alpha A7 IV Kit',85,'Los Angeles, CA','Sony','A7 IV','A full-frame mirrorless camera kit with a versatile zoom lens, ideal for shoots, events, and independent productions.'],
  ['Ford Ranger 4×4',120,'Denver, CO','Ford','Ranger','A capable four-wheel-drive pickup for hauling gear, navigating job sites, and weekend projects.'],
  ['John Deere 5075E Tractor',245,'Des Moines, IA','John Deere','5075E','A dependable utility tractor for field work, material handling, and general property maintenance.'],
  ['Honda EU7000iS Generator',65,'Austin, TX','Honda','EU7000iS','Quiet portable power for tools, outdoor productions, and temporary jobsite setups.'],
  ['JBL Professional PA System',95,'Nashville, TN','JBL','PRX','A flexible speaker setup for live performances, parties, and speaking events.'],
] as const
export const initialItems: Item[] = seed.map(([name,price,location,brand,model,description],i)=>({id:i+1,name,price,location,brand,model,description,category:categories[i][0],type:'Daily',quantity:i===1?3:i===4?0:2,image:`/images/gear-${i}.webp`,owner:i%2===0?'owner':'studio',status:'Approved',condition:'Excellent',terms:'Return equipment clean and in its original condition. Follow the owner’s operating guidelines and report any damage before return.'}))
initialItems.push({...initialItems[0],id:7,name:'CAT 305 Compact Excavator',model:'305',status:'Pending',price:220})
export const initialMembers:{name:string;email:string;role:Role}[]=[
  {name:'Alex Morgan',email:'alex@example.com',role:'Customer'},
  {name:'Jordan Lee',email:'jordan@example.com',role:'Owner'},
  {name:'Sam Rivera',email:'sam@example.com',role:'Admin'},
  {name:'Studio Supply Co.',email:'studio@example.com',role:'Owner'},
]
