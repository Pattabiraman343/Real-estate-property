import pool from "../config/db.js";

// Create property
export const createProperty = async (data) => {
  const {
    title,
    description,
    price,
    city,
    property_type,
    bedrooms,
    image_url,
    user_id,
  } = data;

  const query = `
    INSERT INTO properties 
    (title, description, price, city, property_type, bedrooms, image_url, user_id)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
    RETURNING *;
  `;

  const values = [
    title,
    description,
    price,
    city,
    property_type,
    bedrooms,
    image_url,
    user_id,
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
};

// Get all properties
export const getAllProperties = async () => {
  const result = await pool.query(
    "SELECT * FROM properties ORDER BY created_at DESC"
  );
  return result.rows;
};

// Get property by id
export const getPropertyById = async (id) => {
    const query = `
      SELECT 
        p.*,
        u.name as owner_name,
        u.email as owner_email
      FROM properties p
      JOIN users u ON p.user_id = u.id
      WHERE p.id = $1
    `;
  
    const result = await pool.query(query, [id]);
    return result.rows[0];
  };

export const updateProperty = async (id, data) => {
    const {
      title,
      description,
      price,
      city,
      property_type,
      bedrooms,
      image_url,
    } = data;
  
    const query = `
      UPDATE properties
      SET title=$1,
          description=$2,
          price=$3,
          city=$4,
          property_type=$5,
          bedrooms=$6,
          image_url=$7
      WHERE id=$8
      RETURNING *;
    `;
  
    const values = [
      title,
      description,
      price,
      city,
      property_type,
      bedrooms,
      image_url,
      id,
    ];
  
    const result = await pool.query(query, values);
    return result.rows[0];
  };
  
  export const deleteProperty = async (id) => {
    const result = await pool.query(
      "DELETE FROM properties WHERE id = $1 RETURNING *",
      [id]
    );
  
    return result.rows[0];
  };
  
  /**
 * SEARCH + FILTER + SORT + PAGINATION (PRO LEVEL)
 */
  export const searchPropertiesModel = async (filters) => {
    let baseQuery = "FROM properties WHERE 1=1";
    const values = [];
    let i = 1;
  
    // CITY (ILIKE FIXED)
    if (filters.city) {
      baseQuery += ` AND city ILIKE $${i}`;
      values.push(`%${filters.city}%`);
      i++;
    }
  
    // PROPERTY TYPE
    if (filters.property_type) {
      baseQuery += ` AND property_type = $${i}`;
      values.push(filters.property_type);
      i++;
    }
  
    // BEDROOMS
    if (filters.bedrooms) {
      baseQuery += ` AND bedrooms = $${i}`;
      values.push(Number(filters.bedrooms));
      i++;
    }
  
    // PRICE RANGE
    if (filters.minPrice) {
      baseQuery += ` AND price >= $${i}`;
      values.push(Number(filters.minPrice));
      i++;
    }
  
    if (filters.maxPrice) {
      baseQuery += ` AND price <= $${i}`;
      values.push(Number(filters.maxPrice));
      i++;
    }
  
    // SORTING
    let orderBy = " ORDER BY created_at DESC";
    if (filters.sort === "price_asc") orderBy = " ORDER BY price ASC";
    if (filters.sort === "price_desc") orderBy = " ORDER BY price DESC";
  
    // PAGINATION
    const page = parseInt(filters.page) || 1;
    const limit = parseInt(filters.limit) || 10;
    const offset = (page - 1) * limit;
  
    // MAIN QUERY
    const dataQuery = `
      SELECT id, title, description, price, city, property_type, bedrooms, image_url, created_at
      ${baseQuery}
      ${orderBy}
      LIMIT $${i} OFFSET $${i + 1}
    `;
  
    const dataValues = [...values, limit, offset];
  
    // ✅ FIXED COUNT QUERY (IMPORTANT)
    const countQuery = `
      SELECT COUNT(*) ${baseQuery}
    `;
  
    const [dataResult, countResult] = await Promise.all([
      pool.query(dataQuery, dataValues),
      pool.query(countQuery, values),
    ]);
  
    const total = parseInt(countResult.rows[0].count);
  
    return {
      data: dataResult.rows.map((p) => ({
        ...p,
        price: Number(p.price), // ✅ FIXED PRICE TYPE
      })),
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  };
  export const getMyPropertiesModel = async (userId) => {
    const result = await pool.query(
      `SELECT * 
       FROM properties 
       WHERE user_id = $1 
       ORDER BY created_at DESC`,
      [userId]
    );
  
    return result.rows.map((p) => ({
      ...p,
      price: Number(p.price), // consistent type
    }));
  };
  export const cursorPaginationModel = async (cursor, limit = 10) => {
    let query = `
      SELECT id, title, price, city, property_type, bedrooms, image_url, created_at
      FROM properties
    `;
  
    const values = [];
    let i = 1;
  
    if (cursor) {
      query += ` WHERE id < $${i}`;
      values.push(cursor);
      i++;
    }
  
    query += ` ORDER BY id DESC LIMIT $${i}`;
    values.push(limit);
  
    const result = await pool.query(query, values);
  
    return {
      data: result.rows,
      nextCursor: result.rows.length
        ? result.rows[result.rows.length - 1].id
        : null,
    };
  };
  export const getPaginatedProperties = async (query, values, page, limit) => {
    const offset = (page - 1) * limit;
  
    const finalQuery = `${query} LIMIT $${values.length + 1} OFFSET $${values.length + 2}`;
  
    const result = await pool.query(finalQuery, [...values, limit, offset]);
  
    // COUNT QUERY (IMPORTANT)
    const countQuery = `
      SELECT COUNT(*) FROM properties WHERE 1=1
    `;
  
    const countResult = await pool.query(countQuery);
    const total = parseInt(countResult.rows[0].count);
  
    return {
      data: result.rows,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  };

  export const getSimilarPropertiesModel = async (propertyId) => {
    const propertyRes = await pool.query(
      "SELECT * FROM properties WHERE id = $1",
      [propertyId]
    );
  
    const property = propertyRes.rows[0];
    if (!property) return [];
  
    const minPrice = property.price * 0.8;
    const maxPrice = property.price * 1.2;
  
    const query = `
      SELECT id, title, price, city, property_type, bedrooms, image_url
      FROM properties
      WHERE id != $1
        AND (
          city ILIKE $2
          OR property_type = $3
        )
        AND price BETWEEN $4 AND $5
      ORDER BY ABS(price - $6)
      LIMIT 6;
    `;
  
    const values = [
      propertyId,
      `%${property.city}%`,   // ✅ ILIKE FIX
      property.property_type,
      minPrice,
      maxPrice,
      property.price,
    ];
  
    const result = await pool.query(query, values);
  
    return result.rows.map((p) => ({
      ...p,
      price: Number(p.price), // ✅ FIXED
    }));
  };
  