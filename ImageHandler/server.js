const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

// Serve uploaded images statically
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Multer storage config - organizes by directory and image_type
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const imageType = req.body.image_type || "general";
    const directory = req.body.directory || "default";

    const dir = path.join(__dirname, "uploads", directory, imageType);
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "_" + file.originalname.replace(/ /g, ""));
  },
});

const upload = multer({ storage });

// Upload single image
app.post("/anismart/upload/singleimage", upload.single("image_file"), (req, res) => {
  if (!req.file) return res.status(400).send({ message: "No file uploaded" });

  const imageType = req.body.image_type || "general";
  const directory = req.body.directory || "default";

  const imageUrl = `http://localhost:8081/uploads/${directory}/${imageType}/${req.file.filename}`;
  const imageName = req.file.filename;

  console.log("Image uploaded:", imageUrl);

  res.status(200).send({
    image_url: imageUrl,
    image_name: imageName,
  });
});

// Delete image(s)
app.delete("/anismart/upload/delete", (req, res) => {
  try {
    const { image_files, image_type, directory } = req.query;

    if (!image_files) return res.status(400).send({ message: "No files specified" });

    const files = Array.isArray(image_files) ? image_files : [image_files];

    files.forEach((filename) => {
      const filePath = path.join(__dirname, "uploads", directory || "default", image_type || "general", filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        console.log("Deleted:", filePath);
      }
    });

    res.status(200).send({ message: "Files deleted successfully" });
  } catch (error) {
    res.status(500).send({ message: "Error deleting files", error: error.message });
  }
});

// Upload cover image (separate field name)
app.post("/anismart/upload/coverimage", upload.single("image_cover_file"), (req, res) => {
  if (!req.file) return res.status(400).send({ message: "No file uploaded" });

  const imageType = req.body.image_type || "general";
  const directory = req.body.directory || "default";

  const imageUrl = `http://localhost:8081/uploads/${directory}/${imageType}/${req.file.filename}`;
  const imageName = req.file.filename;

  console.log("Cover image uploaded:", imageUrl);

  res.status(200).send({
    image_url: imageUrl,
    image_name: imageName,
  });
});

app.get("/", (req, res) => {
  res.json({ message: "Image Handler running!" });
});


// Upload multiple images
const uploadMultiple = multer({ storage });
app.post("/anismart/upload/multipleimages", uploadMultiple.array("image_files[]"), (req, res) => {
  if (!req.files || req.files.length === 0) 
    return res.status(400).send({ message: "No files uploaded" });

  const imageUrls = req.files.map((file) => {
    const imageType = req.body.image_type || "general";
    const directory = req.body.directory || "default";
    return {
      image_url: `http://localhost:8081/uploads/${directory}/${imageType}/${file.filename}`,
      image_name: file.filename,
    };
  });

  console.log("Multiple images uploaded:", imageUrls);
  res.status(200).send({ image_urls: imageUrls });
});

app.listen(8081, () => {
  console.log("Image Handler running on port 8081");
});
