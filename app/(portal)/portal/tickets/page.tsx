
import { createTicket, getTickets } from "@/app/actions/ticket-actions";
import { getCurrentUserRole } from "@/lib/auth/getCurrentUserRole";
import TicketSelection from "@/components/portal/TicketSelection";

type Ticket = {
  id: number;
  subject: string;
  customer?: string;
  status: string;
  messages: {
    author_role: string;
    body: string;
    created_at: string;
  }[];
};

export default async function TicketsPage() {
  const [role, tickets] = await Promise.all([
    getCurrentUserRole(),
    getTickets(),
  ]);

  const admin = role === "admin";

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Support tickets
        </h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          {admin
            ? "Review and respond to customer support requests."
            : "Create a request and follow the conversation with our team."}
        </p>
      </header>

      {!admin && (
        <form
          action={createTicket}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 className="text-lg font-semibold">Create a ticket</h2>

          <label className="block text-sm font-medium">
            Subject
            <input
              name="subject"
              required
              minLength={3}
              maxLength={160}
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2"
            />
          </label>

          <label className="block text-sm font-medium">
            How can we help?
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={5000}
              rows={4}
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2"
            />
          </label>

          <button
            type="submit"
            className="rounded-lg bg-blue-700 px-4 py-2 font-medium text-white"
          >
            Send ticket
          </button>
        </form>
      )}

      {tickets.length === 0 ? (
        <p className="rounded-xl border border-dashed p-8 text-center text-slate-500">
          No support tickets yet.
        </p>
      ) : (
        <TicketSelection tickets={tickets as Ticket[]} admin={admin} />
      )}
    </div>
  );
}
