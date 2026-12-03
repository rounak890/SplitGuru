'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ReceiptText } from 'lucide-react'
import { AppShell } from '@/components/app-shell'
import { Expense, getExpenses, getGroupMembers, getGroups, Group, mediaUrl } from '@/lib/api'
import { useAuth } from '@/lib/auth-context'

type Member = { id: number; group: number; user: number; username: string; role: string }

export default function ExpenseDetailsPage({ params }: { params: Promise<{ id: string; expenseId: string }> }) {
  const { tokens } = useAuth()
  const [groupId, setGroupId] = useState<number | null>(null)
  const [expenseId, setExpenseId] = useState<number | null>(null)
  const [expense, setExpense] = useState<Expense | null>(null)
  const [members, setMembers] = useState<Member[]>([])
  const [group, setGroup] = useState<Group | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    void params.then(value => {
      setGroupId(Number(value.id))
      setExpenseId(Number(value.expenseId))
    })
  }, [params])

  useEffect(() => {
    if (!tokens?.access || !groupId || !expenseId) return
    let cancelled = false
    setLoading(true)
    Promise.all([getExpenses(tokens.access, groupId), getGroupMembers(tokens.access, groupId), getGroups(tokens.access)])
      .then(([expenses, groupMembers, groups]) => {
        if (cancelled) return
        setExpense(expenses.find(item => item.id === expenseId) ?? null)
        setMembers(groupMembers)
        setGroup(groups.find(item => item.id === groupId) ?? null)
      })
      .catch(err => { if (!cancelled) setError(err instanceof Error ? err.message : 'Could not load expense details.') })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [expenseId, groupId, tokens?.access])

  const memberNames = useMemo(() => new Map(members.map(member => [member.user, member.username])), [members])
  const name = (userId: number) => memberNames.get(userId) ?? `User ${userId}`
  const money = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(value)

  return <AppShell title="Expense split">
    <Link href={`/groups/${groupId ?? ''}`} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#66657c] hover:text-[#5145d1]"><ArrowLeft size={16}/>Back to group</Link>
    {error && <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
    {loading ? <div className="h-80 animate-pulse rounded-3xl bg-white" aria-label="Loading expense details"/> : !expense ? <section className="rounded-[24px] border border-[#eeedfa] bg-white p-8 text-center"><h1 className="text-xl font-bold">Expense not found</h1><p className="mt-2 text-sm text-[#77778f]">It may have been removed or may not belong to this group.</p></section> : <>
      <section className="mb-5 rounded-[24px] border border-[#eeedfa] bg-white p-6 sm:p-8">
        <span className="grid size-12 place-items-center rounded-2xl bg-[#e8e5ff] text-[#5145d1]"><ReceiptText size={22}/></span>
        <p className="mt-5 text-xs font-bold uppercase tracking-[.14em] text-[#5d52d6]">{group?.group_name ?? `Group ${groupId}`} · {expense.category || 'Other'}</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{expense.description || 'Expense'}</h1><p className="mt-2 text-sm text-[#77778f]">Paid by <span className="font-semibold text-[#28273a]">{name(expense.paid_by)}</span></p></div><p className="text-2xl font-bold">{money(Number(expense.total_amount))}</p></div>
      </section>
      <section className="rounded-[22px] border border-[#eeedfa] bg-white p-5 sm:p-6">
        <div className="mb-5"><h2 className="text-lg font-bold">Each person’s share</h2><p className="mt-1 text-sm text-[#77778f]">The amounts recorded for this expense.</p></div>
        {expense.splits?.length ? <ul className="space-y-3">{expense.splits.map((split, index) => <li key={`${split.user}-${index}`} className="flex items-center justify-between gap-4 rounded-xl bg-[#f7f6ff] px-4 py-4"><div className="min-w-0"><p className="truncate text-sm font-semibold">{name(split.user)}</p>{split.user === expense.paid_by && <p className="mt-1 text-xs text-[#77778f]">Paid for the expense too</p>}</div><strong className="shrink-0 text-base">{money(Number(split.owed_amount))}</strong></li>)}</ul> : <p className="rounded-xl bg-[#f7f6ff] px-4 py-8 text-center text-sm text-[#77778f]">No split details were returned for this expense.</p>}
        {expense.receipt_image && <a href={mediaUrl(expense.receipt_image) ?? undefined} target="_blank" rel="noreferrer" className="mt-5 inline-flex text-sm font-semibold text-[#5145d1] underline">View bill screenshot</a>}
      </section>
    </>}
  </AppShell>
}
