import {
    addProperty,
    fetchProperties,
    fetchPropertyById,  editProperty,
    removeProperty,searchProperties ,getPropertiesCursor,fetchSimilarProperties,fetchMyProperties
  } from "../services/propertyService.js";
  
  // CREATE PROPERTY
  export const create = async (req, res) => {
    try {
      const userId = req.user.userId;
  
      const image_url = req.file
        ? `http://localhost:5000/uploads/${req.file.filename}`
        : null;
  
      const data = await addProperty(
        { ...req.body, image_url },
        userId
      );
  
      res.status(201).json({
        message: "Property created successfully",
        data,
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  
  // GET ALL
  export const getAll = async (req, res) => {
    try {
      const data = await fetchProperties();
  
      res.json({
        message: "All properties fetched",
        data,
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  
  // GET BY ID
  export const getById = async (req, res) => {
    try {
      const data = await fetchPropertyById(req.params.id);
  
      if (!data) {
        return res.status(404).json({
          message: "Property not found",
        });
      }
  
      res.json({
        message: "Property details fetched",
        data,
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  export const update = async (req, res) => {
    try {
      const property = await fetchPropertyById(req.params.id);
  
      if (!property) {
        return res.status(404).json({
          message: "Property not found",
        });
      }
  
      if (property.user_id !== req.user.userId) {
        return res.status(403).json({
          message: "You can update only your own property",
        });
      }
  
      const data = await editProperty(req.params.id, req.body);
  
      res.json({
        message: "Property updated successfully",
        data,
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  
  // DELETE PROPERTY
  export const remove = async (req, res) => {
    try {
      const property = await fetchPropertyById(req.params.id);
  
      if (!property) {
        return res.status(404).json({
          message: "Property not found",
        });
      }
  
      if (property.user_id !== req.user.userId) {
        return res.status(403).json({
          message: "You can delete only your own property",
        });
      }
  
      const data = await removeProperty(req.params.id);
  
      res.json({
        message: "Property deleted successfully",
        data,
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  export const search = async (req, res) => {
    try {
      const result = await searchProperties(req.query);
  
      res.json({
        message: "Search completed successfully",
        data: result.data,
        pagination: result.pagination,
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  export const cursorPagination = async (req, res) => {
    try {
      const { cursor, limit } = req.query;
  
      const result = await getPropertiesCursor(cursor, parseInt(limit) || 10);
  
      res.json({
        message: "Cursor pagination success",
        data: result.data,
        nextCursor: result.nextCursor,
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  export const getSimilar = async (req, res) => {
    try {
      const data = await fetchSimilarProperties(req.params.id);
  
      res.json({
        message: "Similar properties fetched",
        data,
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  export const getMyProperties = async (req, res) => {
    try {
      const userId = req.user.userId;
  
      const data = await fetchMyProperties(userId);
  
      res.json({
        message: "My properties fetched",
        data,
      });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };