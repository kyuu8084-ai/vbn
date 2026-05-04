const fs = require('fs');
const path = 'src/constants.ts';
let content = fs.readFileSync(path, 'utf8');

// Use a regex that matches the corrupted part of Bài 19
const regex = /id: "11-19",\s+title: "Bài 19: Sinh trưởng và phát tri.*?{/s;

const replacement = `id: "11-19",
        title: "Bài 19: Sinh trưởng và phát triển ở động vật",
        description: "Quá trình lớn lên và biến đổi ở động vật.",
        content: "Sinh trưởng và phát triển ở động vật là quá trình biến đổi bao gồm sinh trưởng, phân hóa tế bào và phát sinh hình thái các cơ quan và cơ thể. \\n\\n1. Các hình thức phát triển: \\n- Phát triển không qua biến thái: Con non có đặc điểm hình thái, cấu tạo tương tự con trưởng thành (ví dụ: người, thú). \\n- Phát triển qua biến thái: Con non có hình thái, cấu tạo khác hẳn con trưởng thành. \\n  + Biến thái hoàn toàn: Trải qua giai đoạn nhộng (ví dụ: bướm, ruồi). \\n  + Biến thái không hoàn toàn: Không qua giai đoạn nhộng (ví dụ: châu chấu, gián). \\n\\n2. Các nhân tố ảnh hưởng: \\n- Hormone: GH, Thyroxine (động vật có xương sống); Ecdysone, Juvenile (côn trùng). \\n- Môi trường: Thức ăn, nhiệt độ, ánh sáng.",
        keyPoints: [
          "Phát triển qua biến thái là sự thay đổi đột ngột về hình thái.",
          "Hormone đóng vai trò quyết định trong việc điều khiển biến thái.",
          "Dinh dưỡng là nhân tố quan trọng nhất từ môi trường."
        ],
        mindMap: {
          id: "root-11-19",
          label: "Sinh trưởng & Phát triển ĐV",
          children: [
            { id: "spdv1", label: "Hình thức", children: [{ id: "spdv1-1", label: "Không biến thái" }, { id: "spdv1-2", label: "Biến thái" }] },
            { id: "spdv2", label: "Nhân tố", children: [{ id: "spdv2-1", label: "Hormone" }, { id: "spdv2-2", label: "Môi trường" }] }
          ]
        },
        quizzes: {
          multipleChoice: [
            { question: "Phát triển không qua biến thái có đặc điểm?", options: ["Con non khác hẳn con trưởng thành", "Con non tương tự con trưởng thành", "Phải qua giai đoạn nhộng", "Chỉ có ở côn trùng"], correctAnswer: 1 },
            { question: "Động vật nào sau đây phát triển qua biến thái hoàn toàn?", options: ["Châu chấu", "Bướm", "Người", "Cá chép"], correctAnswer: 1 }
          ],
          trueFalse: [
            { question: "Người phát triển qua biến thái không hoàn toàn.", correctAnswer: false },
            { question: "Hormone GH kích thích sự phân chia tế bào và phát triển xương.", correctAnswer: true }
          ],
          shortAnswer: [
            { question: "Tên hormone kích thích biến thái ở nòng nọc thành ếch là gì?", correctAnswer: "Thyroxine" }
          ],
          essay: [
            { question: "Phân biệt biến thái hoàn toàn và biến thái không hoàn toàn.", suggestedAnswer: "Biến thái hoàn toàn: Con non khác hẳn trưởng thành, qua giai đoạn nhộng (bướm). Biến thái không hoàn toàn: Con non gần giống trưởng thành, không qua giai đoạn nhộng, qua nhiều lần lột xác (châu chấu)." }
          ]
        }
      },
      {`;

if (regex.test(content)) {
    content = content.replace(regex, replacement);
    fs.writeFileSync(path, content);
    console.log('Successfully fixed the corrupted content.');
} else {
    console.log('Could not find the corrupted content with the regex.');
}
