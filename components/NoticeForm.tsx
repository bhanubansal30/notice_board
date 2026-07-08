import React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { noticeSchema } from "@/lib/validation";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";

type NoticeFormData = z.infer<typeof noticeSchema>;

interface NoticeFormProps {
  initialData?: Partial<NoticeFormData>;
  onSubmit: (data: NoticeFormData) => Promise<void>;
  isSubmitting: boolean;
  submitButtonText?: string;
}

export default function NoticeForm({
  initialData,
  onSubmit,
  isSubmitting,
  submitButtonText = "Save Notice",
}: NoticeFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<NoticeFormData>({
    resolver: zodResolver(noticeSchema),
    defaultValues: {
      title: initialData?.title || "",
      body: initialData?.body || "",
      category: initialData?.category || "General",
      priority: initialData?.priority || "Normal",
      publishDate: initialData?.publishDate
        ? new Date(initialData.publishDate).toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0],
      image: initialData?.image || "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl mx-auto bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
      {/* Title */}
      <div className="space-y-2">
        <Label htmlFor="title" className="text-zinc-700 dark:text-zinc-300">
          Title <span className="text-rose-500">*</span>
        </Label>
        <Input
          id="title"
          placeholder="e.g. Final Semester Examination Schedule"
          className={errors.title ? "border-rose-500 focus-visible:ring-rose-500/20" : ""}
          {...register("title")}
        />
        {errors.title && (
          <p className="text-xs text-rose-500 font-medium">{errors.title.message}</p>
        )}
      </div>

      {/* Body */}
      <div className="space-y-2">
        <Label htmlFor="body" className="text-zinc-700 dark:text-zinc-300">
          Body <span className="text-rose-500">*</span>
        </Label>
        <Textarea
          id="body"
          placeholder="Enter the details of the notice here..."
          className={`min-h-[120px] ${
            errors.body ? "border-rose-500 focus-visible:ring-rose-500/20" : ""
          }`}
          {...register("body")}
        />
        {errors.body && (
          <p className="text-xs text-rose-500 font-medium">{errors.body.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Category */}
        <div className="space-y-2">
          <Label htmlFor="category" className="text-zinc-700 dark:text-zinc-300">
            Category <span className="text-rose-500">*</span>
          </Label>
          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={(val) => field.onChange(val)}
              >
                <SelectTrigger className="w-full h-10 px-3 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-transparent">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-md p-1">
                  <SelectItem value="Exam">Exam</SelectItem>
                  <SelectItem value="Event">Event</SelectItem>
                  <SelectItem value="General">General</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          {errors.category && (
            <p className="text-xs text-rose-500 font-medium">
              {errors.category.message}
            </p>
          )}
        </div>

        {/* Priority */}
        <div className="space-y-2">
          <Label htmlFor="priority" className="text-zinc-700 dark:text-zinc-300">
            Priority <span className="text-rose-500">*</span>
          </Label>
          <Controller
            name="priority"
            control={control}
            render={({ field }) => (
              <div className="grid grid-cols-2 gap-2 bg-zinc-100 dark:bg-zinc-800/50 p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => field.onChange("Normal")}
                  className={`py-1.5 text-xs font-semibold rounded-md transition-all ${
                    field.value === "Normal"
                      ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300"
                  }`}
                >
                  Normal
                </button>
                <button
                  type="button"
                  onClick={() => field.onChange("Urgent")}
                  className={`py-1.5 text-xs font-semibold rounded-md transition-all ${
                    field.value === "Urgent"
                      ? "bg-rose-500 text-white shadow-sm"
                      : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300"
                  }`}
                >
                  Urgent
                </button>
              </div>
            )}
          />
          {errors.priority && (
            <p className="text-xs text-rose-500 font-medium">
              {errors.priority.message}
            </p>
          )}
        </div>

        {/* Publish Date */}
        <div className="space-y-2">
          <Label htmlFor="publishDate" className="text-zinc-700 dark:text-zinc-300">
            Publish Date <span className="text-rose-500">*</span>
          </Label>
          <Input
            id="publishDate"
            type="date"
            className={`h-10 ${
              errors.publishDate ? "border-rose-500 focus-visible:ring-rose-500/20" : ""
            }`}
            {...register("publishDate")}
          />
          {errors.publishDate && (
            <p className="text-xs text-rose-500 font-medium">
              {errors.publishDate.message}
            </p>
          )}
        </div>

        {/* Image URL */}
        <div className="space-y-2">
          <Label htmlFor="image" className="text-zinc-700 dark:text-zinc-300">
            Image URL <span className="text-zinc-400 text-xs">(Optional)</span>
          </Label>
          <Input
            id="image"
            type="url"
            placeholder="https://example.com/image.jpg"
            className={`h-10 ${
              errors.image ? "border-rose-500 focus-visible:ring-rose-500/20" : ""
            }`}
            {...register("image")}
          />
          {errors.image && (
            <p className="text-xs text-rose-500 font-medium">{errors.image.message}</p>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-rose-600 hover:bg-rose-700 text-white h-10 px-6 font-semibold rounded-lg shadow-lg shadow-rose-600/20 transition-all cursor-pointer flex items-center justify-center gap-2"
        >
          {isSubmitting && <Loader2 className="size-4 animate-spin" />}
          {submitButtonText}
        </Button>
      </div>
    </form>
  );
}