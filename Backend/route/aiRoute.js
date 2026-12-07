const express = require("express");
const multer = require("multer");
const authMiddleware = require("../middleware/authmiddleWare");

const { uploadImageForAi } = require("../controller/imageTojson");

const { uploadeJsonData } = require("../controller/uploadJson");
const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
});

router.post(
  "/uploadImage/forAi",
  upload.single("image"),
  authMiddleware,
  uploadImageForAi,
);
router.post("/saveJson", authMiddleware, uploadeJsonData);
module.exports = router;
