import type { IconType } from 'react-icons'
import { FaHardHat, FaTractor } from 'react-icons/fa'
import { FiCamera, FiCpu, FiTruck, FiVolume2 } from 'react-icons/fi'

export type Category = [name: string, icon: IconType]
export const categories: Category[] = [
  ['Construction', FaHardHat], ['Transportation', FiTruck],
  ['Agriculture', FaTractor], ['Electronics', FiCpu], ['Event Equipment', FiVolume2],
]
export type Role = 'Customer'|'Owner'|'Admin'
export type Status = 'Approved'|'Pending'|'Rejected'
export type Item = {id:number; name:string; category:string; price:number; type:string; location:string; quantity:number; image:string; owner:string; status:Status; description:string; condition:string; brand:string; model:string; terms:string}
export const money=(v:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(v)
export const units:Record<string,string>={Daily:'day',Weekly:'week',Monthly:'month'}


