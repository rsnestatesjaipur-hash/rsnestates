"use client";

import { useState } from "react";
import { deleteSelectedTickets, replyToTicket } from "@/app/actions/ticket-actions";

type Ticket = { id: number; subject: string; customer?: string; status: string; messages: { author_role: string; body: string; created_at: string }[] };

export default function TicketSelection({ tickets, admin }: { tickets: Ticket[]; admin: boolean }) {
  const ids = tickets.map((ticket) => String(ticket.id));
  const [selected, setSelected] = useState<string[]>([]);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const allSelected = ids.length > 0 && selected.length === ids.length;
  const submit = async () => {
    if (!selected.length || deleting) return;
    setDeleting(true);
    const formData = new FormData();
    selected.forEach((id) => formData.append("ticketIds", id));
    try {
      await deleteSelectedTickets(formData);
      setSelected([]);
      setConfirmDelete(false);
    } finally {
      setDeleting(false);
    }
  };
  return <>
    {ids.length > 0 && <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
      <label className="flex items-center gap-3 text-sm font-medium"><input type="checkbox" checked={allSelected} onChange={(event) => setSelected(event.target.checked ? ids : [])} aria-label="Select all tickets" />Select all tickets</label>
      <div className="flex flex-wrap items-center gap-2">{confirmDelete && <><span role="alert" className="text-sm text-red-700 dark:text-red-300">Delete {selected.length} selected ticket{selected.length === 1 ? "" : "s"}?</span><button type="button" onClick={() => setConfirmDelete(false)} disabled={deleting} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium dark:border-slate-700">Cancel</button><button type="button" onClick={submit} disabled={deleting} className="rounded-lg bg-red-700 px-3 py-2 text-sm font-semibold text-white disabled:opacity-60">{deleting ? "Deleting…" : "Confirm delete"}</button></>}{!confirmDelete && <button type="button" disabled={!selected.length} onClick={() => setConfirmDelete(true)} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">Delete selected{selected.length ? ` (${selected.length})` : ""}</button>}</div>
    </div>}
    <div className="space-y-4">{tickets.map((ticket) => <article key={ticket.id} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"><div className="flex flex-wrap items-start justify-between gap-3"><label className="flex items-center gap-3"><input type="checkbox" checked={selected.includes(String(ticket.id))} onChange={() => setSelected((current) => current.includes(String(ticket.id)) ? current.filter((id) => id !== String(ticket.id)) : [...current, String(ticket.id)])} aria-label={`Select ${ticket.subject}`} /><span className="text-lg font-semibold">{ticket.subject}</span></label>{admin && <p className="text-sm text-slate-500">{ticket.customer}</p>}<span className="rounded-full bg-slate-100 px-3 py-1 text-sm capitalize dark:bg-slate-800">{ticket.status.replace("_", " ")}</span></div><div className="space-y-3">{ticket.messages.map((m, i) => <div key={i} className={`rounded-xl p-4 ${m.author_role === "admin" ? "bg-blue-50 dark:bg-blue-950/40" : "bg-slate-50 dark:bg-slate-800"}`}><div className="mb-1 flex justify-between gap-2 text-xs text-slate-500"><span>{m.author_role === "admin" ? "RSN Estates support" : "You"}</span><time>{new Date(m.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "short", timeStyle: "medium", hour12: false })}</time></div><p className="whitespace-pre-wrap text-sm">{m.body}</p></div>)}</div>{admin && <form action={replyToTicket} className="grid gap-3 border-t border-slate-200 pt-4 dark:border-slate-800"><input type="hidden" name="ticketId" value={ticket.id} /><label className="text-sm font-medium">Reply<textarea name="message" required maxLength={5000} rows={3} className="mt-1 block w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2" /></label><div className="flex flex-wrap items-center gap-3"><select name="status" defaultValue={ticket.status} className="rounded-lg border border-slate-300 bg-transparent px-3 py-2"><option value="open">Open</option><option value="in_progress">In progress</option><option value="resolved">Resolved</option></select><button className="rounded-lg bg-blue-700 px-4 py-2 font-medium text-white">Send reply</button></div></form>}</article>)}</div>
  </>;
}
