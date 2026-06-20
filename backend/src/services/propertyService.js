import {
    searchPropertiesModel,getPaginatedProperties,
    createProperty,
    getAllProperties,
    getPropertyById,
    updateProperty,
    deleteProperty,cursorPaginationModel,getSimilarPropertiesModel,getMyPropertiesModel
  } from "../models/propertyModel.js";
  
  // CREATE
  export const addProperty = async (data, userId) => {
    return await createProperty({ ...data, user_id: userId });
  };
  
  // GET ALL
  export const fetchProperties = async () => {
    return await getAllProperties();
  };
  
  // GET BY ID
  export const fetchPropertyById = async (id) => {
    return await getPropertyById(id);
  };
  
  // UPDATE
  export const editProperty = async (id, data) => {
    return await updateProperty(id, data);
  };
  
  // DELETE
  export const removeProperty = async (id) => {
    return await deleteProperty(id);
  };
  
  // SEARCH (NEW UPGRADED)
  export const searchProperties = async (filters) => {
    return await searchPropertiesModel(filters);
  };

  export const getPropertiesCursor = async (cursor, limit) => {
    return await cursorPaginationModel(cursor, limit);
  };
  export const fetchSimilarProperties = async (propertyId) => {
    return await getSimilarPropertiesModel(propertyId);
  };
  export const fetchMyProperties = async (userId) => {
    return await getMyPropertiesModel(userId);
  };