const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const generateImageJson = async (base64Image, mimeType) => {
  try {
    const completion = await groq.chat.completions.create({
      model: "qwen/qwen3.8-27b",
      reasoning_effort: "none",
      response_format: {
        type: "json_object",
      },
      messages: [
        {
          role: "user",

          content: [
            {
              type: "text",

              text: `
Analyze this image and extract ALL visible stock records.

Return JSON using EXACTLY this structure:

{
  "data": [
    {
      "rack_no": null,
      "design_no": null,
      "number_of_sheet": null,
      "resin_type": null,
      "remarks": null
    }
  ]
}

IMPORTANT RULES:

1. Extract EVERY visible row/record from the image.

2. Do NOT skip any row.

3. If a value is not visible or cannot be read clearly, return null.

4. Do NOT guess or invent values.

5. Keep the values based on what is visible in the image.

6. Do NOT add any fields other than:
   - rack_no
   - design_no
   - number_of_sheet
   - resin_type
   - remarks


RESIN TYPE RULES
================

The valid resin_type values are EXACTLY:

"MF0"
"MFL"
"MFP"
"PF0"
"PFP"
"Roh"

These values are CASE-SENSITIVE.

VERY IMPORTANT:

"MF0" = M F ZERO

The last character of "MF0" is the NUMBER ZERO (0).
It is NOT the letter O.
Therefore:
"MF0"  = VALID
"MFO"  = INVALID
If the image shows "MFO" but it clearly represents the resin code MF0,
return:

"MF0"

Similarly:

"PF0" = P F ZERO

The last character is the NUMBER ZERO (0).

Therefore:

"PF0" = VALID
"PFO" = INVALID

If the image shows "PFO" but it clearly represents the resin code PF0,
return:

"PF0"


RESIN TYPE EXACT VALUES
=======================

MF0 -> return exactly "MF0"

MFL -> return exactly "MFL"

MFP -> return exactly "MFP"

PF0 -> return exactly "PF0"

PFP -> return exactly "PFP"

Roh -> return exactly "Roh"


IMPORTANT:

Never return:

"MFO"

"PFO"

"ROH"

"roh"

"mf0"

"mfo"

The correct values must be:

"MF0"
"MFL"
"MFP"
"PF0"
"PFP"
"Roh"


REMARKS RULES
=============

The remarks field can contain any visible room name,
location, storage information, or other notes.

Examples of valid remarks:

"New AC Room"

"Old AC Room"

"Sainik Room"

Other remarks are also allowed if they are visible in the image.

Do NOT restrict remarks to only these examples.

If no remark is visible, return:

"remarks": null

Do NOT guess remarks.


FIELD RULES
===========

rack_no:
Extract the rack number/name exactly from the image.

design_no:
Extract the design number exactly from the image.

number_of_sheet:
Extract the sheet quantity exactly from the image.

resin_type:
Must follow the exact resin rules above.

remarks:
Extract any visible room/location/note information.


OUTPUT RULE
===========

Return ONLY valid JSON.

Do NOT return markdown.

Do NOT return explanations.

Do NOT return code fences.

Do NOT return any text before or after the JSON.
`,
            },

            {
              type: "image_url",

              image_url: {
                url: `data:${mimeType};base64,${base64Image}`,
              },
            },
          ],
        },
      ],

      temperature: 0,
    });

    const result = completion.choices[0].message.content;

    console.log("AI RESULT:", result);

    const parsedResult = JSON.parse(result);

    // Make sure AI returned the expected structure
    if (!parsedResult || !Array.isArray(parsedResult.data)) {
      throw new Error("AI returned invalid JSON structure");
    }

    const validResinTypes = ["MF0", "MFL", "MFP", "PF0", "PFP", "Roh"];

    parsedResult.data = parsedResult.data.map((item) => {
      let resinType = item.resin_type;

      if (resinType === "MFO") {
        resinType = "MF0";
      }

      if (resinType === "PFO") {
        resinType = "PF0";
      }

      // Fix Roh capitalization
      if (resinType === "ROH" || resinType === "roh") {
        resinType = "Roh";
      }

      // If it is not a valid value, make it null
      if (resinType !== null && !validResinTypes.includes(resinType)) {
        console.warn("Invalid resin type from AI:", resinType);
        resinType = null;
      }

      return {
        rack_no: item.rack_no ?? null,
        design_no: item.design_no ?? null,
        number_of_sheet: item.number_of_sheet ?? null,
        resin_type: resinType,
        remarks: item.remarks ?? null,
      };
    });

    console.log("FINAL AI JSON:", JSON.stringify(parsedResult, null, 2));

    return parsedResult;
  } catch (error) {
    console.error("AI JSON Generation Error:", error);

    throw error;
  }
};

module.exports = {
  generateImageJson,
};
