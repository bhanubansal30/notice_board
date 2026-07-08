import React, { useState } from "react";
import Link from "next/link";
import { Edit2, Trash2, Calendar, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface Notice {
  id: string;
  title: string;
  body: string;
  category: string;
  priority: string;
  publishDate: string | Date;
  image?: string | null;
}

interface NoticeCardProps {
  notice: Notice;
  onDeleteTrigger: (id: string) => void;
}

export default function NoticeCard({ notice, onDeleteTrigger }: NoticeCardProps) {
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const formattedDate = new Date(notice.publishDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Exam":
        return "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-900/50";
      case "Event":
        return "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-900/50";
      default:
        return "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-900/50";
    }
  };

  const isUrgent = notice.priority === "Urgent";

  return (
    <>
      <div
        className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border bg-white dark:bg-zinc-900 p-5 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer ${
          isUrgent
            ? "border-rose-200 dark:border-rose-950 ring-1 ring-rose-500/20"
            : "border-zinc-200 dark:border-zinc-800"
        }`}
        onClick={() => setIsDetailOpen(true)}
      >
        {/* Urgent Badge Background Glow */}
        {isUrgent && (
          <div className="absolute top-0 right-0 h-1 w-full bg-rose-500" />
        )}

        <div className="space-y-3">
          {/* Header row: Category & Priority */}
          <div className="flex items-center justify-between">
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getCategoryColor(
                notice.category
              )}`}
            >
              {notice.category}
            </span>

            {isUrgent && (
              <span className="flex items-center gap-1 bg-rose-500 text-white text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full shadow-sm">
                <AlertCircle className="size-3" />
                Urgent
              </span>
            )}
          </div>

          {/* Optional Image */}
          {notice.image && (
            <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800">
              <img
                src={notice.image}
                alt={notice.title}
                className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          )}

          {/* Title & Body */}
          <div className="space-y-1">
            <h3 className="font-bold text-zinc-950 dark:text-white line-clamp-1 group-hover:text-rose-600 transition-colors">
              {notice.title}
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
              {notice.body}
            </p>
          </div>
        </div>

        {/* Footer row: Date & Actions */}
        <div
          className="flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800/80 pt-3 mt-4"
          onClick={(e) => e.stopPropagation()} // Prevent card click on actions row
        >
          <div className="flex items-center gap-1.5 text-zinc-400 text-xs font-medium">
            <Calendar className="size-3.5" />
            {formattedDate}
          </div>

          <div className="flex items-center gap-1.5">
            <Link href={`/edit/${notice.id}`}>
              <Button
                variant="outline"
                size="icon-xs"
                className="text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
                title="Edit Notice"
              >
                <Edit2 className="size-3.5" />
              </Button>
            </Link>

            <Button
              variant="destructive"
              size="icon-xs"
              className="text-rose-500 hover:text-rose-600 cursor-pointer"
              onClick={() => onDeleteTrigger(notice.id)}
              title="Delete Notice"
            >
              <Trash2 className="size-3.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Detail Dialog Popup */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl max-w-lg p-6 overflow-hidden">
          <DialogHeader className="space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getCategoryColor(
                  notice.category
                )}`}
              >
                {notice.category}
              </span>
              {isUrgent && (
                <span className="flex items-center gap-1 bg-rose-500 text-white text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full">
                  <AlertCircle className="size-3" />
                  Urgent
                </span>
              )}
              <span className="text-xs text-zinc-400 font-medium ml-auto flex items-center gap-1">
                <Calendar className="size-3.5" />
                {formattedDate}
              </span>
            </div>
            <DialogTitle className="text-xl font-bold text-zinc-950 dark:text-white leading-tight">
              {notice.title}
            </DialogTitle>
          </DialogHeader>

          {notice.image && (
            <div className="my-4 overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800 max-h-64">
              <img
                src={notice.image}
                alt={notice.title}
                className="w-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          )}

          <div className="mt-4 max-h-[300px] overflow-y-auto pr-1">
            <p className="text-sm text-zinc-600 dark:text-zinc-350 leading-relaxed whitespace-pre-wrap">
              {notice.body}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}