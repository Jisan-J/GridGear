import type { ReactNode } from 'react'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export function DataTable({headers,rows}:{headers:string[];rows:ReactNode[][]}) {
  return <Card className="glass table-shell"><Table><TableHeader><TableRow>{headers.map(h=><TableHead scope="col" key={h}>{h}</TableHead>)}</TableRow></TableHeader><TableBody>{rows.map((row,i)=><TableRow key={i}>{row.map((value,j)=><TableCell key={j}>{value}</TableCell>)}</TableRow>)}</TableBody></Table></Card>
}
