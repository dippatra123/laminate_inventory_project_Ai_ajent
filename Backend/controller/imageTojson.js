const { generateImageJson } = require("../services/Aiservices");

const uploadImageForAi = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image",
      });
    }
    const base64Image = req.file.buffer.toString("base64");
    const mimeType = req.file.mimetype;

    const aiData = await generateImageJson(base64Image, mimeType);

    return res.status(200).json({
      success: true,
      data: aiData,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Image processing failed",
      error: error.message,
    });
  }
};
module.exports = {
  uploadImageForAi,
};
