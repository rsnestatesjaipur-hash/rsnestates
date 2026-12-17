"use client";

import Link from "next/link";
import { ComponentType, useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import { hasTicketNotifications } from "@/app/actions/ticket-actions";

export default function TicketNavigationLink({
  href, title, Icon, active, onClick,
}: {
  href: string; title: string; Icon: ComponentType<{ size?: number; className?: string }>;
  active: boolean; onClick: () => void;
}) {
  const pathname = usePathname();
  const [highlight, setHighlight] = useState(false);
  const check = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const key = `ticket-read:${user.id}`;
    const lastRead = Number(localStorage.getItem(key) ?? 0);
    setHighlight(await hasTicketNotifications(lastRead));
  }, []);

  useEffect(() => {
    void check();
    const timer = window.setInterval(() => void check(), 30000);
    const channel = supabase.channel("ticket-nav-updates")
      .on("postgres_changes", { event: "*", schema: "public", table: "support_tickets" }, () => void check())
      .subscribe();
    return () => { window.clearInterval(timer); void supabase.removeChannel(channel); };
  }, [check]);

  useEffect(() => {
    if (pathname === href) {
      const read = async () => {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) localStorage.setItem(`ticket-read:${user.id}`, String(Date.now()));
        setHighlight(false);
        window.setTimeout(() => void check(), 500);
      };
      void read();
    }
  }, [pathname, href, check]);

  return <Link href={href} onClick={onClick} className={["group flex items-center gap-4 rounded-2xl px-5 py-4 text-base font-medium transition-all duration-200", active ? "bg-blue-600 text-white shadow-lg" : highlight ? "animate-pulse bg-amber-100 text-amber-950 ring-2 ring-amber-400 dark:bg-amber-500/20 dark:text-amber-100" : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"].join(" ")}>
    <Icon size={22} className={active ? "text-white" : highlight ? "text-amber-600 dark:text-amber-300" : "text-slate-500 group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-white"} />
    <span>{title}</span>{highlight && <span className="ml-auto h-2.5 w-2.5 rounded-full bg-amber-500" aria-label="Ticket needs attention" />}
  </Link>;
}
