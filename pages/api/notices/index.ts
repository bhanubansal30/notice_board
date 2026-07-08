import type { NextApiRequest, NextApiResponse } from "next";
import prisma from "@/lib/prisma";
import { noticeSchema } from "@/lib/validation";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "GET") {
    try {
      // Urgent notices sorted first (alphabetically 'Urgent' > 'Normal' so desc is correct),
      // then publishDate descending (newest first).
      const notices = await prisma.notice.findMany({
        orderBy: [
          { priority: "desc" },
          { publishDate: "desc" },
        ],
      });
      return res.status(200).json(notices);
    } catch (error) {
      console.error("Failed to fetch notices:", error);
      return res.status(500).json({ error: "Failed to fetch notices" });
    }
  }

  if (req.method === "POST") {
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

      const newNotice = await prisma.notice.create({
        data: {
          title,
          body,
          category,
          priority,
          publishDate: parsedPublishDate,
          image: image || null,
        },
      });

      return res.status(201).json(newNotice);
    } catch (error) {
      console.error("Failed to create notice:", error);
      return res.status(500).json({ error: "Failed to create notice" });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ error: `Method ${req.method} not allowed` });
}