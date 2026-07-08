import React, { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Layout from "@/components/Layout";
import NoticeForm from "@/components/NoticeForm";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AddNotice() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: any) => {
    try {
      setIsSubmitting(true);
      setError(null);

      const res = await fetch("/api/notices", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        router.push("/");
      } else {
        const errorData = await res.json();
        setError(errorData.error || "Failed to create notice. Please try again.");
      }
    } catch (err) {
      console.error("Error creating notice:", err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Button variant="outline" size="icon-xs" className="cursor-pointer">
              <ArrowLeft className="size-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Publish a New Notice
            </h1>
            <p className="text-xs text-zinc-500">
              Create and pin a notice to the institutional board.
            </p>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-rose-50 border border-rose-100 text-rose-800 rounded-lg text-sm font-medium">
            {error}
          </div>
        )}

        <NoticeForm
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitButtonText="Publish Notice"
        />
      </div>
    </Layout>
  );
}
