import React, { useState, useEffect } from "react";
import Link from "next/link";
import Layout from "@/components/Layout";
import NoticeCard from "@/components/NoticeCard";
import ConfirmModal from "@/components/ConfirmModal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Search,
  Plus,
  Loader2,
  Megaphone,
  AlertCircle,
  BookOpen,
  Calendar,
  Layers,
  Inbox,
  FilterX,
} from "lucide-react";

interface Notice {
  id: string;
  title: string;
  body: string;
  category: string;
  priority: string;
  publishDate: string;
  image?: string | null;
}

export default function Home() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPriority, setSelectedPriority] = useState("All");

  // Deletion state
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchNotices = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/notices");
      if (res.ok) {
        const data = await res.json();
        setNotices(data);
      }
    } catch (error) {
      console.error("Failed to fetch notices:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    try {
      setIsDeleting(true);
      const res = await fetch(`/api/notices/${deleteId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        // Optimistically update UI or refetch
        setNotices((prev) => prev.filter((n) => n.id !== deleteId));
      } else {
        console.error("Failed to delete notice");
      }
    } catch (error) {
      console.error("Error deleting notice:", error);
    } finally {
      setIsDeleting(false);
      setDeleteId(null);
    }
  };

  // Compute stats based on all loaded notices
  const stats = {
    total: notices.length,
    urgent: notices.filter((n) => n.priority === "Urgent").length,
    exam: notices.filter((n) => n.category === "Exam").length,
    event: notices.filter((n) => n.category === "Event").length,
    general: notices.filter((n) => n.category === "General").length,
  };

  // Filter notices based on user selection
  const filteredNotices = notices.filter((notice) => {
    const matchesSearch =
      notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notice.body.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || notice.category === selectedCategory;
    const matchesPriority =
      selectedPriority === "All" || notice.priority === selectedPriority;

    return matchesSearch && matchesCategory && matchesPriority;
  });

  return (
    <Layout>
      <div className="space-y-8">
        {/* Top Banner / Stats Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
              Institutional Notice Board
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Important circulars, events, and examination notices for students and staff.
            </p>
          </div>
          <Link href="/add">
            <Button className="bg-rose-600 hover:bg-rose-700 text-white h-10 px-5 font-semibold rounded-lg shadow-lg shadow-rose-600/20 cursor-pointer">
              <Plus className="size-4 mr-2" />
              Create New Notice
            </Button>
          </Link>
        </div>

        {/* Statistics Section */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Total notices */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 rounded-xl shadow-xs flex items-center gap-4">
            <div className="p-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-lg">
              <Layers className="size-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-zinc-900 dark:text-white">{stats.total}</p>
              <p className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Total</p>
            </div>
          </div>

          {/* Urgent Notices */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 rounded-xl shadow-xs flex items-center gap-4">
            <div className="p-3 bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 rounded-lg">
              <AlertCircle className="size-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-zinc-900 dark:text-white">{stats.urgent}</p>
              <p className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Urgent</p>
            </div>
          </div>

          {/* Exam notices */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 rounded-xl shadow-xs flex items-center gap-4">
            <div className="p-3 bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 rounded-lg">
              <BookOpen className="size-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-zinc-900 dark:text-white">{stats.exam}</p>
              <p className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Exams</p>
            </div>
          </div>

          {/* Event notices */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 rounded-xl shadow-xs flex items-center gap-4">
            <div className="p-3 bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 rounded-lg">
              <Calendar className="size-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-zinc-900 dark:text-white">{stats.event}</p>
              <p className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Events</p>
            </div>
          </div>

          {/* General notices */}
          <div className="col-span-2 lg:col-span-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 rounded-xl shadow-xs flex items-center gap-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 rounded-lg">
              <Megaphone className="size-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-zinc-900 dark:text-white">{stats.general}</p>
              <p className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">General</p>
            </div>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 rounded-xl shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-2.5 size-4 text-zinc-400" />
            <Input
              placeholder="Search notices..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-10 w-full"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Category Filters */}
            <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-800/50 p-1 rounded-lg w-full sm:w-auto overflow-x-auto">
              {["All", "Exam", "Event", "General"].map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all whitespace-nowrap cursor-pointer ${
                    selectedCategory === category
                      ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Priority Filters */}
            <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-800/50 p-1 rounded-lg w-full sm:w-auto overflow-x-auto">
              {["All", "Normal", "Urgent"].map((priority) => (
                <button
                  key={priority}
                  onClick={() => setSelectedPriority(priority)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all whitespace-nowrap cursor-pointer ${
                    selectedPriority === priority
                      ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300"
                  }`}
                >
                  {priority === "All" ? "All Priorities" : priority}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Notices Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Loader2 className="size-8 animate-spin text-rose-600" />
            <p className="text-sm font-medium text-zinc-500">Loading notices...</p>
          </div>
        ) : filteredNotices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotices.map((notice) => (
              <NoticeCard
                key={notice.id}
                notice={notice}
                onDeleteTrigger={(id) => setDeleteId(id)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl p-12 text-center bg-white dark:bg-zinc-900/50">
            {searchQuery || selectedCategory !== "All" || selectedPriority !== "All" ? (
              <>
                <div className="p-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 rounded-full mb-4">
                  <FilterX className="size-6" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">
                  No matching notices found
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mb-4">
                  Try adjusting your search terms or filters to find what you are looking for.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                    setSelectedPriority("All");
                  }}
                  className="cursor-pointer"
                >
                  Reset Filters
                </Button>
              </>
            ) : (
              <>
                <div className="p-3 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 rounded-full mb-4">
                  <Inbox className="size-6" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">
                  No notices published yet
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-sm mb-6">
                  Publish important exams, schedules, or updates to keep students and staff informed.
                </p>
                <Link href="/add">
                  <Button className="bg-rose-600 hover:bg-rose-700 text-white cursor-pointer">
                    <Plus className="size-4 mr-2" />
                    Publish the First Notice
                  </Button>
                </Link>
              </>
            )}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteId !== null}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Notice"
        description="Are you absolutely sure you want to delete this notice? This action cannot be undone."
      />
    </Layout>
  );
}
