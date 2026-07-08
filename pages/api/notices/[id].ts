import type { NextApiRequest, NextApiResponse } from "next";
import prisma from "@/lib/prisma";
import { noticeSchema } from "@/lib/validation";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { id } = req.query;

  if (typeof id !== "string") {
    return res.status(400).json({ error: "Invalid notice ID" });
  }

  // GET: Fetch details of a single notice
  if (req.method === "GET") {
    try {
      const notice = await prisma.notice.findUnique({
        where: { id },
      });

      if (!notice) {
        return res.status(404).json({ error: "Notice not found" });
      }

      return res.status(200).json(notice);
    } catch (error) {
      console.error("Failed to fetch notice:", error);
      return res.status(500).json({ error: "Failed to fetch notice" });
    }
  }

  // PUT: Update a single notice
  if (req.method === "PUT") {
    try {
      const validationResult = noticeSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Validation failed",
          details: validationResult.error.flatten(),
        });
      }

      const { title, body, category, priority, publishDate, image } =
        validationResult.data;

      const parsedPublishDate = new Date(publishDate);
      if (isNaN(parsedPublishDate.getTime())) {
        return res.status(400).json({ error: "Invalid publish date" });
      }

      const existingNotice = await prisma.notice.findUnique({
        where: { id },
      });

      if (!existingNotice) {
        return res.status(404).json({ error: "Notice not found" });
      }

      const updatedNotice = await prisma.notice.update({
        where: { id },
        data: {
          title,
          body,
          category,
          priority,
          publishDate: parsedPublishDate,
          image: image || null,
        },
      });

      return res.status(200).json(updatedNotice);
    } catch (error) {
      console.error("Failed to update notice:", error);
      return res.status(500).json({ error: "Failed to update notice" });
    }
  }

  // DELETE: Remove a notice
  if (req.method === "DELETE") {
    try {
      const existingNotice = await prisma.notice.findUnique({
        where: { id },
      });

      if (!existingNotice) {
        return res.status(404).json({ error: "Notice not found" });
      }

      await prisma.notice.delete({
        where: { id },
      });

      return res.status(200).json({ message: "Notice deleted successfully" });
    } catch (error) {
      console.error("Failed to delete notice:", error);
      return res.status(500).json({ error: "Failed to delete notice" });
    }
  }

  res.setHeader("Allow", ["GET", "PUT", "DELETE"]);
  return res.status(405).json({ error: `Method ${req.method} not allowed` });
}