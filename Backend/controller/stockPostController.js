require("dotenv").config();

const db = require("../config/DB");

const stock_post = async (req, res) => {
  try {
    const userName = req.user.userName;

    const [data] = await db.execute(
      "SELECT * FROM stock_post WHERE stock_post_by = ?",
      [userName],
    );

    return res.status(200).json({
      success: true,
      data: data,
    });
  } catch (error) {
    console.error("Get stock error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const rackWiseSearch = async (req, res) => {
  const { remarks, rack_no } = req.body;

  if (!remarks || !rack_no) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
      data: [],
    });
  }

  try {
    const [rows] = await db.execute(
      "SELECT * FROM stock_post WHERE remarks = ? AND rack_no = ?",
      [remarks, rack_no],
    );

    if (rows.length === 0) {
      return res.status(200).json({
        success: false,
        message: "No data found",
        data: [],
      });
    }

    return res.status(200).json({
      success: true,
      message: "Data fetched successfully",
      data: rows,
    });
  } catch (error) {
    console.error("Rack wise search error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
      data: [],
    });
  }
};

const stockPost = async (req, res) => {
  const { rack_no, design_no, number_of_sheet, resin_type, remarks } = req.body;

  // Comes from JWT through authMiddleware
  const stock_post_by = req.user.userName;

  // ================= BASIC VALIDATION =================

  if (
    !rack_no ||
    !design_no ||
    !number_of_sheet ||
    !resin_type ||
    !stock_post_by
  ) {
    return res.status(400).json({
      message: "Fill all fields",
    });
  }

  try {
    // ================= GET PAPER TYPE =================

    const [paperRows] = await db.execute(
      `SELECT paper_type
       FROM master_paper_type
       WHERE design_no = ?
       LIMIT 1`,
      [design_no],
    );

    if (paperRows.length === 0) {
      return res.status(404).json({
        message: "Design not found in master table",
      });
    }

    const paper_type = paperRows[0].paper_type;

    // ================= RESIN MAPPING =================

    const resinMap = {
      MF0: "LRMF0",
      MFL: "LRMFL",
      MFP: "LRMFP",
      PF0: "LRPF0",
      PFP: "LRPFP",
      Roh: "00000",
    };

    const resin_final = resinMap[resin_type];

    if (!resin_final) {
      return res.status(400).json({
        message: "Invalid Resin Type",
      });
    }

    // ================= PAD DESIGN =================

    const designPad = String(design_no).padStart(5, "0");

    // ================= MATERIAL CODE =================

    const material_code = `${paper_type}${resin_final}-${designPad}`;

    console.log("Stock posted by:", stock_post_by);
    console.log("Material code:", material_code);

    // ================= INSERT INTO DB =================

    await db.execute(
      `INSERT INTO stock_post
      (
        rack_no,
        design_no,
        number_of_sheet,
        resin_type,
        remarks,
        paper_type,
        material_code,
        stock_post_by
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        rack_no,
        design_no,
        number_of_sheet,
        resin_type,
        remarks,
        paper_type,
        material_code,
        stock_post_by,
      ],
    );

    // ================= RESPONSE =================

    return res.status(200).json({
      success: true,
      message: "Stock saved successfully",
      data: {
        paper_type,
        resin_type,
        resin_final,
        material_code,
      },
    });
  } catch (err) {
    console.error("Server Error:", err);

    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
const deleteStockPost = async (req, res) => {
  try {
    const id = req.params.id;

    const [result] = await db.execute(
      "DELETE FROM stock_post WHERE idstock_post = ?",
      [id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Stock data not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Data deleted successfully",
    });
  } catch (err) {
    console.error("Delete error:", err);

    return res.status(500).json({
      success: false,
      error: "Delete failed",
    });
  }
};
module.exports = {
  stock_post,
  rackWiseSearch,
  stockPost,
  deleteStockPost,
};
