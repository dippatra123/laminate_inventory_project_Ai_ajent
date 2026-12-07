const db = require("../config/DB");

const uploadeJsonData = async (req, res) => {
  try {
    const data = req.body;
    const StockPosted = req.user?.userName;
    console.log("req.user:", req.user);
    console.log("Logged in user:", StockPosted);
    if (!Array.isArray(data) || data.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide JSON data",
      });
    }

    const resinMap = {
      MF0: "LRMF0",
      MFL: "LRMFL",
      MFP: "LRMFP",
      PF0: "LRPF0",
      PFP: "LRPFP",
      Roh: "00000",
    };

    const finalData = [];

    for (const ele of data) {
      const { rack_no, design_no, number_of_sheet, resin_type, remarks } = ele;

      if (
        rack_no == null ||
        design_no == null ||
        number_of_sheet == null ||
        !resin_type
      ) {
        return res.status(400).json({
          success: false,
          message: "Required fields are missing",
          record: ele,
        });
      }

      const [paperRows] = await db.execute(
        `SELECT paper_type
         FROM master_paper_type
         WHERE design_no = ?
         LIMIT 1`,
        [design_no],
      );

      if (paperRows.length === 0) {
        return res.status(404).json({
          success: false,
          message: `Design ${design_no} not found in master_paper_type`,
        });
      }

      const paper_type = paperRows[0].paper_type;

      const resin_final = resinMap[resin_type];

      if (!resin_final) {
        return res.status(400).json({
          success: false,
          message: `Invalid Resin Type: ${resin_type}`,
        });
      }

      const designPad = String(design_no).padStart(5, "0");

      const material_code = `${paper_type}${resin_final}-${designPad}`;

      const finalRecord = {
        rack_no,
        design_no,
        number_of_sheet,
        resin_type,
        resin_final,
        remarks,
        paper_type,
        material_code,
        stock_post_by: StockPosted,
      };

      finalData.push(finalRecord);
    }

    for (const item of finalData) {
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
          item.rack_no,
          item.design_no,
          item.number_of_sheet,
          item.resin_type,
          item.remarks,
          item.paper_type,
          item.material_code,
          item.stock_post_by,
        ],
      );
    }

    return res.status(200).json({
      success: true,
      message: "Stock saved successfully",
      count: finalData.length,
      data: finalData,
    });
  } catch (error) {
    console.error("Server Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  uploadeJsonData,
};
