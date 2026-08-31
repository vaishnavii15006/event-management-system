const galleryModal = require("../model/galleryModal");

const createGallery = async (req, res) => {
  try {
    const { title, description, image, category } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        error: "title is Required",
        message: "Title field must not be empty",
      });
    }
    if (!image || !image.trim()) {
      return res.status(400).json({
        success: false,
        error: "image is Required",
        message: "Image URL or path must not be empty",
      });
    }
    const item = new galleryModal({
      title: title.trim(),
      description: description || '',
      image: image.trim(),
      category: category || 'General'
    });
    const response = await item.save();
    return res.status(201).json({
      success: true,
      message: "Gallery item created successfully",
      data: response,
    });
  } catch (err) {
    console.error("Create Gallery Error:", err);
    return res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
  }
};

const getAllGallery = async (req, res) => {
  try {
    const galleryResult = await galleryModal.find({}).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: galleryResult.length,
      data: galleryResult,
    });
  } catch (err) {
    console.error("Get All Gallery Error:", err);
    return res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
  }
};

const getGalleryById = async (req, res) => {
  try {
    const { gallery_id } = req.params;
    if (!gallery_id) {
      return res.status(400).json({
        success: false,
        message: "Gallery ID is required"
      });
    }
    const taskResult = await galleryModal.findById(gallery_id);
    if (!taskResult) {
      return res.status(404).json({
        success: false,
        message: "Gallery item not found"
      });
    }
    return res.status(200).json({
      success: true,
      data: taskResult,
    });
  } catch (err) {
    console.error("Get Gallery By ID Error:", err);
    return res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
  }
};

const updateSingleGallery = async (req, res) => {
  try {
    const { gallery_id } = req.params;
    const { title, description, image, category } = req.body;
    if (!gallery_id) {
      return res.status(400).json({
        success: false,
        message: "Gallery ID is required"
      });
    }
    const taskResult = await galleryModal.findById(gallery_id);
    if (!taskResult) {
      return res.status(404).json({
        success: false,
        message: "Gallery item not found"
      });
    }
    if (title !== undefined) taskResult.title = title.trim();
    if (description !== undefined) taskResult.description = description;
    if (image !== undefined) taskResult.image = image.trim();
    if (category !== undefined) taskResult.category = category;

    const result = await taskResult.save();
    return res.status(200).json({
      success: true,
      message: "Gallery item updated successfully",
      data: result
    });
  } catch (err) {
    console.error("Update Gallery Error:", err);
    return res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
  }
};

const deleteGalleryById = async (req, res) => {
  try {
    const gallery_id = req.params.gallery_id || req.body.gallery_id || req.query.gallery_id;
    if (!gallery_id) {
      return res.status(400).json({
        success: false,
        message: "Gallery ID is required"
      });
    }
    const deletedTask = await galleryModal.findByIdAndDelete(gallery_id);
    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: "Gallery item not found or already deleted",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Gallery item deleted successfully",
      data: deletedTask,
    });
  } catch (err) {
    console.error("Delete Gallery Error:", err);
    return res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
  }
};

module.exports = { createGallery, getAllGallery, getGalleryById, updateSingleGallery, deleteGalleryById };