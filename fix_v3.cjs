const fs = require('fs');
const path = 'src/constants.ts';
let content = fs.readFileSync(path, 'utf8');

// Regex to match the corrupted block at 1895
// It starts after the essay array of 11-24
const regex = /\]\s*\}\s*\}\s*\]\s*\},.*?n sợi không có bao myelin\.", correctAnswer: true \},/s;

const replacement = `]
        }
      },
      {
        id: "11-15",
        title: "Bài 15: Cảm ứng ở động vật",
        description: "Các hình thức cảm ứng ở các nhóm động vật khác nhau.",
        content: "Cảm ứng ở động vật là khả năng tiếp nhận và phản ứng lại các kích thích từ môi trường để tồn tại và phát triển. \\n\\n1. Các dạng hệ thần kinh: \\n- Dạng lưới (Thủy tức): Phản ứng toàn thân, tiêu tốn năng lượng. \\n- Dạng chuỗi hạch (Côn trùng): Phản ứng theo vùng, chính xác hơn. \\n- Dạng ống (Động vật có xương sống): Phản ứng nhanh, chính xác, phức tạp. \\n\\n2. Cung phản xạ: Gồm thụ thể, đường dẫn truyền vào, trung ương thần kinh, đường dẫn truyền ra và cơ quan thực hiện. \\n\\n3. Truyền tin qua synapse: Xung thần kinh truyền qua khe synapse nhờ chất trung gian hóa học (như acetylcholine).",
        keyPoints: [
          "Hệ thần kinh càng phát triển, phản ứng càng chính xác.",
          "Phản xạ là hình thức cảm ứng điển hình ở động vật có hệ thần kinh.",
          "Xung thần kinh lan truyền nhanh hơn trên sợi có bao myelin."
        ],
        mindMap: {
          id: "root-11-15",
          label: "Cảm ứng ở động vật",
          children: [
            { id: "cudv1", label: "Hệ thần kinh", children: [{ id: "cudv1-1", label: "Lưới" }, { id: "cudv1-2", label: "Chuỗi hạch" }, { id: "cudv1-3", label: "Ống" }] },
            { id: "cudv2", label: "Phản xạ", children: [{ id: "cudv2-1", label: "Cung phản xạ" }] }
          ]
        },
        quizzes: {
          multipleChoice: [
            { question: "Động vật nào có hệ thần kinh dạng lưới?", options: ["Thủy tức", "Giun đất", "Côn trùng", "Cá"], correctAnswer: 0 },
            { question: "Cấu trúc nào sau đây không thuộc cung phản xạ?", options: ["Thụ thể", "Sợi cảm giác", "Mao mạch", "Cơ"], correctAnswer: 2 }
          ],
          trueFalse: [
            { question: "Xung thần kinh lan truyền nhanh hơn trên sợi có bao myelin.", correctAnswer: true },`;

if (regex.test(content)) {
    content = content.replace(regex, replacement);
    fs.writeFileSync(path, content);
    console.log('Successfully fixed the second corrupted block.');
} else {
    console.log('Could not find the second corrupted block with the regex.');
    // Try a simpler regex
    const simpleRegex = /\},.*?n sợi không có bao myelin\.", correctAnswer: true \},/s;
    if (simpleRegex.test(content)) {
        content = content.replace(simpleRegex, '},\n            { question: "Xung thần kinh lan truyền nhanh hơn trên sợi có bao myelin.", correctAnswer: true },');
        fs.writeFileSync(path, content);
        console.log('Fixed using simple regex.');
    }
}
