import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai"; // Import SDK của Google

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Khởi tạo Gemini AI với API Key từ file .env
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/api/fortune", async (req, res) => {
  try {
    const { hexagramName, hexagramDesc, wish } = req.body;

    // Chọn model (ví dụ: gemini-1.5-flash cho tốc độ nhanh hoặc gemini-1.5-pro cho độ chính xác cao)
    const model = genAI.getGenerativeModel({ 
    model: "gemini-2.5-flash",
      // Bạn có thể đưa System Prompt vào phần hướng dẫn hệ thống
      systemInstruction: "Bạn là chuyên gia tư vấn Kinh Dịch." 
    });

    const prompt = `
Quẻ: ${hexagramName}
Ý nghĩa: ${hexagramDesc}
Mong muốn của người dùng: "${wish}"

Hãy đưa ra lời khuyên cụ thể, sâu sắc và mang tính định hướng tích cực vào đầu năm mới.
Trả lời ngắn gọn 3-4 câu, không quá dài.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.json({
      advice: text
    });

  } catch (error) {
    console.error("Lỗi Gemini:", error);
    res.status(500).json({ error: "Lỗi server khi gọi Gemini AI" });
  }
});

// const listModels = async () => {
//   const { GoogleGenerativeAI } = await import("@google/generative-ai");
//   const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  
//   // Sử dụng fetch trực tiếp hoặc qua SDK để liệt kê
//   const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
//   const data = await response.json();
//   console.log("Danh sách models khả dụng:", JSON.stringify(data, null, 2));
// };

// listModels();

// app.listen(3000, () => {
//   console.log("Server đang chạy tại http://localhost:3000");
// });

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server đang chạy tại port ${PORT}`);
});