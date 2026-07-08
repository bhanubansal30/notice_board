import React, { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { GetServerSideProps } from "next";
import prisma from "@/lib/prisma";
import Layout from "@/components/Layout";
import NoticeForm from "@/components/NoticeForm";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EditNoticeProps {
  notice: {
    id: string;
    title: string;
    body: string;
    category: "Exam" | "Event" | "General";
    priority: "Normal" | "Urgent";
    publishDate: string;
    image?: string | null;
  };
}

export default function EditNotice({ notice }: EditNoticeProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: any) => {
    try {
      setIsSubmitting(true);
      setError(null);

      const res = await fetch(`/api/notices/${notice.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        router.push("/");
      } else {
        const errorData = await res.json();
        setError(errorData.error || "Failed to update notice. Please try again.");
      }
    } catch (err) {
      console.error("Error updating notice:", err);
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
              Edit Notice
            </h1>
            <p className="text-xs text-zinc-500">
              Modify the circular and save the updates.
            </p>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-rose-50 border border-rose-100 text-rose-800 rounded-lg text-sm font-medium">
            {error}
          </div>
        )}

        <NoticeForm
          initialData={{
            title: notice.title,
            body: notice.body,
            category: notice.category,
            priority: notice.priority,
            publishDate: notice.publishDate,
            image: notice.image || "",
          }}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitButtonText="Update Notice"
        />
      </div>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.query;

  try {
    const notice = await prisma.notice.findUnique({
      where: { id: String(id) },
    });

    if (!notice) {
      return {
        notFound: true,
      };
    }

    return {
      props: {
        notice: JSON.parse(JSON.stringify(notice)),
      },
    };
  } catch (error) {
    console.error("Failed to load notice for editing:", error);
    return {
      notFound: true,
    };
  }
};