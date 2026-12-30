"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";

import { checkPropertyProfileCompletion } from "@/app/actions/property-actions";

interface AddPropertyButtonProps {
  label?: string;
  className?: string;
  iconSize?: number;
}

export default function AddPropertyButton({
  label = "Add Property",
  className = "",
  iconSize = 19,
}: AddPropertyButtonProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleClick() {
    if (loading) return;

    setLoading(true);
    setMessage("");

    try {
      const result = await checkPropertyProfileCompletion();

      if (result.success) {
        router.push("/portal/properties/new");
        return;
      }

      setMessage(
        result.message || "Please complete your profile"
      );
    } catch {
      setMessage("Unable to verify your profile. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-start">
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className={`${className} disabled:cursor-not-allowed disabled:opacity-70`}
      >
        <Plus size={iconSize} />
        {loading ? "Checking..." : label}
      </button>

      {message && (
        <p
          role="alert"
          className="mt-2 text-sm font-medium text-red-600 dark:text-red-400"
        >
          {message}
        </p>
      )}
    </div>
  );
}