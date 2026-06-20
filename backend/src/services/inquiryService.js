import {
  createInquiry,
  getInquiriesByProperty,
  checkDuplicateInquiryModel,
} from "../models/inquiryModel.js";

// CREATE INQUIRY
export const addInquiry = async (property_id, user_id, message) => {
  return await createInquiry({
    property_id,
    user_id,
    message,
  });
};

// GET INQUIRIES (WITH OWNERSHIP CHECK)
export const fetchInquiries = async (property_id, user_id) => {
  return await getInquiriesByProperty(property_id, user_id);
};

// DUPLICATE CHECK
export const checkDuplicateInquiry = async (property_id, user_id) => {
  return await checkDuplicateInquiryModel(property_id, user_id);
};