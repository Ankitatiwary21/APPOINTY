import express from "express";
import Content from "../models/Content.js";
import asyncHandler from "../middleware/asyncHandler.js";
import protect from "../middleware/auth.js";

const router = express.Router();

// ✅ POST /api/content — Create new content (authenticated)
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const { title, url, type, text } = req.body;

    if (!title || !type) {
      return res.status(400).json({
        success: false,
        message: "Title and type are required",
      });
    }

    // Use authenticated user's id
    const userId = req.user ? req.user._id : req.body.userId;

    const newContent = await Content.create({ userId, title, url, type, text });

    res.status(201).json({
      success: true,
      message: "Content created successfully",
      data: newContent,
    });
  })
);

// ✅ GET /api/content?userId=xxx — Get all content for a user (supports auth or query)
router.get(
  "/",
  asyncHandler(async (req, res) => {
    // Prefer authenticated user if present
    const userId = req.user ? req.user._id : req.query.userId;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId is required as a query parameter or request must be authenticated",
      });
    }

    const contents = await Content.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: contents.length,
      data: contents,
    });
  })
);

// ✅ PUT /api/content/:id — Update a content item (authenticated & owner)
router.put(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const content = await Content.findById(req.params.id);
    if (!content) return res.status(404).json({ success: false, message: "Content not found" });

    if (content.userId && content.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Not authorized to update this content" });
    }

    const updated = await Content.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, message: "Content updated", data: updated });
  })
);

// ✅ DELETE /api/content/:id — Delete content (authenticated & owner)
router.delete(
  "/:id",
  protect,
  asyncHandler(async (req, res) => {
    const content = await Content.findById(req.params.id);
    if (!content) return res.status(404).json({ success: false, message: "Content not found" });

    if (content.userId && content.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Not authorized to delete this content" });
    }

    await content.remove();

    res.status(200).json({ success: true, message: "Content deleted" });
  })
);

export default router;
