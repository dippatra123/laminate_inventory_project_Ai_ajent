const XLSX = require("xlsx");
const path = require("path");
const fs = require("fs");
const db = require("../config/DB");

const uploadPaper = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      error: "No file uploaded",
    });
  }

  try {
    const workBook = XLSX.readFile(req.file.path);

    const sheet = workBook.Sheets[workBook.SheetNames[0]];

    const data = XLSX.utils.sheet_to_json(sheet);

    console.log("Excel Data:", data);

    let inserted = 0;

    for (const row of data) {
      const material = row["Material"];
      const design = row["Design"];
      const paper = row["Paper Type"];

      if (!material || !design || !paper) {
        continue;
      }

      const sql = `
        INSERT INTO master_paper_type
        (material_code, design_no, paper_type)
        VALUES (?, ?, ?)
      `;

      await db.execute(sql, [material, design, paper]);

      inserted++;
    }

    return res.status(200).json({
      success: true,
      message: "File uploaded successfully",
      totalRows: data.length,
      insertedRows: inserted,
    });
  } catch (error) {
    console.error("Excel upload error:", error);

    return res.status(500).json({
      success: false,
      error: "Something went wrong",
    });
  }
};

const downloadExcelFile = async (req, res) => {
  const { From_date, to_date, remarks } = req.body;

  if (!From_date || !to_date || !remarks) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
      data: [],
    });
  }

  try {
    const mySqlQuery = `
      SELECT *
      FROM stock_post
      WHERE DATE(created_at) BETWEEN ? AND ?
      AND remarks = ?
    `;

    const [result] = await db.execute(mySqlQuery, [
      From_date,
      to_date,
      remarks,
    ]);

    if (result.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No data found",
        data: [],
      });
    }

    // Convert MySQL data to Excel
    const worksheet = XLSX.utils.json_to_sheet(result);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Stock Report");

    const filePath = path.join(__dirname, "../stock_report.xlsx");

    XLSX.writeFile(workbook, filePath);

    res.download(filePath, "stock_report.xlsx", (err) => {
      if (err) {
        console.error("Download error:", err);
      }

      // Delete temporary file after download
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    });
  } catch (error) {
    console.error("Excel download error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};
module.exports = {
  uploadPaper,
  downloadExcelFile,
};
