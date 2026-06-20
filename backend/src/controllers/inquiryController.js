import {
  addInquiry,
  fetchInquiries,
  checkDuplicateInquiry,
} from "../services/inquiryService.js";

// CREATE INQUIRY (USER)
export const create = async (req, res) => {
  try {
    const user_id = req.user.userId;
    const { property_id, message } = req.body;

    // 🔥 DUPLICATE CHECK
    const exists = await checkDuplicateInquiry(property_id, user_id);

    if (exists) {
      return res.status(400).json({
        message: "You already sent inquiry for this property",
      });
    }

    const data = await addInquiry(property_id, user_id, message);

    res.status(201).json({
      message: "Inquiry sent successfully",
      data,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET INQUIRIES (PROPERTY OWNER ONLY)
export const getByProperty = async (req, res) => {
  try {
    const property_id = req.params.property_id;
    const user_id = req.user.userId;

    const data = await fetchInquiries(property_id, user_id);

    res.json({
      message: "Inquiries fetched",
      data,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};