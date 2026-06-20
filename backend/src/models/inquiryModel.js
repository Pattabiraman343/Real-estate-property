import pool from "../config/db.js";

// CREATE INQUIRY
export const createInquiry = async (data) => {
  const { property_id, user_id, message } = data;

  const result = await pool.query(
    `INSERT INTO inquiries (property_id, user_id, message)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [property_id, user_id, message]
  );

  return result.rows[0];
};

// GET INQUIRIES FOR PROPERTY (OWNER VALIDATION)
export const getInquiriesByProperty = async (property_id, user_id) => {
  const result = await pool.query(
    `
    SELECT i.*, u.name, u.email
    FROM inquiries i
    JOIN properties p ON p.id = i.property_id
    JOIN users u ON u.id = i.user_id
    WHERE i.property_id = $1
    AND p.user_id = $2
    ORDER BY i.created_at DESC
    `,
    [property_id, user_id]
  );

  return result.rows;
};

// DUPLICATE CHECK
export const checkDuplicateInquiryModel = async (property_id, user_id) => {
  const result = await pool.query(
    `
    SELECT * FROM inquiries
    WHERE property_id = $1 AND user_id = $2
    `,
    [property_id, user_id]
  );

  return result.rows[0];
};