const express = require("express");
const router = express.Router();
const db = require("../db");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"));
  },
});

const upload = multer({ storage });

/* =========================
   POST → Add Property
========================= */
router.post("/", upload.array("photos", 5), (req, res) => {
  const { title, type, price, city, area, bedrooms, description, amenities } =
    req.body;

  const sql = `
    INSERT INTO properties
    (property_title, type, price, city, locality, bedrooms, amenities, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      title,
      type,
      price,
      city,
      area,
      bedrooms,
      JSON.stringify(amenities),
      description,
    ],
    (err, result) => {
      if (err) {
        console.error("Insert error:", err);
        return res
          .status(500)
          .json({ success: false, message: "Database error" });
      }

      const propertyId = result.insertId;

      // Insert images if available
      if (req.files && req.files.length > 0) {
        const imageValues = req.files.map((file) => [
          propertyId,
          `/uploads/${file.filename}`,
        ]);

        const imageSql = `
          INSERT INTO property_images (property_id, image_url)
          VALUES ?
        `;

        db.query(imageSql, [imageValues], (imgErr) => {
          if (imgErr) {
            console.error("Image insert error:", imgErr);
          }
        });
      }

      res.json({ success: true, id: propertyId });
    }
  );
});

/* =========================
   GET → Fetch Properties with Images
========================= */
router.get("/", (req, res) => {
  const sql = `
    SELECT 
      p.id,
      p.property_title AS title,
      p.type,
      p.price,
      p.city,
      p.locality AS area,
      p.bedrooms,
      p.amenities,
      p.description,
      pi.image_url
    FROM properties p
    LEFT JOIN property_images pi
      ON p.id = pi.property_id
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Fetch error:", err);
      return res
        .status(500)
        .json({ success: false, message: "Database error" });
    }

    const propertiesMap = {};

    results.forEach((row) => {
      if (!propertiesMap[row.id]) {
        propertiesMap[row.id] = {
          id: row.id,
          title: row.title,
          type: row.type,
          price: row.price,
          city: row.city,
          area: row.area,
          bedrooms: row.bedrooms,
          amenities: row.amenities
            ? JSON.parse(row.amenities)
            : [],
          description: row.description,
          images: [],
        };
      }

      if (row.image_url) {
        propertiesMap[row.id].images.push(row.image_url);
      }
    });

    const properties = Object.values(propertiesMap);

    res.json({ success: true, data: properties });
  });
});

module.exports = router;