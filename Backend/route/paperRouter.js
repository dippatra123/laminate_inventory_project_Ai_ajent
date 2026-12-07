const express = require("express");
const authMiddleware = require("../middleware/authmiddleWare");
const upload = require("../middleware/upload");
const {
  uploadPaper,
  downloadExcelFile,
} = require("../controller/papercontroller");

const router = express.Router();

router.post(
  "/upload_paper",
  authMiddleware,
  upload.single("file"),
  uploadPaper,
);
router.post("/download-excel-file", authMiddleware, downloadExcelFile);

module.exports = router;
