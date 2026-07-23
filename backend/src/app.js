const express = require('express'); // Express framework
const multer = require('multer'); // Handles file uploads
const uploadFile = require('../services/storage.service'); // Uploads image to ImageKit
const postModel = require("./models/post.model"); // MongoDB Post model

const app = express();

app.use(express.json()); // Parses JSON request body

// Store uploaded files in RAM as a Buffer
const upload = multer({
  storage: multer.memoryStorage()
});

// Create a new post
app.post('/create-post', upload.single("image"), async (req, res) => {

  console.log(req.body); // Caption and other text fields
  console.log(req.file); // Uploaded image details

  // Upload image to ImageKit
  const result = await uploadFile(req.file.buffer);

  // Save image URL and caption in MongoDB
  const post = await postModel.create({
    image: result.url,
    caption: req.body.caption
  });

  // Send success response
  return res.status(201).json({
    message: "Post created successfully",
    post
  });
});

app.get("/posts", async (req, res) => {
  const posts=await postModel.find()

  return res.status(200).json({
    message:"Posts fetched succesfully!!",
    posts
  })
});
// Export this app/router
module.exports = app;