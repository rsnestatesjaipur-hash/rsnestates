"use server";

import { revalidatePath } from "next/cache";
import { createAuthClient } from "@/lib/supabase/auth-server";
import { supabaseServer } from "@/lib/supabase/server";
import { getCurrentUserRole } from "@/lib/auth/getCurrentUserRole";

async function identity() {
  const auth = await createAuthClient();
  const { data: { user } } = await auth.auth.getUser();
  const role = await getCurrentUserRole();
  if (!user || !role) throw new Error("Unauthorized");
  return { user, role };
}

export async function createTicket(formData: FormData): Promise<void> {
  const { user, role } = await identity();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  if (role !== "user") throw new Error("Only user accounts can create tickets.");
  if (subject.length < 3 || subject.length > 160 || message.length < 10 || message.length > 5000) throw new Error("Enter a subject (3–160 characters) and message (10–5000 characters).");
  const { error } = await supabaseServer.from("support_tickets").insert({ user_id: user.id, subject, status: "open", messages: [{ author_id: user.id, author_role: "user", body: message, created_at: new Date().toISOString() }] });
  if (error) throw new Error("Could not create ticket. Please try again.");
  revalidatePath("/portal/tickets");
}

export async function replyToTicket(formData: FormData): Promise<void> {
  const { user, role } = await identity();
  if (role !== "admin") throw new Error("Only administrators can reply.");
  const id = String(formData.get("ticketId") ?? "");
  const body = String(formData.get("message") ?? "").trim();
  const status = String(formData.get("status") ?? "open");
  if (!id || body.length < 1 || body.length > 5000 || !["open", "in_progress", "resolved"].includes(status)) throw new Error("Check the reply and ticket status.");
  const { data: ticket, error: readError } = await supabaseServer.from("support_tickets").select("messages").eq("id", id).single();
  if (readError || !ticket) throw new Error("Ticket not found.");
  const messages = Array.isArray(ticket.messages) ? ticket.messages : [];
  const { error } = await supabaseServer.from("support_tickets").update({ messages: [...messages, { author_id: user.id, author_role: "admin", body, created_at: new Date().toISOString() }], status }).eq("id", id);
  if (error) throw new Error("Could not update ticket.");
  revalidatePath("/portal/tickets");
}

export async function getTickets() {
  const { user, role } = await identity();
  let query = supabaseServer.from("support_tickets").select("id,user_id,subject,status,messages,created_at,updated_at").order("updated_at", { ascending: false });
  if (role !== "admin") query = query.eq("user_id", user.id);
  const { data, error } = await query;
  if (error) {
    // Supabase/PostgREST errors may not serialize in the Next.js overlay. Log
    // the scalar fields explicitly so missing schema, permissions, and query
    // errors are distinguishable in the server terminal.
    console.error("Ticket query failed", {
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
    });
    return [];
  }
  if (role !== "admin" || !data?.length) return data ?? [];
  const ids = [...new Set(data.map((t) => t.user_id))];
  const [{ data: profiles }, { data: users }] = await Promise.all([
    supabaseServer.from("profiles").select("user_id,full_name").in("user_id", ids),
    supabaseServer.auth.admin.listUsers({ perPage: 1000 }),
  ]);
  const names = new Map((profiles ?? []).map((p) => [p.user_id, p.full_name]));
  const emails = new Map((users?.users ?? []).map((u) => [u.id, u.email]));
  return data.map((t) => ({ ...t, customer: names.get(t.user_id) || emails.get(t.user_id) || t.user_id }));
}

export async function hasTicketNotifications(lastReadAt = 0): Promise<boolean> {
  const { user, role } = await identity();
  if (role === "admin") {
    const { count, error } = await supabaseServer.from("support_tickets").select("id", { count: "exact", head: true }).in("status", ["open", "in_progress"]);
    if (error) return false;
    return (count ?? 0) > 0;
  }
  if (role !== "user") return false;
  const { data, error } = await supabaseServer.from("support_tickets").select("messages").eq("user_id", user.id);
  if (error) return false;
  return (data ?? []).some((ticket) => Array.isArray(ticket.messages) && ticket.messages.some((message: any) => message.author_role === "admin" && Date.parse(message.created_at) > lastReadAt));
}

export async function deleteSelectedTickets(formData: FormData): Promise<void> {
  const { user, role } = await identity();
  if (role !== "admin" && role !== "user") throw new Error("Unauthorized");
  const ids = [...new Set(formData.getAll("ticketIds").map(String).filter((id) => /^\d+$/.test(id)))];
  if (!ids.length || ids.length > 200) throw new Error("Select between 1 and 200 tickets.");
  let query = supabaseServer.from("support_tickets").delete().in("id", ids);
  if (role !== "admin") query = query.eq("user_id", user.id);
  const { error } = await query;
  if (error) throw new Error("Could not delete selected tickets.");
  revalidatePath("/portal/tickets");
}
