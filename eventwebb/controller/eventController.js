const upload = require("../config/upload");
const eventModal = require("../model/eventModal");

const createEvent = async (req, res) => {
  try {
    const { event_name, start_date, end_date, description, image, category, location, price } = req.body;
    if (!event_name || !event_name.trim()) {
      return res.status(400).json({
        success: false,
        error: "event_name is Required",
        message: "Event name field must not be empty",
      });
    }

    const newEvent = new eventModal({
      event_name: event_name.trim(),
      start_date: start_date ? new Date(start_date) : undefined,
      end_date: end_date ? new Date(end_date) : undefined,
      description: description || '',
      image: image || 'home1.jpg',
      category: category || 'General',
      location: location || 'Bangalore',
      price: price ? Number(price) : 0
    });

    const savedEvent = await newEvent.save();
    return res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: savedEvent,
    });
  } catch (err) {
    console.error("Create Event Error:", err);
    return res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
  }
};

const getAllEvents = async (req, res) => {
  try {
    const eventResult = await eventModal.find({}).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: eventResult.length,
      data: eventResult,
    });
  } catch (err) {
    console.error("Get All Events Error:", err);
    return res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
  }
};

const getEventById = async (req, res) => {
  try {
    const { event_id } = req.params;
    if (!event_id) {
      return res.status(400).json({
        success: false,
        message: "Event ID is required"
      });
    }
    const taskResult = await eventModal.findById(event_id);
    if (!taskResult) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }
    return res.status(200).json({
      success: true,
      data: taskResult,
    });
  } catch (err) {
    console.error("Get Event By ID Error:", err);
    return res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
  }
};

const updateSingleEvent = async (req, res) => {
  try {
    const { event_id } = req.params;
    const { event_name, start_date, end_date, description, image, category, location, price } = req.body;

    if (!event_id) {
      return res.status(400).json({
        success: false,
        message: "Event ID is required"
      });
    }

    const taskResult = await eventModal.findById(event_id);
    if (!taskResult) {
      return res.status(404).json({
        success: false,
        message: "Event not found"
      });
    }

    if (event_name !== undefined) taskResult.event_name = event_name.trim();
    if (start_date !== undefined) taskResult.start_date = start_date ? new Date(start_date) : undefined;
    if (end_date !== undefined) taskResult.end_date = end_date ? new Date(end_date) : undefined;
    if (description !== undefined) taskResult.description = description;
    if (image !== undefined) taskResult.image = image;
    if (category !== undefined) taskResult.category = category;
    if (location !== undefined) taskResult.location = location;
    if (price !== undefined) taskResult.price = Number(price);

    const result = await taskResult.save();
    return res.status(200).json({
      success: true,
      message: "Event updated successfully",
      data: result
    });
  } catch (err) {
    console.error("Update Event Error:", err);
    return res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
  }
};

const deleteEventById = async (req, res) => {
  try {
    const event_id = req.params.event_id || req.body.event_id || req.query.event_id;
    if (!event_id) {
      return res.status(400).json({
        success: false,
        message: "Event ID is required"
      });
    }
    const deletedTask = await eventModal.findByIdAndDelete(event_id);
    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: "Event not found or already deleted",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Event deleted successfully",
      data: deletedTask,
    });
  } catch (err) {
    console.error("Delete Event Error:", err);
    return res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
  }
};

const fileUpload = async (req, res) => {
  try {
    upload(req, res, (err) => {
      if (err) {
        return res.status(400).json({
          success: false,
          message: "File upload failed",
          error: err.message || err
        });
      }
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "No file selected"
        });
      }
      const host = req.get('host') || 'localhost:4000';
      const protocol = req.protocol || 'http';
      return res.status(200).json({
        success: true,
        message: "File uploaded successfully",
        filename: req.file.filename,
        fileurl: `${protocol}://${host}/uploads/${req.file.filename}`
      });
    });
  } catch (err) {
    console.error("File Upload Error:", err);
    return res.status(500).json({ success: false, error: err.message || "Internal Server Error" });
  }
};

module.exports = { fileUpload, createEvent, getAllEvents, getEventById, updateSingleEvent, deleteEventById };