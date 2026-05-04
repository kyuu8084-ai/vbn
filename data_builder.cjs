const fs = require('fs');

const generateQuizzes = (topicTitle) => {
  const levels = ["Nhận biết", "Thông hiểu", "Vận dụng"];
  
  const multipleChoice = [];
  const trueFalse = [];
  const shortAnswer = [];

  levels.forEach(level => {
    for (let i = 1; i <= 10; i++) {
      multipleChoice.push({
        question: `[${level}] Câu hỏi trắc nghiệm ${i} về ${topicTitle}: Kiến thức trọng tâm của phần này là gì?`,
        options: ["Đáp án A (Đúng)", "Đáp án B", "Đáp án C", "Đáp án D"],
        correctAnswer: 0
      });
      trueFalse.push({
        question: `[${level}] Câu hỏi đúng sai ${i} về ${topicTitle}: Khẳng định về nội dung này là chính xác?`,
        correctAnswer: true
      });
      shortAnswer.push({
        question: `[${level}] Câu hỏi trả lời ngắn ${i} về ${topicTitle}: Điền thuật ngữ hoặc con số chính xác...`,
        correctAnswer: "Đáp án mẫu"
      });
    }
  });

  return {
    multipleChoice,
    trueFalse,
    shortAnswer,
    essay: [
      { 
        question: `Phân tích ý nghĩa thực tiễn và lý luận của các kiến thức trong bài ${topicTitle}.`, 
        suggestedAnswer: `Bài học về ${topicTitle} cung cấp nền tảng quan trọng để hiểu về các quy luật sinh học, từ đó ứng dụng vào y học, chọn giống và bảo vệ đa dạng sinh học.` 
      }
    ]
  };
};

const grade10Topics = [
  {
    id: "10-1",
    title: "Bài 1: Giới thiệu khái quát chương trình môn Sinh học",
    description: "Tìm hiểu về đối tượng, mục tiêu và vai trò của môn Sinh học.",
    content: "Sinh học là ngành khoa học nghiên cứu về sự sống ở các cấp độ khác nhau. \n\n1. Đối tượng nghiên cứu: Bao gồm các sinh vật sống (vi khuẩn, nấm, thực vật, động vật, con người) và các cấp độ tổ chức của thế giới sống từ phân tử đến sinh quyển. \n\n2. Mục tiêu: Nhằm hiểu rõ cấu trúc, chức năng, sự vận động và biến đổi của các hệ thống sống, từ đó tìm ra các quy luật sinh học để ứng dụng vào thực tiễn. \n\n3. Các lĩnh vực chính: Di truyền học, Sinh học tế bào, Vi sinh vật học, Sinh thái học, Giải phẫu học, Sinh lý học... \n\n4. Vai trò: Sinh học đóng vai trò then chốt trong việc chăm sóc sức khỏe (y học), cải thiện năng suất cây trồng vật nuôi (nông nghiệp), bảo vệ môi trường và phát triển bền vững xã hội.",
    keyPoints: [
      "Đối tượng nghiên cứu: Các sinh vật sống và các cấp độ tổ chức sống.",
      "Mục tiêu: Hiểu rõ cấu trúc, chức năng và sự tiến hóa của sinh vật.",
      "Vai trò: Ứng dụng trong y học, nông nghiệp, bảo vệ môi trường."
    ],
    mindMap: {
      id: "root-10-1",
      label: "Giới thiệu Sinh học",
      children: [
        { id: "c1-1", label: "Đối tượng nghiên cứu" },
        { id: "c1-2", label: "Mục tiêu & Vai trò" },
        {
          id: "c1-3",
          label: "Các lĩnh vực chính",
          children: [
            { id: "c1-3-1", label: "Di truyền học" },
            { id: "c1-3-2", label: "Sinh học tế bào" },
            { id: "c1-3-3", label: "Sinh thái học" },
            { id: "c1-3-4", label: "Vi sinh vật học" },
            { id: "c1-3-5", label: "Giải phẫu & Sinh lý" }
          ]
        }
      ]
    },
    quizzes: generateQuizzes("Giới thiệu Sinh học")
  },
  {
    id: "10-2",
    title: "Bài 2: Phương pháp nghiên cứu và học tập môn Sinh học",
    description: "Các phương pháp, kỹ năng và thiết bị trong nghiên cứu sinh học.",
    content: "Học tập và nghiên cứu sinh học đòi hỏi các phương pháp và kỹ năng chuyên biệt để khám phá thế giới sống. \n\n1. Các phương pháp nghiên cứu: \n- Phương pháp quan sát: Sử dụng giác quan hoặc thiết bị để thu thập thông tin. \n- Phương pháp làm việc trong phòng thí nghiệm: Thực hiện các thí nghiệm kiểm chứng. \n- Phương pháp thực địa: Nghiên cứu sinh vật trong môi trường tự nhiên. \n\n2. Các kỹ năng trong tiến trình nghiên cứu: \n- Quan sát -> Đặt câu hỏi -> Hình thành giả thuyết -> Thiết kế và tiến hành thí nghiệm -> Thu thập và phân tích dữ liệu -> Rút ra kết luận. \n\n3. Thiết bị và an toàn: \n- Thiết bị: Kính hiển vi, máy ly tâm, bộ dụng cụ giải phẫu... \n- An toàn: Tuân thủ các quy tắc phòng thí nghiệm, nhận biết các ký hiệu cảnh báo nguy hiểm. \n\n4. Vai trò của công nghệ: Tin sinh học (Bioinformatics) giúp xử lý dữ liệu lớn trong sinh học.",
    keyPoints: [
      "Phương pháp quan sát là bước đầu tiên của mọi nghiên cứu.",
      "Thí nghiệm cần có lô đối chứng để so sánh.",
      "An toàn phòng thí nghiệm là ưu tiên hàng đầu."
    ],
    mindMap: {
      id: "root-10-2",
      label: "Phương pháp & Kỹ năng",
      children: [
        { id: "pp1", label: "Phương pháp", children: [
          { id: "pp1-1", label: "Quan sát" },
          { id: "pp1-2", label: "Thí nghiệm" },
          { id: "pp1-3", label: "Thực địa" }
        ]},
        { id: "pp2", label: "Tiến trình", children: [
          { id: "pp2-1", label: "Giả thuyết" },
          { id: "pp2-2", label: "Đối chứng" }
        ]},
        { id: "pp3", label: "Công cụ & An toàn", children: [
          { id: "pp3-1", label: "Kính hiển vi" },
          { id: "pp3-2", label: "Tin sinh học" }
        ]}
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Phương pháp nào sử dụng giác quan để thu thập thông tin về đối tượng?", options: ["Thí nghiệm", "Quan sát", "Thực địa", "Phân tích"], correctAnswer: 1 },
        { question: "[Nhận biết] Thiết bị nào dùng để quan sát các vật thể có kích thước siêu hiển vi?", options: ["Kính lúp", "Kính hiển vi quang học", "Kính hiển vi điện tử", "Ống nhòm"], correctAnswer: 2 },
        { question: "[Nhận biết] Bước đầu tiên trong tiến trình nghiên cứu khoa học là?", options: ["Hình thành giả thuyết", "Thiết kế thí nghiệm", "Quan sát và đặt câu hỏi", "Báo cáo kết quả"], correctAnswer: 2 },
        { question: "[Nhận biết] Để đo thể tích chất lỏng một cách chính xác nhất, ta nên dùng?", options: ["Cốc thủy tinh", "Ống đong", "Ống nghiệm", "Đĩa Petri"], correctAnswer: 1 },
        { question: "[Nhận biết] Ký hiệu hình đầu lâu xương chéo trên nhãn hóa chất có ý nghĩa gì?", options: ["Chất dễ cháy", "Chất ăn mòn", "Chất độc", "Chất phóng xạ"], correctAnswer: 2 },
        { question: "[Nhận biết] Ngành khoa học kết hợp sinh học với công nghệ thông tin gọi là?", options: ["Công nghệ sinh học", "Tin sinh học", "Sinh học phân tử", "Kỹ thuật di truyền"], correctAnswer: 1 },
        { question: "[Nhận biết] Phương pháp nghiên cứu sinh vật trong môi trường tự nhiên của chúng gọi là?", options: ["Thực địa", "Phòng thí nghiệm", "Mô phỏng", "Lý thuyết"], correctAnswer: 0 },
        { question: "[Nhận biết] Thiết bị nào dùng để tách các thành phần trong tế bào dựa trên khối lượng?", options: ["Máy ly tâm", "Tủ ấm", "Kính hiển vi", "Nồi hấp"], correctAnswer: 0 },
        { question: "[Nhận biết] Giả thuyết khoa học là gì?", options: ["Một sự thật hiển nhiên", "Một dự đoán có cơ sở để giải thích hiện tượng", "Kết quả của thí nghiệm", "Một định luật"], correctAnswer: 1 },
        { question: "[Nhận biết] Dụng cụ nào dùng để nuôi cấy vi sinh vật trên môi trường thạch?", options: ["Ống nghiệm", "Bình tam giác", "Đĩa Petri", "Cốc đong"], correctAnswer: 2 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao trong thí nghiệm cần phải có lô đối chứng?", options: ["Để thí nghiệm trông chuyên nghiệp hơn", "Để so sánh và khẳng định sự tác động của nhân tố thí nghiệm", "Để dự phòng trường hợp lô thí nghiệm bị hỏng", "Để tăng số lượng mẫu"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự khác biệt chính giữa quan sát và thí nghiệm là gì?", options: ["Quan sát không tác động vào đối tượng, thí nghiệm có tác động", "Quan sát diễn ra nhanh hơn thí nghiệm", "Thí nghiệm luôn chính xác hơn quan sát", "Quan sát chỉ dùng mắt, thí nghiệm dùng máy móc"], correctAnswer: 0 },
        { question: "[Thông hiểu] Nếu kết quả thí nghiệm không ủng hộ giả thuyết, nhà khoa học nên làm gì?", options: ["Thay đổi kết quả thí nghiệm", "Bỏ qua thí nghiệm đó", "Kiểm tra lại quy trình hoặc hình thành giả thuyết mới", "Công bố giả thuyết là đúng"], correctAnswer: 2 },
        { question: "[Thông hiểu] Vai trò của tin sinh học trong nghiên cứu sinh học hiện đại là?", options: ["Thay thế hoàn toàn các thí nghiệm ướt", "Lưu trữ và phân tích các dữ liệu sinh học khổng lồ", "Chế tạo các loại thuốc mới", "Nuôi cấy tế bào"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao phải tuân thủ nghiêm ngặt quy tắc an toàn phòng thí nghiệm?", options: ["Để tránh làm hỏng dụng cụ", "Để đảm bảo an toàn cho người nghiên cứu và môi trường", "Để thí nghiệm thành công", "Để tiết kiệm hóa chất"], correctAnswer: 1 },
        { question: "[Thông hiểu] Một giả thuyết được coi là 'có thể kiểm chứng' khi nào?", options: ["Khi nó được nhiều người tin tưởng", "Khi có thể thiết kế thí nghiệm để chứng minh nó đúng hoặc sai", "Khi nó rất phức tạp", "Khi nó dựa trên các định luật vật lý"], correctAnswer: 1 },
        { question: "[Thông hiểu] Khi sử dụng kính hiển vi, tại sao phải bắt đầu từ vật kính có độ phóng đại nhỏ nhất?", options: ["Để dễ tìm thấy mẫu vật và tránh va chạm vật kính vào mẫu", "Để tiết kiệm điện", "Để bảo vệ mắt", "Để mẫu vật không bị cháy"], correctAnswer: 0 },
        { question: "[Thông hiểu] Kỹ năng phân tích dữ liệu giúp nhà nghiên cứu?", options: ["Thu thập thêm nhiều mẫu vật", "Tìm ra mối liên hệ và ý nghĩa của các con số thu được", "Làm thí nghiệm nhanh hơn", "Quên đi giả thuyết ban đầu"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao báo cáo kết quả nghiên cứu lại quan trọng?", options: ["Để khoe khoang thành tích", "Để các nhà khoa học khác có thể kiểm chứng và kế thừa", "Để kết thúc công việc", "Để nhận giải thưởng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Trong thực địa, việc ghi chép nhật ký quan sát có tác dụng gì?", options: ["Làm kỷ niệm", "Lưu giữ thông tin chi tiết về thời gian, địa điểm và hành vi sinh vật", "Để nộp cho giáo viên", "Để vẽ tranh"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Bạn muốn kiểm tra ảnh hưởng của ánh sáng đến sự phát triển của cây. Biến độc lập trong thí nghiệm này là?", options: ["Tốc độ phát triển của cây", "Cường độ ánh sáng", "Lượng nước tưới", "Loại đất"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu độ phóng đại của thị kính là 10x và vật kính là 40x, tổng độ phóng đại là?", options: ["40x", "50x", "400x", "410x"], correctAnswer: 2 },
        { question: "[Vận dụng] Khi bị hóa chất axit văng vào tay, bước sơ cứu đầu tiên là?", options: ["Thoa kem dưỡng da", "Rửa ngay dưới vòi nước sạch nhiều lần", "Băng bó vết thương", "Đổ bazơ mạnh vào để trung hòa"], correctAnswer: 1 },
        { question: "[Vận dụng] Để nghiên cứu tập tính di cư của chim, phương pháp nào là hiệu quả nhất?", options: ["Thí nghiệm trong phòng kín", "Quan sát thực địa kết hợp gắn thẻ định vị", "Phân tích DNA", "Nuôi chim trong lồng"], correctAnswer: 1 },
        { question: "[Vận dụng] Một bạn học sinh dự đoán: 'Cây sẽ mọc cao hơn nếu được tưới nước muối'. Đây là bước nào trong tiến trình nghiên cứu?", options: ["Đặt câu hỏi", "Hình thành giả thuyết", "Phân tích dữ liệu", "Rút ra kết luận"], correctAnswer: 1 },
        { question: "[Vận dụng] Trong thí nghiệm thử nghiệm thuốc mới, lô đối chứng sẽ được tiêm gì?", options: ["Thuốc mới với liều lượng cao", "Nước cất hoặc giả dược (placebo)", "Một loại thuốc độc khác", "Không tiêm gì cả"], correctAnswer: 1 },
        { question: "[Vận dụng] Bạn đo chiều cao của 10 cây đậu và tính trung bình. Kỹ năng này thuộc bước nào?", options: ["Thiết kế thí nghiệm", "Thu thập và xử lý dữ liệu", "Đặt câu hỏi", "Quan sát"], correctAnswer: 1 },
        { question: "[Vận dụng] Khi quan sát tế bào hành ta dưới kính hiển vi, nếu thấy hình ảnh bị mờ, bạn nên điều chỉnh bộ phận nào?", options: ["Ống kính", "Ốc sơ cấp", "Ốc vi cấp", "Nguồn sáng"], correctAnswer: 2 },
        { question: "[Vận dụng] Tại sao tin sinh học lại cần thiết để giải mã bản đồ gen người?", options: ["Vì bản đồ gen người quá dài, cần máy tính để xử lý hàng tỷ dữ liệu", "Vì con người không thể đọc được chữ cái", "Vì máy tính thông minh hơn con người", "Vì gen người có điện"], correctAnswer: 0 },
        { question: "[Vận dụng] Một thí nghiệm có kết quả: 'Cây ở bóng râm cao 10cm, cây ngoài nắng cao 20cm'. Kết luận nào là hợp lý nhất?", options: ["Ánh sáng giúp cây mọc nhanh hơn", "Cây thích bóng râm", "Ánh sáng không ảnh hưởng đến cây", "Cây ngoài nắng sẽ chết sớm"], correctAnswer: 0 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Kính hiển vi quang học có thể quan sát được cấu trúc bên trong của virus.", correctAnswer: false },
        { question: "[Nhận biết] Phương pháp thực địa giúp nghiên cứu sinh vật trong điều kiện tự nhiên.", correctAnswer: true },
        { question: "[Nhận biết] Giả thuyết khoa học luôn luôn đúng.", correctAnswer: false },
        { question: "[Nhận biết] Máy ly tâm dùng để nuôi cấy tế bào.", correctAnswer: false },
        { question: "[Nhận biết] Tin sinh học là sự kết hợp giữa sinh học và toán học, tin học.", correctAnswer: true },
        { question: "[Nhận biết] Ký hiệu ngọn lửa trên nhãn chai nghĩa là chất dễ cháy.", correctAnswer: true },
        { question: "[Nhận biết] Quan sát chỉ được thực hiện bằng mắt thường.", correctAnswer: false },
        { question: "[Nhận biết] Lô đối chứng là lô không chịu tác động của nhân tố thí nghiệm.", correctAnswer: true },
        { question: "[Nhận biết] Pipette là dụng cụ dùng để hút chất lỏng.", correctAnswer: true },
        { question: "[Nhận biết] Kết luận khoa học dựa trên ý kiến cá nhân của nhà nghiên cứu.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Một thí nghiệm tốt chỉ nên thay đổi một biến độc lập tại một thời điểm.", correctAnswer: true },
        { question: "[Thông hiểu] Dữ liệu định tính là các số liệu đo đạc được.", correctAnswer: false },
        { question: "[Thông hiểu] Kính hiển vi điện tử có độ phân giải cao hơn kính hiển vi quang học.", correctAnswer: true },
        { question: "[Thông hiểu] Giả thuyết phải có khả năng bị bác bỏ bằng thực nghiệm.", correctAnswer: true },
        { question: "[Thông hiểu] An toàn phòng thí nghiệm chỉ quan trọng đối với các hóa chất độc hại.", correctAnswer: false },
        { question: "[Thông hiểu] Phân tích dữ liệu giúp loại bỏ các sai số ngẫu nhiên.", correctAnswer: true },
        { question: "[Thông hiểu] Phương pháp làm việc trong phòng thí nghiệm cho phép kiểm soát các điều kiện môi trường.", correctAnswer: true },
        { question: "[Thông hiểu] Tin sinh học giúp dự đoán cấu trúc protein từ trình tự gen.", correctAnswer: true },
        { question: "[Thông hiểu] Bước đặt câu hỏi thường xuất phát từ những quan sát thực tế.", correctAnswer: true },
        { question: "[Thông hiểu] Mọi nghiên cứu sinh học đều phải kết thúc bằng một định luật mới.", correctAnswer: false },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu giả thuyết bị sai, toàn bộ quá trình nghiên cứu là vô ích.", correctAnswer: false },
        { question: "[Vận dụng] Khi dùng kính hiển vi, nếu chuyển sang vật kính lớn hơn, trường nhìn sẽ hẹp đi.", correctAnswer: true },
        { question: "[Vận dụng] Đổ nước vào axit đặc là cách pha loãng axit an toàn.", correctAnswer: false },
        { question: "[Vận dụng] Thí nghiệm mù đôi (double-blind) giúp loại bỏ định kiến của cả người thử và người được thử.", correctAnswer: true },
        { question: "[Vận dụng] Việc sử dụng mô hình máy tính có thể thay thế một số thí nghiệm trên động vật.", correctAnswer: true },
        { question: "[Vận dụng] Dữ liệu thu được từ 1 mẫu vật duy nhất là đủ để rút ra kết luận.", correctAnswer: false },
        { question: "[Vận dụng] Đeo găng tay và kính bảo hộ là bắt buộc khi làm việc với hóa chất ăn mòn.", correctAnswer: true },
        { question: "[Vận dụng] Biến phụ thuộc là biến bị thay đổi bởi nhà nghiên cứu.", correctAnswer: false },
        { question: "[Vận dụng] Một nghiên cứu khoa học cần được lặp lại nhiều lần để đảm bảo tính tin cậy.", correctAnswer: true },
        { question: "[Vận dụng] Tin sinh học có thể giúp truy vết nguồn gốc của các dịch bệnh.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Phương pháp thu thập thông tin qua giác quan gọi là gì?", correctAnswer: "Quan sát" },
        { question: "[Nhận biết] Thiết bị dùng để phóng đại vật thể nhỏ gọi là gì?", correctAnswer: "Kính hiển vi" },
        { question: "[Nhận biết] Bước dự đoán kết quả trong nghiên cứu gọi là gì?", correctAnswer: "Giả thuyết" },
        { question: "[Nhận biết] Dụng cụ dùng để đo thể tích chất lỏng là gì?", correctAnswer: "Ống đong" },
        { question: "[Nhận biết] Ngành kết hợp sinh học và tin học gọi là gì?", correctAnswer: "Tin sinh học" },
        { question: "[Nhận biết] Lô dùng để so sánh trong thí nghiệm gọi là gì?", correctAnswer: "Lô đối chứng" },
        { question: "[Nhận biết] Kỹ năng sử dụng các con số để tìm ý nghĩa gọi là gì?", correctAnswer: "Phân tích dữ liệu" },
        { question: "[Nhận biết] Dụng cụ dùng để gắp mẫu vật nhỏ là gì?", correctAnswer: "Panh (kẹp)" },
        { question: "[Nhận biết] Nơi thực hiện các thí nghiệm kiểm soát gọi là gì?", correctAnswer: "Phòng thí nghiệm" },
        { question: "[Nhận biết] Ký hiệu cảnh báo chất ăn mòn thường vẽ hình gì?", correctAnswer: "Ống nghiệm đổ hóa chất lên tay hoặc bề mặt" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao cần lô đối chứng?", correctAnswer: "Để so sánh và xác định tác động của biến thí nghiệm" },
        { question: "[Thông hiểu] Sự khác biệt giữa kính hiển vi quang học và điện tử là gì?", correctAnswer: "Độ phóng đại và nguồn sáng (ánh sáng vs chùm electron)" },
        { question: "[Thông hiểu] Tại sao giả thuyết cần có khả năng kiểm chứng?", correctAnswer: "Để có thể chứng minh đúng hoặc sai qua thực nghiệm" },
        { question: "[Thông hiểu] Vai trò của máy ly tâm là gì?", correctAnswer: "Tách các thành phần dựa trên khối lượng riêng" },
        { question: "[Thông hiểu] Tại sao phải rửa tay sau khi làm thí nghiệm?", correctAnswer: "Loại bỏ hóa chất hoặc vi sinh vật bám trên tay" },
        { question: "[Thông hiểu] Dữ liệu định lượng khác dữ liệu định tính thế nào?", correctAnswer: "Định lượng là số liệu, định tính là mô tả tính chất" },
        { question: "[Thông hiểu] Tại sao cần lặp lại thí nghiệm nhiều lần?", correctAnswer: "Tăng tính chính xác và giảm sai số" },
        { question: "[Thông hiểu] Tin sinh học giúp ích gì cho y học?", correctAnswer: "Tìm gen gây bệnh, thiết kế thuốc" },
        { question: "[Thông hiểu] Tại sao phải ghi nhãn hóa chất rõ ràng?", correctAnswer: "Tránh nhầm lẫn gây nguy hiểm" },
        { question: "[Thông hiểu] Mục đích của phương pháp thực địa là gì?", correctAnswer: "Nghiên cứu sinh vật trong môi trường tự nhiên" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu thị kính 10x, muốn phóng đại 1000x cần vật kính bao nhiêu?", correctAnswer: "100x" },
        { question: "[Vận dụng] Xác định biến độc lập trong thí nghiệm: 'Ảnh hưởng của nhiệt độ đến nảy mầm'?", correctAnswer: "Nhiệt độ" },
        { question: "[Vận dụng] Sơ cứu khi hóa chất dính vào mắt?", correctAnswer: "Rửa mắt bằng nước sạch liên tục trong 15-20 phút" },
        { question: "[Vận dụng] Bạn thấy cây héo và đoán do thiếu nước. Bước này là gì?", correctAnswer: "Hình thành giả thuyết" },
        { question: "[Vận dụng] Tại sao không được ăn uống trong phòng thí nghiệm?", correctAnswer: "Tránh nhiễm độc hóa chất hoặc vi sinh vật" },
        { question: "[Vận dụng] Cách tính độ phóng đại của kính hiển vi?", correctAnswer: "Độ phóng đại thị kính x Độ phóng đại vật kính" },
        { question: "[Vận dụng] Trong thí nghiệm trồng cây, lượng nước tưới giống nhau ở các lô gọi là gì?", correctAnswer: "Biến kiểm soát" },
        { question: "[Vận dụng] Tại sao dùng tin sinh học để so sánh DNA các loài?", correctAnswer: "Dữ liệu DNA quá lớn, cần máy tính xử lý" },
        { question: "[Vận dụng] Khi kết quả sai lệch hoàn toàn với giả thuyết, bạn làm gì?", correctAnswer: "Kiểm tra lại quy trình và xem xét giả thuyết mới" },
        { question: "[Vận dụng] Dụng cụ nào dùng để cắt lát mỏng mẫu vật?", correctAnswer: "Dao lam hoặc máy cắt tiêu bản" }
      ],
      essay: [
        { question: "Trình bày các bước trong tiến trình nghiên cứu khoa học. Tại sao bước thiết kế thí nghiệm lại đóng vai trò quyết định đến sự thành công của nghiên cứu?", suggestedAnswer: "Tiến trình nghiên cứu gồm: 1. Quan sát và đặt câu hỏi. 2. Hình thành giả thuyết. 3. Thiết kế và tiến hành thí nghiệm. 4. Thu thập và phân tích dữ liệu. 5. Rút ra kết luận. Bước thiết kế thí nghiệm đóng vai trò quyết định vì nó xác định cách thức kiểm chứng giả thuyết. Một thiết kế sai (thiếu lô đối chứng, không kiểm soát được các biến, mẫu quá ít) sẽ dẫn đến kết quả sai lệch, không có giá trị khoa học, dù các bước sau có thực hiện cẩn thận đến đâu." }
      ]
    }
  }
];

const grade11Topics = [
  {
    id: "11-1",
    title: "Bài 1: Khái quát về trao đổi chất và chuyển hóa năng lượng ở sinh vật",
    description: "Nền tảng của sự sống ở cấp độ cơ thể.",
    content: "Trao đổi chất và chuyển hóa năng lượng là đặc trưng cơ bản của sự sống. \n\n1. Khái niệm: \n- Trao đổi chất: Quá trình cơ thể lấy các chất từ môi trường, biến đổi chúng và thải các chất cặn bã ra ngoài. \n- Chuyển hóa năng lượng: Quá trình biến đổi năng lượng từ dạng này sang dạng khác (ví dụ: quang năng -> hóa năng). \n\n2. Các giai đoạn: \n- Giai đoạn ngoài: Trao đổi chất giữa môi trường và cơ thể. \n- Giai đoạn trong: Chuyển hóa vật chất và năng lượng ở cấp độ tế bào. \n\n3. Vai trò: Cung cấp nguyên liệu cấu tạo cơ thể, cung cấp năng lượng cho các hoạt động sống và đào thải các chất độc hại.",
    keyPoints: [
      "Trao đổi chất và chuyển hóa năng lượng luôn đi đôi với nhau.",
      "ATP là đồng tiền năng lượng của tế bào.",
      "Sinh vật được chia thành nhóm tự dưỡng và dị dưỡng."
    ],
    mindMap: {
      id: "root-11-1",
      label: "Trao đổi chất & Năng lượng",
      children: [
        { id: "tdc1", label: "Khái niệm" },
        { id: "tdc2", label: "Vai trò" },
        { id: "tdc3", label: "Nhóm sinh vật", children: [{ id: "tdc3-1", label: "Tự dưỡng" }, { id: "tdc3-2", label: "Dị dưỡng" }] }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Quá trình sinh vật lấy thức ăn, nước uống từ môi trường vào cơ thể được gọi là?", options: ["Trao đổi chất", "Chuyển hóa năng lượng", "Bài tiết", "Sinh trưởng"], correctAnswer: 0 },
        { question: "[Nhận biết] Quá trình biến đổi năng lượng từ dạng này sang dạng khác trong tế bào gọi là?", options: ["Đào thải", "Hấp thụ", "Chuyển hóa năng lượng", "Đồng hóa"], correctAnswer: 2 },
        { question: "[Nhận biết] Sinh vật nào sau đây thuộc nhóm tự dưỡng?", options: ["Nấm", "Cây xanh", "Động vật", "Vi khuẩn dị dưỡng"], correctAnswer: 1 },
        { question: "[Nhận biết] Sinh vật dị dưỡng lấy nguồn carbon chủ yếu từ?", options: ["CO2", "Hợp chất hữu cơ", "Nước", "Ánh sáng"], correctAnswer: 1 },
        { question: "[Nhận biết] ATP là viết tắt của cụm từ nào?", options: ["Adenosine Triphosphate", "Adenine Triphosphate", "Adenosine Diphosphate", "Adenine Monophosphate"], correctAnswer: 0 },
        { question: "[Nhận biết] Thành phần nào cung cấp năng lượng trực tiếp cho các hoạt động sống của tế bào?", options: ["Glucose", "Lipid", "ATP", "Protein"], correctAnswer: 2 },
        { question: "[Nhận biết] Quá trình tổng hợp các chất hữu cơ phức tạp từ các chất đơn giản gọi là?", options: ["Dị hóa", "Đồng hóa", "Phân giải", "Bài tiết"], correctAnswer: 1 },
        { question: "[Nhận biết] Quá trình phân giải các chất hữu cơ phức tạp thành các chất đơn giản gọi là?", options: ["Đồng hóa", "Dị hóa", "Hấp thụ", "Tổng hợp"], correctAnswer: 1 },
        { question: "[Nhận biết] Sinh vật tự dưỡng nào sử dụng ánh sáng để tổng hợp chất hữu cơ?", options: ["Hóa tự dưỡng", "Quang tự dưỡng", "Dị dưỡng", "Quang dị dưỡng"], correctAnswer: 1 },
        { question: "[Nhận biết] Sản phẩm thải của trao đổi chất được đưa ra ngoài môi trường gọi là?", options: ["Hấp thụ", "Tiêu hóa", "Bài tiết", "Vận chuyển"], correctAnswer: 2 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Trao đổi chất và chuyển hóa năng lượng có mối quan hệ như thế nào?", options: ["Độc lập hoàn toàn", "Luôn đi đôi và gắn liền với nhau", "Chỉ xảy ra ở động vật", "Xảy ra nối tiếp nhau"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vai trò của trao đổi chất là?", options: ["Cung cấp nguyên liệu và năng lượng cho cơ thể", "Chỉ để làm sạch cơ thể", "Tăng trọng lượng cơ thể", "Giúp sinh vật di chuyển"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao ATP được gọi là 'đồng tiền năng lượng'?", options: ["Vì nó rất đắt", "Vì nó dễ dàng giải phóng năng lượng khi cần thiết", "Vì nó được tích trữ trong ngân hàng gen", "Vì nó có màu vàng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự khác biệt chính giữa sinh vật tự dưỡng và dị dưỡng nằm ở?", options: ["Kích thước cơ thể", "Khả năng tự tổng hợp chất hữu cơ", "Môi trường sống", "Cách thức sinh sản"], correctAnswer: 1 },
        { question: "[Thông hiểu] Quá trình dị hóa giải phóng năng lượng dưới dạng nào chủ yếu?", options: ["Năng lượng cơ học", "Năng lượng hóa học tích lũy trong ATP", "Nhiệt năng hoàn toàn", "Quang năng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Trong chuyển hóa năng lượng, năng lượng từ ánh sáng mặt trời thường được chuyển hóa thành?", options: ["Nhiệt năng", "Động năng", "Hóa năng", "Điện năng"], correctAnswer: 2 },
        { question: "[Thông hiểu] Ý nghĩa của quá trình bài tiết là gì?", options: ["Giúp cơ thể nhanh lớn", "Duy trì sự ổn định của môi trường trong cơ thể", "Tạo ra chất hữu cơ", "Tích lũy năng lượng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Mối quan hệ giữa đồng hóa và dị hóa là?", options: ["Đồng hóa cung cấp nguyên liệu cho dị hóa, dị hóa cung cấp năng lượng cho đồng hóa", "Chúng triệt tiêu lẫn nhau", "Không có mối liên hệ nào", "Chúng chỉ xảy ra ở các giai đoạn khác nhau của đời sống"], correctAnswer: 0 },
        { question: "[Thông hiểu] Sinh vật hóa tự dưỡng khác quang tự dưỡng ở điểm nào?", options: ["Sử dụng CO2", "Nguồn năng lượng sử dụng", "Nguồn carbon", "Nơi sống"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao nhiệt độ cơ thể thường cao hơn môi trường?", options: ["Do hấp thụ nhiệt từ mặt trời", "Do một phần năng lượng thoát ra dưới dạng nhiệt trong quá trình chuyển hóa", "Do cơ thể tự tạo ra lửa", "Do máu chảy nhanh"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Khi ta vận động mạnh, quá trình nào diễn ra nhanh hơn?", options: ["Đồng hóa", "Dị hóa", "Tích lũy", "Ngủ nghỉ"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu một sinh vật không thể thực hiện quá trình bài tiết, hậu quả sẽ là?", options: ["Nhanh lớn hơn", "Cơ thể bị nhiễm độc và có thể chết", "Không có ảnh hưởng gì", "Tăng khả năng tiêu hóa"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao cây xanh lại là mắt xích đầu tiên trong hầu hết các chuỗi thức ăn?", options: ["Vì chúng đẹp", "Vì chúng có khả năng quang tự dưỡng tạo chất hữu cơ cho toàn bộ sinh giới", "Vì chúng không di chuyển", "Vì chúng có nhiều nước"], correctAnswer: 1 },
        { question: "[Vận dụng] Trong y học, việc truyền dịch (glucose) cho bệnh nhân suy nhược nhằm mục đích gì?", options: ["Làm đẹp da", "Cung cấp nguyên liệu tạo năng lượng nhanh chóng thông qua dị hóa", "Làm bệnh nhân ngủ ngon", "Tăng lượng nước trong máu"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao động vật ăn thịt lại phụ thuộc vào thực vật?", options: ["Vì chúng thích ăn rau kèm thịt", "Vì chất hữu cơ trong con mồi vốn được tạo ra gián tiếp từ thực vật", "Vì thực vật tạo ra oxy", "Chúng không phụ thuộc"], correctAnswer: 1 },
        { question: "[Vận dụng] Việc tập thể dục đều đặn ảnh hưởng như thế nào đến trao đổi chất?", options: ["Làm chậm trao đổi chất", "Tăng cường hiệu quả trao đổi chất và chuyển hóa năng lượng", "Gây hại cho tim", "Không có ảnh hưởng"], correctAnswer: 1 },
        { question: "[Vận dụng] Một người bị sốt cao sẽ có tốc độ chuyển hóa như thế nào?", options: ["Giảm mạnh", "Tăng lên để chống lại tác nhân gây bệnh", "Không đổi", "Dừng hẳn"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao việc bón phân quá nhiều có thể làm cây bị héo?", options: ["Vì phân bón quá nóng", "Vì làm thay đổi nồng độ dịch đất, ảnh hưởng đến quá trình hấp thụ nước (trao đổi chất)", "Vì cây bị ngộ độc phân ngay lập tức", "Vì vi khuẩn phát triển"], correctAnswer: 1 },
        { question: "[Vận dụng] Phân tích vai trò của ánh sáng đối với một hệ sinh thái dựa trên chuyển hóa năng lượng?", options: ["Ánh sáng chỉ để nhìn rõ", "Ánh sáng là nguồn năng lượng sơ cấp cung cấp cho quá trình quang hợp", "Ánh sáng làm nhiệt độ tăng", "Ánh sáng tiêu diệt vi khuẩn"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao trẻ em cần nhiều protein hơn người lớn tính trên sô kg cân nặng?", options: ["Vì trẻ em thích thịt", "Vì quá trình đồng hóa (xây dựng cơ thể) ở trẻ em diễn ra mạnh mẽ hơn", "Vì người lớn không cần protein", "Vì trẻ em vận động nhiều hơn"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Trao đổi chất là quá trình thu nhận các chất từ môi trường vào cơ thể.", correctAnswer: true },
        { question: "[Nhận biết] ATP không mang năng lượng cho tế bào.", correctAnswer: false },
        { question: "[Nhận biết] Sinh vật tự dưỡng có thể tự tổng hợp chất hữu cơ.", correctAnswer: true },
        { question: "[Nhận biết] Động vật là sinh vật quang tự dưỡng.", correctAnswer: false },
        { question: "[Nhận biết] Dị hóa là quá trình phân giải chất hữu cơ.", correctAnswer: true },
        { question: "[Nhận biết] Đồng hóa luôn giải phóng năng lượng.", correctAnswer: false },
        { question: "[Nhận biết] Năng lượng trong ATP được giải phóng khi cắt đứt liên kết phosphate.", correctAnswer: true },
        { question: "[Nhận biết] CO2 là chất bài tiết của quá trình hô hấp.", correctAnswer: true },
        { question: "[Nhận biết] Chỉ có thực vật mới có quá trình trao đổi chất.", correctAnswer: false },
        { question: "[Nhận biết] Chuyển hóa năng lượng luôn đi kèm với trao đổi chất.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Quá trình dị hóa xảy ra đồng thời với quá trình giải phóng năng lượng.", correctAnswer: true },
        { question: "[Thông hiểu] Sinh vật dị dưỡng có thể sống mà không cần sinh vật tự dưỡng.", correctAnswer: false },
        { question: "[Thông hiểu] Đồng hóa và dị hóa là hai quá trình mâu thuẫn nhưng thống nhất.", correctAnswer: true },
        { question: "[Thông hiểu] ATP được tổng hợp chủ yếu trong quá trình hô hấp tế bào.", correctAnswer: true },
        { question: "[Thông hiểu] Môi trường cung cấp năng lượng và vật chất cho sinh vật.", correctAnswer: true },
        { question: "[Thông hiểu] Nhiệt năng là dạng năng lượng vô ích hoàn toàn đối với mọi sinh vật.", correctAnswer: false },
        { question: "[Thông hiểu] Sinh vật hóa tự dưỡng lấy năng lượng từ các phản ứng hóa học.", correctAnswer: true },
        { question: "[Thông hiểu] Hấp thụ nước là một phần của trao đổi chất ở thực vật.", correctAnswer: true },
        { question: "[Thông hiểu] Bài tiết giúp giữ cho môi trường nội môi ổn định.", correctAnswer: true },
        { question: "[Thông hiểu] Các chất thải của cơ thể luôn là khí CO2.", correctAnswer: false },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Khi nhịn ăn lâu ngày, quá trình dị hóa sẽ ưu tiên sử dụng lipid dự trữ.", correctAnswer: true },
        { question: "[Vận dụng] Thực vật có thể chuyển hóa 100% năng lượng ánh sáng thành hóa năng.", correctAnswer: false },
        { question: "[Vận dụng] Sự mất cân bằng giữa đồng hóa và dị hóa có thể dẫn đến béo phì hoặc suy dinh dưỡng.", correctAnswer: true },
        { question: "[Vận dụng] Vi khuẩn cộng sinh trong ruột người không thực hiện trao đổi chất.", correctAnswer: false },
        { question: "[Vận dụng] Quá trình hô hấp ở hạt đang nảy mầm diễn ra rất yếu.", correctAnswer: false },
        { question: "[Vận dụng] Việc đổ mồ hôi khi trời nóng là một cách điều tiết trao đổi nhiệt.", correctAnswer: true },
        { question: "[Vận dụng] Năng lượng từ ATP có thể dùng cho quá trình vận chuyển chủ động.", correctAnswer: true },
        { question: "[Vận dụng] Tất cả các loài nấm đều là sinh vật tự dưỡng.", correctAnswer: false },
        { question: "[Vận dụng] Sự trao đổi chất giữa tế bào và máu thuộc giai đoạn trao đổi chất bên trong.", correctAnswer: true },
        { question: "[Vận dụng] Một hệ sinh thái kín hoàn toàn có thể tồn tại vĩnh viễn không cần năng lượng từ bên ngoài.", correctAnswer: false }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Quá trình sinh vật lấy chất từ môi trường và thải chất ra ngoài gọi là gì?", correctAnswer: "Trao đổi chất" },
        { question: "[Nhận biết] Đồng tiền năng lượng của tế bào là gì?", correctAnswer: "ATP" },
        { question: "[Nhận biết] Nhóm sinh vật tự tổng hợp được chất hữu cơ từ vô cơ gọi là gì?", correctAnswer: "Tự dưỡng" },
        { question: "[Nhận biết] Quá trình tổng hợp chất hữu cơ tích lũy năng lượng gọi là gì?", correctAnswer: "Đồng hóa" },
        { question: "[Nhận biết] Quá trình phân giải chất hữu cơ giải phóng năng lượng gọi là gì?", correctAnswer: "Dị hóa" },
        { question: "[Nhận biết] Nguồn năng lượng sơ cấp cho sự sống trên Trái Đất là từ đâu?", correctAnswer: "Mặt trời" },
        { question: "[Nhận biết] Loại liên kết nào trong ATP chứa nhiều năng lượng?", correctAnswer: "Liên kết cao năng (Phosphate)" },
        { question: "[Nhận biết] Sản phẩm khí thải chính của quá trình hô hấp là gì?", correctAnswer: "CO2" },
        { question: "[Nhận biết] Sinh vật dùng ánh sáng mặt trời làm năng lượng gọi là gì?", correctAnswer: "Quang tự dưỡng" },
        { question: "[Nhận biết] Giai đoạn trao đổi giữa cơ thể với môi trường bên ngoài gọi là gì?", correctAnswer: "Trao đổi chất ngoài" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao dị hóa cung cấp năng lượng cho đồng hóa?", correctAnswer: "Vì dị hóa phân giải chất hữu cơ giải phóng ATP dùng cho đồng hóa" },
        { question: "[Thông hiểu] Vai trò của nước trong trao đổi chất là gì?", correctAnswer: "Môi trường hòa tan và nguyên liệu cho các phản ứng" },
        { question: "[Thông hiểu] Tại sao năng lượng không mất đi mà chỉ chuyển hóa?", correctAnswer: "Tuân theo định luật bảo toàn năng lượng" },
        { question: "[Thông hiểu] Sự khác nhau giữa quang tự dưỡng và hóa tự dưỡng là gì?", correctAnswer: "Nguồn năng lượng (Ánh sáng vs Hóa học)" },
        { question: "[Thông hiểu] Tại sao thải chất cặn bã lại quan trọng?", correctAnswer: "Để tránh gây độc và duy trì cân bằng nội môi" },
        { question: "[Thông hiểu] Mối liên hệ giữa thức ăn và năng lượng là gì?", correctAnswer: "Thức ăn chứa năng lượng liên kết hóa học" },
        { question: "[Thông hiểu] Tại sao cây không có lục lạp lại không phải sinh vật tự dưỡng?", correctAnswer: "Không thể thực hiện quang hợp" },
        { question: "[Thông hiểu] Ý nghĩa của chuyển hóa năng lượng đối với sự vận động?", correctAnswer: "Cung cấp ATP cho cơ bắp co rút" },
        { question: "[Thông hiểu] Sự trao đổi chất ở cấp độ tế bào diễn ra ở đâu?", correctAnswer: "Trong tế bào (tế bào chất và các bào quan)" },
        { question: "[Thông hiểu] Năng lượng thoát ra dưới dạng nhiệt có tác dụng gì ở động vật hằng nhiệt?", correctAnswer: "Duy trì thân nhiệt ổn định" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Tại sao khi làm việc trí óc căng thẳng ta vẫn cảm thấy đói?", correctAnswer: "Vì não bộ tiêu thụ một lượng lớn ATP cho dẫn truyền thần kinh" },
        { question: "[Vận dụng] Hậu quả của việc thiếu oxy đối với quá trình chuyển hóa năng lượng?", correctAnswer: "Quá trình dị hóa bị đình trệ, thiếu ATP" },
        { question: "[Vận dụng] Tại sao béo phì liên quan đến mất cân bằng năng lượng?", correctAnswer: "Năng lượng nạp vào (ăn) lớn hơn năng lượng tiêu hao (vận động)" },
        { question: "[Vận dụng] Ý nghĩa của việc trồng cây xanh trong phòng ngủ vào ban đêm (khuyến cáo không nên làm)?", correctAnswer: "Cây hô hấp lấy oxy và thải CO2 gây hại cho người" },
        { question: "[Vận dụng] Tại sao vận động viên cần chế độ ăn giàu carbohydrate?", correctAnswer: "Để tích lũy glycogen cung cấp năng lượng nhanh qua dị hóa" },
        { question: "[Vận dụng] Làm thế nào để tăng cường tốc độ trao đổi chất cơ bản?", correctAnswer: "Tăng cường vận động và rèn luyện cơ bắp" },
        { question: "[Vận dụng] Tại sao nấm lại được xếp vào nhóm sinh vật dị dưỡng?", correctAnswer: "Vì nấm không có diệp lục nên phải hấp thụ chất hữu cơ có sẵn" },
        { question: "[Vận dụng] Vai trò của các enzyme trong trao đổi chất là gì?", correctAnswer: "Làm chất xúc tác cho các phản ứng hóa học diễn ra nhanh chóng" },
        { question: "[Vận dụng] Giải thích hiện tượng héo rũ của cây khi thiếu nước dựa trên trao đổi chất?", correctAnswer: "Trao đổi chất giảm, tế bào mất sức trương" },
        { question: "[Vận dụng] Phân biệt trao đổi chất ở sinh vật đơn bào và đa bào?", correctAnswer: "Đơn bào thực hiện trực tiếp qua màng, đa bào cần cơ quan chuyên trách" }
      ],
      essay: [
        { question: "Phân tích mối quan hệ mật thiết giữa trao đổi chất và chuyển hóa năng lượng trong tế bào. Tại sao nói hai quá trình này là đặc trưng cơ bản và quan trọng nhất của sự sống?", suggestedAnswer: "Trao đổi chất và chuyển hóa năng lượng có mối quan hệ gắn bó không thể tách rời: \n1. Trao đổi chất cung cấp nguyên liệu cho quá trình chuyển hóa năng lượng (dị hóa giải phóng năng lượng từ các hợp chất hữu cơ). \n2. Chuyển hóa năng lượng (ATP) lại cung cấp năng lượng cho các hoạt động của trao đổi chất (vận chuyển chủ động, đồng hóa tổng hợp chất mới). \nNói đây là đặc trưng quan trọng nhất vì: \n- Mọi hoạt động sống (sinh trưởng, cảm ứng, sinh sản) đều cần năng lượng. \n- Khi các quá trình này dừng lại, sinh vật sẽ chết do không duy trì được cấu trúc và chức năng. \n- Đây là cơ sở để sinh vật tồn tại bền vững trong môi trường luôn biến động." }
      ]
    }
  },
  {
    id: "11-2",
    title: "Bài 2: Trao đổi nước và khoáng ở thực vật",
    description: "Quá trình hấp thụ và vận chuyển các chất trong cây.",
    content: "Nước và khoáng là những thành phần thiết yếu cho sự sống của thực vật. \n\n1. Hấp thụ: Rễ là cơ quan chính hấp thụ nước và khoáng nhờ các lông hút. Nước được hấp thụ theo cơ chế thụ động (thẩm thấu), khoáng được hấp thụ theo cơ chế thụ động và chủ động. \n\n2. Vận chuyển: \n- Dòng mạch gỗ (Xylem): Vận chuyển nước và khoáng từ rễ lên lá. Động lực gồm: Lực đẩy của rễ, lực kéo do thoát hơi nước (chính), lực liên kết giữa các phân tử nước. \n- Dòng mạch rây (Phloem): Vận chuyển các chất hữu cơ từ lá đến các cơ quan dự trữ. \n\n3. Thoát hơi nước: Diễn ra chủ yếu qua khí khổng ở lá. Vai trò: Tạo lực kéo dòng mạch gỗ, hạ nhiệt độ lá, giúp khí khổng mở để CO2 khuếch tán vào.",
    keyPoints: [
      "Lông hút là bộ phận quan trọng nhất của rễ.",
      "Thoát hơi nước là động lực chính của dòng mạch gỗ.",
      "Khí khổng đóng mở điều tiết quá trình thoát hơi nước."
    ],
    mindMap: {
      id: "root-11-2",
      label: "Nước & Khoáng ở TV",
      children: [
        { id: "nk1", label: "Hấp thụ", children: [{ id: "nk1-1", label: "Lông hút" }, { id: "nk1-2", label: "Cơ chế" }] },
        { id: "nk2", label: "Vận chuyển", children: [{ id: "nk2-1", label: "Mạch gỗ" }, { id: "nk2-2", label: "Mạch rây" }] },
        { id: "nk3", label: "Thoát hơi nước", children: [{ id: "nk3-1", label: "Khí khổng" }] }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Cơ quan chính hấp thụ nước và khoáng ở thực vật trên cạn là?", options: ["Lá", "Rễ", "Thân", "Hoa"], correctAnswer: 1 },
        { question: "[Nhận biết] Bộ phận nào của rễ trực tiếp hút nước từ đất?", options: ["Chóp rễ", "Miền sinh trưởng", "Lông hút", "Mạch gỗ"], correctAnswer: 2 },
        { question: "[Nhận biết] Nước được hấp thụ vào rễ theo cơ chế nào?", options: ["Chủ động", "Thụ động (Thẩm thấu)", "Nhập bào", "Vận chuyển tích cực"], correctAnswer: 1 },
        { question: "[Nhận biết] Dòng mạch gỗ vận chuyển chủ yếu chất nào?", options: ["Chất hữu cơ", "Nước và muối khoáng", "Hormone", "Vitamin"], correctAnswer: 1 },
        { question: "[Nhận biết] Động lực chính đẩy dòng mạch gỗ lên cao ở cây thân gỗ lớn là?", options: ["Lực đẩy của rễ", "Lực kéo do thoát hơi nước ở lá", "Lực liên kết giữa các phân tử nước", "Áp suất âm"], correctAnswer: 1 },
        { question: "[Nhận biết] Dòng mạch rây vận chuyển chất nào là chủ yếu?", options: ["Nước", "Muối khoáng", "Saccharose (đường) và các chất hữu cơ", "Oxy"], correctAnswer: 2 },
        { question: "[Nhận biết] Cơ quan thực hiện quá trình thoát hơi nước chủ yếu là?", options: ["Thân", "Rễ", "Lá", "Cành"], correctAnswer: 2 },
        { question: "[Nhận biết] Khoáng được hấp thụ vào rễ theo cơ chế nào?", options: ["Chỉ thụ động", "Chỉ chủ động", "Cả thụ động và chủ động", "Thấm tách"], correctAnswer: 2 },
        { question: "[Nhận biết] Cấu tạo của lông hút là?", options: ["Một tế bào biểu bì rễ kéo dài", "Một nhóm tế bào nhu mô", "Một phần của mạch gỗ", "Tế bào ống rây"], correctAnswer: 0 },
        { question: "[Nhận biết] Thoát hơi nước qua lá chủ yếu diễn ra qua?", options: ["Lớp cutin", "Khí khổng", "Biểu bì lá", "Mạch gỗ"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao nước di chuyển từ đất vào lông hút?", options: ["Do lông hút đẩy nước ra", "Do nồng độ chất tan ở dịch tế bào lông hút cao hơn dịch đất (ưu trương hơn)", "Do đất quá khô", "Do rễ co bóp"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vai trò của thoát hơi nước ở lá là gì?", options: ["Làm tăng nhiệt độ lá", "Tạo lực kéo cho dòng mạch gỗ và giúp CO2 khuếch tán vào lá", "Làm lá nhanh héo", "Làm chậm quá trình quang hợp"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự khác biệt về hướng vận chuyển giữa mạch gỗ và mạch rây là?", options: ["Cả hai đều đi lên", "Cả hai đều đi xuống", "Mạch gỗ đi lên, mạch rây đi từ nguồn đến nơi chứa (thường đi xuống/ngang)", "Mạch gỗ đi xuống, mạch rây đi lên"], correctAnswer: 2 },
        { question: "[Thông hiểu] Động lực nào của dòng mạch gỗ là do sự chênh lệch áp suất thẩm thấu?", options: ["Lực đẩy của rễ (áp suất rễ)", "Lực kéo của lá", "Lực liên kết phân tử nước", "Lực mao dẫn"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao khi tế bào khí khổng trương nước thì khí khổng mở?", options: ["Do thành trong dày, thành ngoài mỏng nên khi căng nước thành ngoài căng mạnh hơn làm thành trong cong theo", "Do tế bào chết đi", "Do áp suất khí khí quyển đẩy vào", "Do nước làm tan thành tế bào"], correctAnswer: 0 },
        { question: "[Thông hiểu] Yếu tố ánh sáng ảnh hưởng đến thoát hơi nước như thế nào?", options: ["Làm khí khổng đóng", "Kích thích khí khổng mở và làm tăng nhiệt độ lá dẫn đến tăng thoát hơi nước", "Không có ảnh hưởng", "Chỉ ảnh hưởng vào ban đêm"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao việc bón phân quá mức làm cây khó hút nước?", options: ["Vì phân bón làm đất nóng lên", "Vì nồng độ chất tan trong đất trở nên quá cao (ưu trương) hơn dịch tế bào rễ", "Vì phân bón bao phủ lông hút", "Vì vi khuẩn ăn lông hút"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vai trò của các ion khoáng đối với thực vật là gì?", options: ["Chỉ để làm đẹp", "Thành phần cấu tạo chất sống và điều tiết các quá trình sinh lý", "Cung cấp năng lượng chính cho cây", "Làm tăng độ ngọt của quả"], correctAnswer: 1 },
        { question: "[Thông hiểu] Dòng mạch rây vận chuyển các chất từ đâu đến đâu?", options: ["Từ rễ lên lá", "Từ lá đến các cơ quan dự trữ (rễ, củ, quả) và cơ quan đang sinh trưởng", "Từ thân ra lá", "Từ đất vào rễ"], correctAnswer: 1 },
        { question: "[Thông hiểu] Hiện tượng 'rỉ nhựa' và 'ứ giọt' chứng minh cho điều gì?", options: ["Lực kéo của lá", "Sự tồn tại của áp suất rễ (lực đẩy)", "Cây bị thương", "Cây quá già"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Khi tưới nước cho cây vào buổi trưa nắng gắt, tại sao cây dễ bị héo?", options: ["Vì nước buổi trưa rất nóng", "Vì nước bốc hơi nhanh tạo nhiệt làm cháy lá và làm thay đổi đột ngột trạng thái sinh lý", "Vì nước làm trôi phân bón", "Vì nước làm lá nặng hơn"], correctAnswer: 1 },
        { question: "[Vận dụng] Ở các vùng đất ngập mặn, tại sao nhiều loài cây không sống được?", options: ["Vì quá nhiều muối làm rễ không thể hút nước bằng thẩm thấu", "Vì thiếu ánh sáng", "Vì nước biển quá lạnh", "Vì không có vi khuẩn"], correctAnswer: 0 },
        { question: "[Vận dụng] Giải thích tại sao khi bứng cây đi trồng nơi khác người ta thường tỉa bớt lá?", options: ["Để cây nhẹ hơn", "Để giảm thoát hơi nước trong khi rễ chưa kịp phục hồi chức năng hút nước", "Để cây tập trung nuôi thân", "Để cây ra lá mới đẹp hơn"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao buổi sáng sớm ta thường thấy những giọt nước đọng ở mép lá của một số loài cây bụi?", options: ["Do sương đêm đọng lại", "Do hiện tượng ứ giọt khi độ ẩm không khí quá cao, thoát hơi nước yếu nhưng áp suất rễ vẫn mạnh", "Do cây bị bệnh bốc hơi nước", "Do vi sinh vật tạo ra"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu một cây bị hư hỏng hệ thống lông hút hoàn toàn, điều gì sẽ xảy ra đầu tiên?", options: ["Cây sẽ ra hoa ngay", "Cây bị héo rũ do không hấp thụ được nước", "Cây sẽ mọc thêm lá", "Cây sẽ lấy nước qua thân"], correctAnswer: 1 },
        { question: "[Vận dụng] Trong canh tác, việc xới đất tơi xốp có lợi gì cho quá trình hút khoáng của rễ?", options: ["Để rễ mọc nhanh hơn", "Cung cấp Oxy cho rễ hô hấp tạo ATP dùng cho hút khoáng chủ động", "Làm đất đẹp hơn", "Để giữ phân bón"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao khi trồng cây trên đất cát cần tưới nước thường xuyên hơn đất thịt?", options: ["Vì cát hút nước", "Vì đất cát giữ nước kém, nước dễ thấm sâu xuống tầng dưới khiến rễ khó tiếp cận", "Vì cát nóng hơn", "Vì cây trồng trên cát hút nước nhiều hơn"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao thực vật CAM (như xương rồng) lại đóng khí khổng vào ban ngày?", options: ["Để tránh ánh nắng", "Để hạn chế mất nước tối đa trong điều kiện khô hạn", "Để ngủ ngơi", "Để tích trữ Oxy"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu mạch rây của một cành cây bị bóc vỏ (vòng vỏ), hiện tượng gì xảy ra sau một thời gian?", options: ["Cành đó sẽ chết ngay", "Phần phía trên vết cắt phình to ra do chất hữu cơ bị ứ đọng", "Cành đó sẽ mọc nhiều lá hơn", "Vết cắt sẽ tự liền lại nhanh chóng"], correctAnswer: 1 },
        { question: "[Vận dụng] Phân tích tác động của độ ẩm không khí đến tốc độ thoát hơi nước?", options: ["Độ ẩm càng cao thoát hơi nước càng nhanh", "Độ ẩm càng cao thoát hơi nước càng chậm do chênh lệch nồng độ hơi nước thấp", "Độ ẩm không ảnh hưởng", "Độ ẩm cao làm khí khổng mở to"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Rễ cây hấp thụ nước chủ yếu qua vùng lông hút.", correctAnswer: true },
        { question: "[Nhận biết] Mạch gỗ là các tế bào sống hoàn toàn.", correctAnswer: false },
        { question: "[Nhận biết] Nước di chuyển từ nơi có thế nước thấp đến nơi có thế nước cao.", correctAnswer: false },
        { question: "[Nhận biết] Thoát hơi nước giúp cây hạ nhiệt độ lá.", correctAnswer: true },
        { question: "[Nhận biết] Muối khoáng chỉ được hấp thụ thụ động vào rễ.", correctAnswer: false },
        { question: "[Nhận biết] Khí khổng thường nằm nhiều ở mặt dưới của lá cây trên cạn.", correctAnswer: true },
        { question: "[Nhận biết] Mạch rây vận chuyển nước là chính.", correctAnswer: false },
        { question: "[Nhận biết] Lông hút có thành tế bào dày và cứng.", correctAnswer: false },
        { question: "[Nhận biết] Áp suất rễ là động lực đẩy nước lên cao.", correctAnswer: true },
        { question: "[Nhận biết] Thoát hơi nước có thể xảy ra qua lớp cutin.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Khí khổng mở khi tế bào hình hạt đậu bị mất nước.", correctAnswer: false },
        { question: "[Thông hiểu] Dòng mạch gỗ có tốc độ vận chuyển nhanh hơn dòng mạch rây.", correctAnswer: true },
        { question: "[Thông hiểu] Sự thoát hơi nước tạo ra lực hút kéo nước từ rễ lên lá.", correctAnswer: true },
        { question: "[Thông hiểu] Cây thủy sinh không cần hấp thụ khoáng qua rễ.", correctAnswer: false },
        { question: "[Thông hiểu] Nồng độ ion khoáng trong rễ thường cao hơn trong đất.", correctAnswer: true },
        { question: "[Thông hiểu] Thoát hơi nước qua cutin giảm dần khi lá già đi do lớp cutin dày lên.", correctAnswer: true },
        { question: "[Thông hiểu] Tốc độ thoát hơi nước tỉ lệ thuận với độ ẩm không khí.", correctAnswer: false },
        { question: "[Thông hiểu] Magie (Mg) là thành phần quan trọng cấu tạo nên diệp lục.", correctAnswer: true },
        { question: "[Thông hiểu] Kali (K) đóng vai trò điều tiết sự đóng mở khí khổng.", correctAnswer: true },
        { question: "[Thông hiểu] Dòng mạch rây vận chuyển các chất từ tế bào lá đến các cơ quan tiêu thụ.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Khi trời nắng nóng và gió mạnh, cây sẽ đóng bớt khí khổng để tránh mất nước.", correctAnswer: true },
        { question: "[Vận dụng] Việc bón phân đạm quá nhiều làm cây xanh tốt nhưng dễ bị héo khi gặp hạn.", correctAnswer: true },
        { question: "[Vận dụng] Cây xương rồng có ít khí khổng giúp nó tồn tại ở sa mạc.", correctAnswer: true },
        { question: "[Vận dụng] Hiện tượng ứ giọt xảy ra thường xuyên ở các cây thân gỗ lớn tại rừng nhiệt đới.", correctAnswer: false },
        { question: "[Vận dụng] Việc phủ nilon trên mặt đất giúp giữ ẩm cho cây.", correctAnswer: true },
        { question: "[Vận dụng] Cây bị ngập úng lâu ngày sẽ chết do rễ thiếu Oxy để hô hấp hút khoáng.", correctAnswer: true },
        { question: "[Vận dụng] Tốc độ vận chuyển của mạch rây phụ thuộc vào sự chênh lệch nồng độ chất tan.", correctAnswer: true },
        { question: "[Vận dụng] Mọi phân tử nước khi vào rễ đều phải đi qua đai Caspary.", correctAnswer: true },
        { question: "[Vận dụng] Việc phun nước lên lá vào ban đêm giúp cây tăng cường quang hợp.", correctAnswer: false },
        { question: "[Vận dụng] Hệ rễ của cây trên cạn phát triển mạnh về chiều sâu và chiều rộng để tìm nước.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Cơ quan chuyên trách hấp thụ nước ở rễ là gì?", correctAnswer: "Lông hút" },
        { question: "[Nhận biết] Loại mạch nào vận chuyển nước và khoáng?", correctAnswer: "Mạch gỗ (Xylem)" },
        { question: "[Nhận biết] Loại mạch nào vận chuyển chất hữu cơ?", correctAnswer: "Mạch rây (Phloem)" },
        { question: "[Nhận biết] Cơ chế nước vào rễ là gì?", correctAnswer: "Thẩm thấu (Thụ động)" },
        { question: "[Nhận biết] Động lực đầu dưới của dòng mạch gỗ là gì?", correctAnswer: "Áp suất rễ (Lực đẩy)" },
        { question: "[Nhận biết] Động lực đầu trên của dòng mạch gỗ là gì?", correctAnswer: "Lực kéo do thoát hơi nước" },
        { question: "[Nhận biết] Tên gọi lỗ nhỏ trên lá giúp thoát hơi nước?", correctAnswer: "Khí khổng" },
        { question: "[Nhận biết] Khoáng hấp thụ cần năng lượng gọi là cơ chế gì?", correctAnswer: "Hút khoáng chủ động" },
        { question: "[Nhận biết] Lớp màng mỏng bao phủ lá hạn chế thoát nước gọi là gì?", correctAnswer: "Lớp cutin" },
        { question: "[Nhận biết] Cấu trúc chặn dòng nước đi qua gian bào vào trung trụ rễ?", correctAnswer: "Đai Caspary" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao lông hút dễ bị gãy khi cây bị ngập úng lâu?", correctAnswer: "Do thiếu Oxy, tế bào lông hút bị chết" },
        { question: "[Thông hiểu] Vai trò của lực liên kết giữa các phân tử nước trong mạch gỗ?", correctAnswer: "Tạo thành dòng nước liên tục không bị đứt đoạn" },
        { question: "[Thông hiểu] Tại sao lỗ khí khổng thường tập trung ở mặt dưới lá?", correctAnswer: "Để hạn chế ánh nắng trực tiếp, giảm mất nước" },
        { question: "[Thông hiểu] Kali ảnh hưởng thế nào đến khí khổng?", correctAnswer: "Tăng áp suất thẩm thấu làm tế bào trương nước, khí khổng mở" },
        { question: "[Thông hiểu] Sự khác biệt giữa tế bào mạch gỗ và mạch rây về sự sống?", correctAnswer: "Mạch gỗ là TB chết, mạch rây là TB sống" },
        { question: "[Thông hiểu] Tại sao thoát hơi nước giúp lá không bị cháy nắng?", correctAnswer: "Nước bay hơi thu nhiệt làm hạ nhiệt độ lá" },
        { question: "[Thông hiểu] Mối liên hệ giữa độ ẩm đất và hấp thụ nước?", correctAnswer: "Đất đủ ẩm rễ hút nước dễ dàng nhất" },
        { question: "[Thông hiểu] Tại sao mạch rây cần tế bào kèm?", correctAnswer: "Để cung cấp năng lượng và hỗ trợ vận chuyển" },
        { question: "[Thông hiểu] Tại sao cây hấp thụ khoáng đôi khi chống lại thang nồng độ?", correctAnswer: "Nhờ cơ chế chủ động dùng ATP" },
        { question: "[Thông hiểu] Hiện tượng ứ giọt thường xảy ra ở loại cây nào?", correctAnswer: "Cây bụi, cây thân thảo ở môi trường ẩm" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Tại sao khi trời hanh khô cây lại héo nhanh hơn?", correctAnswer: "Tốc độ thoát hơi nước tăng vọt, rễ hút không kịp" },
        { question: "[Vận dụng] Ý nghĩa của việc thay chậu cây khi cây quá lớn?", correctAnswer: "Tạo không gian cho rễ phát triển và hấp thụ tốt hơn" },
        { question: "[Vận dụng] Tại sao không nên bón phân khi đất đang quá khô?", correctAnswer: "Làm tăng áp suất thẩm thấu của đất, cây bị mất nước" },
        { question: "[Vận dụng] Giải thích hiện tượng cây bị chết khi tưới nước biển?", correctAnswer: "Nước biển ưu trương làm rễ mất nước qua thẩm thấu" },
        { question: "[Vận dụng] Tại sao rừng cây lại làm không khí xung quanh mát mẻ?", correctAnswer: "Nhờ quá trình thoát hơi nước khổng lồ của các tán lá" },
        { question: "[Vận dụng] Tại sao khi cắt hoa cắm bình người ta thường cắt xéo gốc?", correctAnswer: "Tăng diện tích tiếp xúc với nước cho mạch gỗ" },
        { question: "[Vận dụng] Vai trò của CO2 trong việc điều tiết khí khổng?", correctAnswer: "Nồng độ CO2 thấp kích thích khí khổng mở" },
        { question: "[Vận dụng] Tại sao cây lúa cần nhiều nước hơn cây ngô?", correctAnswer: "Do đặc điểm sinh thái và môi trường sống của lúa là dưới nước" },
        { question: "[Vận dụng] Giải thích tại sao nhựa cây thường có vị ngọt?", correctAnswer: "Vì dòng mạch rây vận chuyển Saccharose" },
        { question: "[Vận dụng] Tại sao thực vật sống ở sa mạc thường có rễ rất dài?", correctAnswer: "Để vươn tới nguồn nước ngầm sâu trong đất" }
      ],
      essay: [
        { question: "Trình bày các con đường hấp thụ nước và ion khoáng từ đất vào mạch gỗ của rễ. Tại sao đai Caspary lại có vai trò quan trọng trong tiến trình này?", suggestedAnswer: "Nước và khoáng từ đất vào mạch gỗ theo 2 con đường: \n1. Con đường gian bào: Nước và khoáng đi qua khoảng cách giữa các tế bào và thành tế bào. Đi nhanh nhưng không được chọn lọc. \n2. Con đường tế bào chất: Nước và khoáng đi xuyên qua tế bào chất của các lớp tế bào biểu bì, vỏ. Đi chậm hơn nhưng được tế bào kiểm soát. \nVai trò của đai Caspary: Nằm ở lớp nội bì, đai Caspary không thấm nước. Khi nước đi theo con đường gian bào đến đây, nó bị chặn lại và buộc phải chuyển sang con đường tế bào chất. \nÝ nghĩa: Giúp rễ kiểm soát và chọn lọc các ion khoáng cần thiết, đồng thời ngăn cản các chất độc hại xâm nhập vào hệ mạch của cây." }
      ]
    }
  },
  {
    id: "11-3",
    title: "Bài 3: Hô hấp ở thực vật",
    description: "Quá trình phân giải chất hữu cơ giải phóng năng lượng cho các hoạt động sống.",
    content: "Hô hấp ở thực vật là quá trình chuyển hóa năng lượng của các hợp chất hữu cơ thành năng lượng trong ATP. \n\n1. Phương trình tổng quát: \nC6H12O6 + 6O2 -> 6CO2 + 6H2O + Năng lượng (ATP + Nhiệt). \n\n2. Các con đường hô hấp: \n- Hô hấp hiếu khí: Diễn ra khi có đủ Oxy. Gồm: Đường phân, Chu trình Krebs, Chuỗi truyền electron hô hấp. \n- Lên men (Hô hấp kị khí): Diễn ra trong điều kiện thiếu Oxy (ngập úng, hạt ngâm nước). Gồm: Đường phân và Lên men. \n\n3. Các yếu tố ảnh hưởng: \n- Nước: Tỉ lệ thuận với tốc độ hô hấp. \n- Nhiệt độ: Có nhiệt độ tối ưu, quá cao sẽ ức chế. \n- Oxy: Cần thiết cho hô hấp hiếu khí. \n- Hàm lượng CO2: Nồng độ cao sẽ ức chế hô hấp. \n\n4. Vai trò: Cung cấp năng lượng ATP và các sản phẩm trung gian cho các quá trình tổng hợp.",
    keyPoints: [
      "Hô hấp giải phóng năng lượng ATP và nhiệt.",
      "Ti thể là bào quan chính thực hiện hô hấp hiếu khí.",
      "Kiểm soát hô hấp là cơ sở của việc bảo quản nông sản."
    ],
    mindMap: {
      id: "root-11-3",
      label: "Hô hấp ở TV",
      children: [
        { id: "hh1", label: "Cơ chế", children: [{ id: "hh1-1", label: "Hiếu khí" }, { id: "hh1-2", label: "Kị khí" }] },
        { id: "hh2", label: "Bào quan", children: [{ id: "hh2-1", label: "Ti thể" }] },
        { id: "hh3", label: "Yếu tố ảnh hưởng", children: [{ id: "hh3-1", label: "Nước, Nhiệt độ" }, { id: "hh3-2", label: "O2, CO2" }] }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Nguyên liệu chính của quá trình hô hấp ở thực vật là?", options: ["Saccharose", "Glucose", "Protein", "Lipid"], correctAnswer: 1 },
        { question: "[Nhận biết] Bào quan thực hiện chức năng hô hấp chính ở tế bào thực vật là?", options: ["Lục lạp", "Ti thể", "Lưới nội chất", "Bộ máy Golgi"], correctAnswer: 1 },
        { question: "[Nhận biết] Sản phẩm cuối cùng của quá trình hô hấp hiếu khí gồm?", options: ["CO2, H2O và ATP", "Rượu Ethanol và CO2", "Axit Lactic", "Đường Glucose"], correctAnswer: 0 },
        { question: "[Nhận biết] Giai đoạn đầu tiên của cả hô hấp hiếu khí và lên men là?", options: ["Chu trình Krebs", "Đường phân", "Chuỗi truyền electron", "Oxy hóa Pyruvate"], correctAnswer: 1 },
        { question: "[Nhận biết] Nơi diễn ra quá trình đường phân là?", options: ["Chất nền ti thể", "Màng trong ti thể", "Tế bào chất", "Lục lạp"], correctAnswer: 2 },
        { question: "[Nhận biết] Trong hô hấp hiếu khí, chu trình Krebs diễn ra ở đâu?", options: ["Tế bào chất", "Chất nền ti thể", "Màng trong ti thể", "Màng ngoài ti thể"], correctAnswer: 1 },
        { question: "[Nhận biết] Hô hấp kị khí (lên men) xảy ra ở thực vật trong điều kiện nào?", options: ["Đủ Oxy", "Thiếu Oxy", "Nhiệt độ thấp", "Ánh sáng mạnh"], correctAnswer: 1 },
        { question: "[Nhận biết] Vai trò quan trọng nhất của hô hấp đối với thực vật là?", options: ["Tạo ra chất hữu cơ", "Giải phóng năng lượng ATP", "Thải nước", "Hấp thụ CO2"], correctAnswer: 1 },
        { question: "[Nhận biết] Khi phân giải hoàn toàn 1 phân tử Glucose qua hô hấp hiếu khí, số ATP tạo ra khoảng?", options: ["2 ATP", "30-32 ATP", "36-38 ATP", "10 ATP"], correctAnswer: 2 },
        { question: "[Nhận biết] Yếu tố nào sau đây ức chế quá trình hô hấp nếu nồng độ quá cao?", options: ["O2", "Nước", "CO2", "Nhiệt độ vừa phải"], correctAnswer: 2 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao hô hấp hiếu khí lại tạo ra nhiều năng lượng hơn lên men?", options: ["Vì tiêu tốn nhiều Oxy", "Vì Glucose được oxy hóa hoàn toàn thành CO2 và H2O", "Vì nó diễn ra nhanh hơn", "Vì nó xảy ra trong lục lạp"], correctAnswer: 1 },
        { question: "[Thông hiểu] Năng lượng giải phóng dưới dạng nhiệt trong hô hấp có tác dụng gì?", options: ["Gây lãng phí", "Duy trì nhiệt độ thuận lợi cho các phản ứng sinh hóa trong cây", "Làm cây nhanh héo", "Làm cháy lá"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao hạt khô có cường độ hô hấp rất thấp?", options: ["Vì hạt đã chết", "Vì hàm lượng nước rất thấp không đủ cho các phản ứng sinh hóa", "Vì hạt không có Oxy", "Vì vỏ hạt quá dày"], correctAnswer: 1 },
        { question: "[Thông hiểu] Mối quan hệ giữa quang hợp và hô hấp là gì?", options: ["Đối lập hoàn toàn và không liên quan", "Quang hợp tạo nguyên liệu cho hô hấp, hô hấp cung cấp năng lượng và CO2 cho quang hợp", "Hô hấp tạo ra Oxy cho quang hợp", "Quang hợp tiêu thụ ATP của hô hấp"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao khi ngâm hạt trong nước quá lâu hạt thường không nảy mầm và bị thối?", options: ["Vì quá nhiều nước làm hạt nổ", "Vì thiếu Oxy hạt chuyển sang hô hấp kị khí tạo ra các chất độc (ethanol) làm chết phôi", "Vì vi khuẩn ăn hạt", "Vì nhiệt độ nước quá thấp"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự khác biệt cơ bản giữa đường phân và chu trình Krebs là?", options: ["Đường phân cần Oxy, Krebs không cần", "Đường phân xảy ra ở TB chất, Krebs xảy ra ở ti thể", "Đường phân tạo nhiều ATP hơn Krebs", "Krebs không tạo ra CO2"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao rau quả để trong ngăn mát tủ lạnh lại giữ được lâu hơn?", options: ["Vì tủ lạnh sạch vi khuẩn", "Vì nhiệt độ thấp làm giảm cường độ hô hấp và ức chế vi sinh vật gây hại", "Vì bóng tối trong tủ lạnh", "Vì tủ lạnh kín khí"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vai trò của CO2 trong bảo quản nông sản là gì?", options: ["Làm nông sản đẹp hơn", "Nồng độ CO2 cao ức chế các enzyme hô hấp, làm chậm quá trình tiêu thụ chất hữu cơ", "Diệt sâu bọ hoàn toàn", "Cung cấp dinh dưỡng cho rau"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao hô hấp hiếu khí lại cần ti thể?", options: ["Vì ti thể chứa diệp lục", "Vì ti thể chứa hệ enzyme thực hiện chu trình Krebs và chuỗi truyền electron", "Vì ti thể là nơi chứa Glucose", "Vì ti thể hút Oxy"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự thay đổi trọng lượng của cơ thể thực vật khi hô hấp diễn ra mạnh mà không có quang hợp là gì?", options: ["Tăng lên", "Giảm xuống do mất chất hữu cơ", "Không đổi", "Biến động mạnh"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một người bảo quản khoai tây bằng cách bọc kín trong túi nilon. Sau vài ngày khoai có mùi lạ và mọc mầm yếu. Nguyên nhân là?", options: ["Do quá nhiều Oxy", "Do túi kín làm tích tụ CO2 và hơi nước, gây hô hấp kị khí tạo mùi lạ", "Do ánh sáng xuyên qua túi", "Do khoai tây bị già"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao trong các kho bảo quản thóc lúa hiện đại, người ta thường rút bớt khí Oxy và nạp khí Nitrogen vào?", options: ["Để chống cháy nổ", "Để giảm nồng độ Oxy xuống dưới mức tối thiểu nhằm hạn chế hô hấp", "Để lúa chín nhanh", "Để diệt chuột"], correctAnswer: 1 },
        { question: "[Vận dụng] Trong thực tế, tại sao người ta không nên để quá nhiều hoa tươi hoặc chậu cây trong phòng ngủ đóng kín?", options: ["Ban đêm cây hấp thụ Oxy và thải CO2 gây ngạt cho người", "Hoa tươi có mùi khó chịu", "Hoa hút hết độ ẩm", "Lùm cây có muỗi"], correctAnswer: 0 },
        { question: "[Vận dụng] Tính lượng năng lượng giải phóng từ 180g Glucose qua hô hấp hiếu khí (biết 1 mol Glucose giải phóng khoảng 686 kcal)?", options: ["686 kcal", "1372 kcal", "343 kcal", "2000 kcal"], correctAnswer: 0 },
        { question: "[Vận dụng] Tại sao sau khi vận động mạnh, thân nhiệt con người (cũng như sinh vật khác) lại tăng?", options: ["Do ma sát với không khí", "Do hô hấp tế bào tăng cường giải phóng năng lượng, một phần dưới dạng nhiệt", "Do máu chảy chậm lại", "Do mồ hôi không thoát được"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao việc phơi khô thóc trước khi nhập kho lại là khâu quan trọng nhất?", options: ["Để hạt gạo trắng hơn", "Giảm hàm lượng nước để đưa cường độ hô hấp về mức tối thiểu, ngăn chặn nấm mốc nảy mầm", "Để tiêu diệt sâu mọt hoàn toàn", "Để gạo có mùi thơm"], correctAnswer: 1 },
        { question: "[Vận dụng] Phân tích tác động của việc tưới nước quá nhiều cho cây cảnh trong chậu đóng kín đáy?", options: ["Cây sẽ nhanh lớn do nhiều nước", "Rễ cây bị thiếu Oxy, thực hiện hô hấp kị khí gây tích độc và chết rễ", "Làm đất màu mỡ hơn", "Làm cây xanh hơn"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao nông dân thường cày ải, xới đất trước khi gieo trồng?", options: ["Để diệt cỏ dại tuyệt đối", "Làm đất tơi xốp, thoáng khí cung cấp Oxy cho rễ và hạt hô hấp", "Để đất đẹp hơn", "Để trốn thuế"], correctAnswer: 1 },
        { question: "[Vận dụng] Một bạn học sinh dự đoán: 'Cây sẽ mọc cao hơn nếu được tưới nước muối'. Đây là bước nào trong tiến trình nghiên cứu?", options: ["Đặt câu hỏi", "Hình thành giả thuyết", "Phân tích dữ liệu", "Rút ra kết luận"], correctAnswer: 1 },
        { question: "[Vận dụng] Trong thí nghiệm thử nghiệm thuốc mới, lô đối chứng sẽ được tiêm gì?", options: ["Thuốc mới với liều lượng cao", "Nước cất hoặc giả dược (placebo)", "Một loại thuốc độc khác", "Không tiêm gì cả"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Hô hấp hiếu khí diễn ra trong điều kiện có Oxy.", correctAnswer: true },
        { question: "[Nhận biết] Lên men tạo ra nhiều ATP hơn hô hấp hiếu khí.", correctAnswer: false },
        { question: "[Nhận biết] CO2 là sản phẩm thải của hô hấp.", correctAnswer: true },
        { question: "[Nhận biết] Ti thể có mặt ở mọi tế bào thực vật sống.", correctAnswer: true },
        { question: "[Nhận biết] Đường phân là giai đoạn chung của các con đường hô hấp.", correctAnswer: true },
        { question: "[Nhận biết] Hô hấp chỉ xảy ra ở rễ cây.", correctAnswer: false },
        { question: "[Nhận biết] Nhiệt độ cao luôn làm tăng tốc độ hô hấp mãi mãi.", correctAnswer: false },
        { question: "[Nhận biết] Nước là nguyên liệu trực tiếp của chuỗi truyền electron.", correctAnswer: false },
        { question: "[Nhận biết] ATP là sản phẩm có ích của hô hấp.", correctAnswer: true },
        { question: "[Nhận biết] Hạt khô hoàn toàn không có hoạt động hô hấp.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Hô hấp hiếu khí diễn ra hoàn toàn trong tế bào chất.", correctAnswer: false },
        { question: "[Thông hiểu] Chuỗi truyền electron hô hấp diễn ra ở màng trong ti thể.", correctAnswer: true },
        { question: "[Thông hiểu] Lên men ethanol tạo ra rượu và CO2.", correctAnswer: true },
        { question: "[Thông hiểu] Cường độ hô hấp tỉ lệ thuận với hàm lượng nước trong cơ quan.", correctAnswer: true },
        { question: "[Thông hiểu] Nồng độ CO2 cao có tác dụng bảo quản nông sản.", correctAnswer: true },
        { question: "[Thông hiểu] Hô hấp ở thực vật chỉ xảy ra vào ban đêm.", correctAnswer: false },
        { question: "[Thông hiểu] Oxy là chất nhận electron cuối cùng trong chuỗi truyền electron hô hấp.", correctAnswer: true },
        { question: "[Thông hiểu] Hô hấp cung cấp các sản phẩm trung gian cho các quá trình đồng hóa.", correctAnswer: true },
        { question: "[Thông hiểu] Ánh sáng không ảnh hưởng trực tiếp đến enzym hô hấp.", correctAnswer: true },
        { question: "[Thông hiểu] Ti thể được ví như 'nhà máy điện' của tế bào.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Cây bị ngập úng lâu ngày có thể bị chết do thiếu ATP cung cấp cho hút khoáng chủ động.", correctAnswer: true },
        { question: "[Vận dụng] Việc hút chân không trong bảo quản thực phẩm giúp hạn chế hô hấp.", correctAnswer: true },
        { question: "[Vận dụng] Trong quá trình bảo quản, việc giữ nông sản ở độ ẩm cao là tốt nhất.", correctAnswer: false },
        { question: "[Vận dụng] Hạt đang nảy mầm có cường độ hô hấp rất mạnh.", correctAnswer: true },
        { question: "[Vận dụng] Hô hấp tế bào là phản ứng oxy hóa khử.", correctAnswer: true },
        { question: "[Vận dụng] Thực vật có thể hô hấp bằng cách sử dụng nguồn năng lượng từ Glucose.", correctAnswer: true },
        { question: "[Vận dụng] Nếu thiếu ti thể, thực vật vẫn có thể thực hiện hô hấp hiếu khí bình thường.", correctAnswer: false },
        { question: "[Vận dụng] Việc ủ ấm hạt giống trước khi gieo nhằm kích thích hô hấp giúp hạt nảy mầm nhanh.", correctAnswer: true },
        { question: "[Vận dụng] Nồng độ Oxy thấp khoảng 5% vẫn đảm bảo hô hấp hiếu khí tối ưu.", correctAnswer: false },
        { question: "[Vận dụng] Mất cân bằng giữa hô hấp và quang hợp ở cây trưởng thành dẫn đến suy giảm sinh khối.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Bào quan nào là trung tâm của hô hấp tế bào hiếu khí?", correctAnswer: "Ti thể" },
        { question: "[Nhận biết] Giai đoạn phân giải Glucose thành Pyruvate gọi là gì?", correctAnswer: "Đường phân" },
        { question: "[Nhận biết] Sản phẩm mang năng lượng chủ yếu của hô hấp là gì?", correctAnswer: "ATP" },
        { question: "[Nhận biết] Chất khí nào cần thiết cho hô hấp hiếu khí?", correctAnswer: "Oxy (O2)" },
        { question: "[Nhận biết] Loại hô hấp nào xảy ra khi cây bị ngập úng?", correctAnswer: "Hô hấp kị khí (Lên men)" },
        { question: "[Nhận biết] Sản phẩm khí của hô hấp là gì?", correctAnswer: "Cacbon dioxide (CO2)" },
        { question: "[Nh nhận biết] Chu trình diễn ra trong chất nền ti thể là chu trình gì?", correctAnswer: "Chu trình Krebs" },
        { question: "[Nhận biết] Hô hấp giải phóng năng lượng từ đâu?", correctAnswer: "Các liên kết hóa học trong chất hữu cơ (Glucose)" },
        { question: "[Nh nhận biết] Giai đoạn tạo ra nhiều ATP nhất trong hô hấp là?", correctAnswer: "Chuỗi truyền electron hô hấp" },
        { question: "[Nh nhận biết] Để bảo quản hạt, cần đưa độ ẩm về mức bao nhiêu?", correctAnswer: "Khoảng 12-14% (tùy loại hạt)" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao hô hấp hiếu khí lại ưu việt hơn lên men?", correctAnswer: "Tạo nhiều năng lượng hơn và không tạo sản phẩm độc hại" },
        { question: "[Thông hiểu] Vai trò của nước đối với hoạt động của enzym hô hấp?", correctAnswer: "Làm dung môi và tham gia trực tiếp vào phản ứng thủy phân" },
        { question: "[Thông hiểu] Tại sao nồng độ CO2 cao lại ức chế hô hấp?", correctAnswer: "CO2 là sản phẩm cuối, nồng độ cao làm chuyển dịch cân bằng phản ứng ngược lại hoặc ức chế enzym" },
        { question: "[Thông hiểu] Mối quan hệ giữa hô hấp và thân nhiệt thực vật?", correctAnswer: "Hô hấp mạnh làm tăng nhiệt độ cơ thể" },
        { question: "[Thông hiểu] Tại sao rễ cây cần Oxy?", correctAnswer: "Để thực hiện hô hấp hiếu khí tạo ATP cho các hoạt động sống và hút khoáng" },
        { question: "[Thông hiểu] Sự khác biệt giữa sản phẩm của lên men rượu và lên men lactic?", correctAnswer: "Rượu tạo ra CO2, Lactic không tạo CO2" },
        { question: "[Thông hiểu] Tại sao ti thể có màng trong gấp nếp?", correctAnswer: "Để tăng diện tích bề mặt chứa các protein của chuỗi truyền electron" },
        { question: "[Thông hiểu] Ý nghĩa của giai đoạn đường phân?", correctAnswer: "Cung cấp ATP ban đầu và Pyruvate cho các bước sau" },
        { question: "[Thông hiểu] Tại sao hoa cắt cành nhanh héo trong phòng nóng?", correctAnswer: "Nhiệt độ cao làm tăng hô hấp, tiêu thụ nhanh chất dự trữ" },
        { question: "[Thông hiểu] Hô hấp hiếu khí có mấy giai đoạn chính?", correctAnswer: "3 giai đoạn" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Giải thích hiện tượng hạt nảy mầm tỏa nhiệt mạnh?", correctAnswer: "Hô hấp diễn ra rất mạnh để cung cấp ATP, một lượng lớn nhiệt năng thoát ra" },
        { question: "[Vận dụng] Tại sao phải xới đất sau khi mưa lớn?", correctAnswer: "Để làm thoáng đất, cung cấp Oxy tránh cho rễ bị ngạt" },
        { question: "[Vận dụng] Phương pháp bảo quản rau bằng màng nilon đục lỗ có tác dụng gì?", correctAnswer: "Hạn chế thoát nước nhưng vẫn cho phép trao đổi khí O2 và CO2 tránh hô hấp kị khí" },
        { question: "[Vận dụng] Tại sao người ta thường bảo quản rau xanh bằng cách phun sương nước?", correctAnswer: "Giữ ẩm để duy trì trạng thái trương nước và giảm cường độ hô hấp do nhiệt độ bề mặt giảm" },
        { question: "[Vận dụng] Tại sao trái cây chín thường ấm hơn trái cây xanh?", correctAnswer: "Quá trình chín đi kèm with cường độ hô hấp tăng đột biến (đỉnh hô hấp)" },
        { question: "[Vận dụng] Tính số ATP thu được từ 10 phân tử Glucose qua đường phân?", correctAnswer: "20 ATP" },
        { question: "[Vận dụng] Tại sao lúa đã phơi khô vẫn có thể bị hỏng nếu để trong kho ẩm?", correctAnswer: "Hạt hút ẩm kích thích enzyme hô hấp hoạt động trở lại, gây mốc và nóng" },
        { question: "[Vận dụng] Tại sao không sấy khô nông sản ở nhiệt độ quá cao?", correctAnswer: "Làm biến tính enzyme và có thể làm chết phôi (đối với hạt giống)" },
        { question: "[Vận dụng] Vai trò của kho lạnh trong xuất khẩu hoa quả?", correctAnswer: "Kéo dài thời gian bảo quản bằng cách hạ thấp tối đa cường độ hô hấp" },
        { question: "[Vận dụng] Giải thích hiện tượng 'ngộ độc ATP' (hiếm gặp ở thực vật)?", correctAnswer: "Thực tế thực vật điều hòa rất tốt, dư ATP sẽ ức chế ngược các enzyme đường phân" }
      ],
      essay: [
        { question: "Phân tích các yếu tố môi trường ảnh hưởng đến cường độ hô hấp ở thực vật. Từ đó, hãy đề xuất các biện pháp kỹ thuật để bảo quản nông sản (hạt, quả, rau) dựa trên kiến thức về hô hấp.", suggestedAnswer: "Các yếu tố ảnh hưởng: \n1. Nước: Là dung môi và môi trường các phản ứng, độ ẩm cao tăng hô hấp. \n2. Nhiệt độ: Ảnh hưởng trực tiếp đến hoạt động của enzyme. Mỗi loài có nhiệt độ tối ưu. \n3. Oxy: Cần cho hô hấp hiếu khí. Thiếu Oxy cây chuyển sang lên men gây hại. \n4. CO2: Sản phẩm cuối cùng, nồng độ cao (trên 40%) ức chế hô hấp. \nBiện pháp bảo quản: \n- Đối với hạt: Phơi khô (giảm nước) là quan trọng nhất. \n- Đối với rau, quả: Bảo quản lạnh (giảm nhiệt độ), bảo quản trong điều kiện nồng độ CO2 cao hoặc nồng độ O2 thấp (túi nilon, kho kín) để làm chậm hô hấp. \n- Tránh làm nông sản bị tổn thương cơ học vì sẽ kích thích hô hấp mạnh tại vết thương." }
      ]
    }
  },
  {
    id: "11-4",
    title: "Bài 4: Quang hợp ở thực vật",
    description: "Quá trình tổng hợp chất hữu cơ từ các chất vô cơ nhờ năng lượng ánh sáng.",
    content: "Quang hợp là quá trình lá cây sử dụng CO2 và nước để tổng hợp chất hữu cơ (Glucose) và giải phóng Oxy nhờ năng lượng ánh sáng do diệp lục hấp thụ. \n\n1. Phương trình tổng quát: \n6CO2 + 12H2O --(Ánh sáng, Diệp lục)--> C6H12O6 + 6O2 + 6H2O. \n\n2. Bào quan và sắc tố: \n- Lục lạp: Có màng kép, hệ thống thylakoid (chứa diệp lục) và chất nền (stroma). \n- Sắc tố: Diệp lục (Chlorophyll) hấp thụ ánh sáng chính, Carotenoid hỗ trợ và bảo vệ. \n\n3. Các pha của quang hợp: \n- Pha sáng: Diễn ra tại thylakoid, chuyển hóa quang năng thành hóa năng trong ATP và NADPH. \n- Pha tối (Chu trình Calvin): Diễn ra tại stroma, sử dụng ATP, NADPH để khử CO2 thành đường. \n\n4. Các nhóm thực vật: C3 (đa số cây), C4 (cây vùng nhiệt đới: ngô, mía), CAM (cây mọng nước ở sa mạc: xương rồng, dứa). \n\n5. Vai trò: Cung cấp thức ăn cho sinh giới, điều hòa khí quyển, cung cấp nguyên liệu công nghiệp.",
    keyPoints: [
      "Quang hợp là quá trình đồng hóa cơ bản nhất.",
      "Lục lạp là bào quan chuyên trách quang hợp.",
      "Oxy sinh ra trong quang hợp có nguồn gốc từ nước."
    ],
    mindMap: {
      id: "root-11-4",
      label: "Quang hợp ở TV",
      children: [
        { id: "qh1", label: "Cơ chế", children: [{ id: "qh1-1", label: "Pha sáng" }, { id: "qh1-2", label: "Pha tối" }] },
        { id: "qh2", label: "Nhóm thực vật", children: [{ id: "qh2-1", label: "C3, C4, CAM" }] },
        { id: "qh3", label: "Sắc tố", children: [{ id: "qh3-1", label: "Diệp lục, Carotenoid" }] }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Nguyên liệu của quá trình quang hợp gồm?", options: ["Glucose và Oxy", "CO2 và Nước", "Sắc tố và ATP", "Năng lượng hóa học"], correctAnswer: 1 },
        { question: "[Nhận biết] Oxy giải phóng trong quang hợp có nguồn gốc từ?", options: ["CO2", "Nước (H2O)", "Glucose", "Diệp lục"], correctAnswer: 1 },
        { question: "[Nhận biết] Bào quan thực hiện chức năng quang hợp là?", options: ["Ti thể", "Lục lạp", "Không bào", "Ribosome"], correctAnswer: 1 },
        { question: "[Nhận biết] Sắc tố trực tiếp tham gia chuyển hóa quang năng thành hóa năng là?", options: ["Diệp lục a", "Diệp lục b", "Carotene", "Xanthophyll"], correctAnswer: 0 },
        { question: "[Nhận biết] Pha sáng của quang hợp diễn ra ở đâu?", options: ["Chất nền (stroma)", "Màng thylakoid", "Màng lục lạp", "Tế bào chất"], correctAnswer: 1 },
        { question: "[Nhận biết] Pha tối (Chu trình Calvin) diễn ra ở đâu?", options: ["Màng thylakoid", "Chất nền (stroma)", "Lumen thylakoid", "Ti thể"], correctAnswer: 1 },
        { question: "[Nhận biết] Sản phẩm của pha sáng cung cấp cho pha tối là?", options: ["O2 và ATP", "ATP và NADPH", "CO2 và NADPH", "Glucose và ATP"], correctAnswer: 1 },
        { question: "[Nhận biết] Nhóm sắc tố phụ giúp hấp thụ và truyền năng lượng cho diệp lục là?", options: ["Chlorophyll b", "Carotenoid", "Phycobilin", "Xanthophyll"], correctAnswer: 1 },
        { question: "[Nhận biết] Chất nhận CO2 đầu tiên trong chu trình Calvin là?", options: ["G3P", "3-PGA", "Ribulose-1,5-bisphosphate (RuBP)", "PEP"], correctAnswer: 2 },
        { question: "[Nhận biết] Thực vật C4 thường là những loài cây nào?", options: ["Lúa, đậu", "Xương rồng, dứa", "Ngô, mía, cỏ lồng vực", "Rêu"], correctAnswer: 2 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao lá cây thường có màu xanh lục?", options: ["Vì diệp lục hấp thụ mạnh ánh sáng xanh lục", "Vì diệp lục không hấp thụ ánh sáng xanh lục và phản xạ nó vào mắt ta", "Vì cây thích màu xanh", "Vì CO2 có màu xanh"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vai trò của pha sáng trong quang hợp là?", options: ["Tổng hợp Glucose", "Chuyển hóa quang năng thành hóa năng trong ATP và NADPH", "Giải phóng CO2", "Tạo ra nước"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao thực vật CAM lại thực hiện cố định CO2 vào ban đêm?", options: ["Để tránh ánh nắng làm phân hủy enzyme", "Để tiết kiệm nước bằng cách đóng khí khổng vào ban ngày", "Vì ban đêm có nhiều CO2 hơn", "Vì ban đêm mát mẻ dễ tổng hợp đường hơn"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự khác biệt chính giữa thực vật C3 và C4 là gì?", options: ["Thực vật C4 không có pha sáng", "Thực vật C4 có hiệu suất quang hợp cao hơn và điểm bù CO2 thấp hơn", "Thực vật C3 không cần nước", "Thực vật C3 chỉ sống ở sa mạc"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vai trò của Carotenoid đối với lá cây là?", options: ["Tạo ra màu xanh", "Hấp thụ ánh sáng ở các bước sóng diệp lục không hấp thụ được và bảo vệ diệp lục", "Tổng hợp carbohydrate", "Vận chuyển nước"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao quang hợp lại có ý nghĩa quyết định đối với sự sống của con người?", options: ["Vì nó tạo ra bóng mát", "Vì nó tạo ra chất hữu cơ làm thức ăn và giải phóng Oxy", "Vì nó làm đẹp môi trường", "Vì nó tạo ra nước"], correctAnswer: 1 },
        { question: "[Thông hiểu] Điểm bù ánh sáng là gì?", options: ["Cường độ ánh sáng tối đa mà cây chịu được", "Cường độ ánh sáng tại đó cường độ quang hợp bằng cường độ hô hấp", "Ánh sáng giúp cây ra hoa", "Ánh sáng làm cây chết"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao nồng độ CO2 quá thấp sẽ làm ngừng quá trình quang hợp?", options: ["Vì cây bị ngạt", "Vì không có nguyên liệu cho pha tối", "Vì làm chết lục lạp", "Vì làm khí khổng đóng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Chu trình Calvin có ý nghĩa gì?", options: ["Giải phóng Oxy", "Khử CO2 thành hợp chất hữu cơ (đường)", "Tạo ra ATP cho cây", "Phân giải nước"], correctAnswer: 1 },
        { question: "[Thông hiểu] Mối quan hệ giữa cấu tạo lá và chức năng quang hợp?", options: ["Lá mỏng để dễ rụng", "Lá có diện tích bề mặt lớn, chứa nhiều lục lạp và hệ thống khí khổng để hấp thụ ánh sáng và trao đổi khí hữu hiệu", "Lá có gai để tự vệ", "Lá có màu xanh để xua đuổi sâu bọ"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu sử dụng nước có chứa Oxy phóng xạ (O18) cho một cây xanh đang quang hợp, Oxy giải phóng ra sẽ như thế nào?", options: ["Không chứa O18", "Tất cả đều chứa O18", "Một nửa chứa O18", "Phóng xạ nằm trong Glucose"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao năng suất cây trồng ở nhóm C4 thường cao hơn nhóm C3?", options: ["Vì chúng nhiều lá hơn", "Vì chúng không có hiện tượng hô hấp sáng và sử dụng CO2 hiệu quả hơn", "Vì chúng cần ít nước hơn", "Vì chúng sống lâu hơn"], correctAnswer: 1 },
        { question: "[Vận dụng] Một bạn học sinh trồng cây trong phòng kín sử dụng đèn LED màu xanh lục đơn sắc. Kết quả quang hợp sẽ như thế nào?", options: ["Quang hợp diễn ra rất mạnh", "Quang hợp diễn ra cực kỳ yếu hoặc ngừng lại vì diệp lục phản xạ ánh sáng xanh lục", "Cây sẽ phát triển nhanh hơn", "Không có thay đổi gì"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao việc trồng rừng lại góp phần giảm hiệu ứng nhà kính?", options: ["Vì rừng giữ nhiệt", "Vì cây xanh quang hợp hấp thụ một lượng lớn CO2 từ khí quyển", "Vì rừng tạo ra mưa", "Vì cây xanh che khuất mặt trời"], correctAnswer: 1 },
        { question: "[Vận dụng] Giải thích tại sao một số loài cây như vạn lộc, tía tô lại có màu đỏ nhưng vẫn quang hợp bình thường?", options: ["Vì chúng không cần diệp lục", "Vì chúng vẫn chứa diệp lục nhưng bị che khuất bởi các sắc tố màu đỏ (anthocyanin)", "Vì sắc tố đỏ cũng quang hợp được", "Vì chúng lấy năng lượng từ đất"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao bón phân đạm hợp lý lại làm tăng năng suất quang hợp?", options: ["Vì đạm làm cây ngọt hơn", "Vì đạm là thành phần cấu tạo nên enzyme và diệp lục tham gia vào quang hợp", "Vì đạm làm khí khổng mở to", "Vì đạm thu hút ánh sáng"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao khi thắp đèn ban đêm cho cây thanh long lại giúp cây ra hoa kết quả trái vụ?", options: ["Làm cây sợ ban đêm", "Ánh sáng đèn kích thích quang hợp bổ sung và điều chỉnh nhịp sinh học (phát triển bộ máy quang hợp)", "Làm sâu bọ không dám đến", "Làm nóng cây"], correctAnswer: 1 },
        { question: "[Vận dụng] Một thí nghiệm đo được cường độ quang hợp của cây A đạt tối đa ở cường độ ánh sáng thấp hơn cây B. Kết luận nào là đúng?", options: ["Cây A là cây ưa sáng, cây B là cây ưa bóng", "Cây A là cây ưa bóng, cây B là cây ưa sáng", "Cây A sống lâu hơn cây B", "Cây B cần ít nước hơn cây A"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao thực vật C4 và CAM lại có cơ chế cố định CO2 hai lần?", options: ["Để tạo ra gấp đôi lượng đường", "Để tích lũy CO2 hiệu quả trong điều kiện nồng độ CO2 thấp hoặc khí khổng đóng", "Để lãng phí năng lượng", "Để bảo vệ lá"], correctAnswer: 1 },
        { question: "[Vận dụng] Ý nghĩa của việc trồng xen canh cây ưa sáng và cây ưa bóng?", options: ["Để tiết kiệm đất và sử dụng tối ưu nguồn năng lượng ánh sáng ở các tầng khác nhau", "Để cây ưa sáng che nắng cho cây ưa bóng", "Để hai cây cạnh tranh nhau", "Để khu vườn đẹp hơn"], correctAnswer: 0 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Quang hợp chỉ diễn ra ở lá cây.", correctAnswer: false },
        { question: "[Nhận biết] Diệp lục b là trung tâm của phản ứng quang hợp.", correctAnswer: false },
        { question: "[Nhận biết] Oxy được sinh ra từ quá trình phân ly nước ở pha sáng.", correctAnswer: true },
        { question: "[Nhận biết] Pha tối của quang hợp không cần ánh sáng trực tiếp.", correctAnswer: true },
        { question: "[Nhận biết] Lục lạp có cấu tạo gồm 2 lớp màng.", correctAnswer: true },
        { question: "[Nhận biết] Tinh bột là sản phẩm dự trữ của quang hợp.", correctAnswer: true },
        { question: "[Nhận biết] Thực vật CAM cố định CO2 vào ban ngày.", correctAnswer: false },
        { question: "[Nhận biết] ATP và NADPH là sản phẩm của pha tối.", correctAnswer: false },
        { question: "[Nhận biết] Nước là nguyên liệu cung cấp electron cho quang hợp.", correctAnswer: true },
        { question: "[Nhận biết] Carotenoid là sắc tố chính của quang hợp.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Pha tối diễn ra vào ban đêm ở mọi loài thực vật.", correctAnswer: false },
        { question: "[Thông hiểu] Chu trình Calvin xảy ra ở mọi loài thực vật (C3, C4, CAM).", correctAnswer: true },
        { question: "[Thông hiểu] Hiệu suất quang hợp của thực vật C3 cao hơn thực vật C4.", correctAnswer: false },
        { question: "[Thông hiểu] Quang hợp góp phần ngăn chặn sự nóng lên toàn cầu.", correctAnswer: true },
        { question: "[Thông hiểu] Hô hấp sáng chỉ xảy ra ở thực vật C3.", correctAnswer: true },
        { question: "[Thông hiểu] Diện tích lá tỉ lệ thuận với khả năng quang hợp (trong giới hạn).", correctAnswer: true },
        { question: "[Thông hiểu] Ánh sáng đỏ có hiệu quả quang hợp hơn ánh sáng xanh tím.", correctAnswer: true },
        { question: "[Thông hiểu] Pha tối sử dụng năng lượng từ ATP và NADPH do pha sáng cung cấp.", correctAnswer: true },
        { question: "[Thông hiểu] Sự phân ly nước cần có năng lượng ánh sáng.", correctAnswer: true },
        { question: "[Thông hiểu] Thực vật C4 có 2 loại lục lạp khác nhau ở tế bào mô giậu và bao bó mạch.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Việc tưới nước đầy đủ giúp tăng năng suất quang hợp vì nước là nguyên liệu và giúp khí khổng mở.", correctAnswer: true },
        { question: "[Vận dụng] Trồng cây dưới ánh sáng vàng nhẹ sẽ cho năng suất quang hợp cao nhất.", correctAnswer: false },
        { question: "[Vận dụng] Thực vật CAM có năng suất sinh học thấp hơn thực vật C3 và C4.", correctAnswer: true },
        { question: "[Vận dụng] Việc cung cấp thêm CO2 trong nhà kính có thể làm tăng năng suất cây trồng.", correctAnswer: true },
        { question: "[Vận dụng] Diệp lục có thể hoạt động mà không cần ánh sáng.", correctAnswer: false },
        { question: "[Vận dụng] Phân ly nước diễn ra trong stroma của lục lạp.", correctAnswer: false },
        { question: "[Vận dụng] Các cây có lá màu đỏ hoàn toàn (như phong đỏ) không thể quang hợp.", correctAnswer: false },
        { question: "[Vận dụng] Cường độ quang hợp luôn tăng tỉ lệ thuận với cường độ ánh sáng.", correctAnswer: false },
        { question: "[Vận dụng] Thực vật C4 sống phổ biến ở vùng ôn đới.", correctAnswer: false },
        { question: "[Vận dụng] Quang hợp là quá trình chuyển hóa năng lượng quan trọng nhất trong sinh quyển.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Bào quan nào thực hiện quang hợp?", correctAnswer: "Lục lạp" },
        { question: "[Nhận biết] Sắc tố chính hấp thụ ánh sáng là gì?", correctAnswer: "Diệp lục (Chlorophyll)" },
        { question: "[Nhận biết] Nguồn carbon dùng cho quang hợp là gì?", correctAnswer: "CO2" },
        { question: "[Nhận biết] Khí nào được giải phóng ra trong quang hợp?", correctAnswer: "Oxy (O2)" },
        { question: "[Nhận biết] Pha nào cần ánh sáng trực tiếp?", correctAnswer: "Pha sáng" },
        { question: "[Nhận biết] Tên gọi khác của pha tối là gì?", correctAnswer: "Chu trình Calvin" },
        { question: "[Nhận biết] Chất nào do pha sáng tạo ra được dùng ở pha tối?", correctAnswer: "ATP và NADPH" },
        { question: "[Nhận biết] Nhóm thực vật nào gồm mía, ngô?", correctAnswer: "Thực vật C4" },
        { question: "[Nhận biết] Tên sắc tố có màu vàng, cam, đỏ?", correctAnswer: "Carotenoid" },
        { question: "[Nhận biết] Nơi diễn ra chu trình Calvin là gì?", correctAnswer: "Chất nền (Stroma)" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao quang hợp lại thải ra Oxy?", correctAnswer: "Do quá trình phân ly nước ở pha sáng tạo ra H+ và e- để bù cho diệp lục" },
        { question: "[Thông hiểu] Vai trò của enzyme Rubisco là gì?", correctAnswer: "Cố định CO2 vào hợp chất 5C (RuBP)" },
        { question: "[Thông hiểu] Tại sao lá cây C4 có hiệu suất quang hợp cao?", correctAnswer: "Không có hô hấp sáng và nồng độ CO2 tại nơi cố định được duy trì cao" },
        { question: "[Thông hiểu] Điểm bảo hòa ánh sáng là gì?", correctAnswer: "Cường độ ánh sáng tại đó tăng ánh sáng không làm tăng quang hợp" },
        { question: "[Thông hiểu] Ý nghĩa của việc thực vật CAM đóng khí khổng ban ngày?", correctAnswer: "Chống mất nước tối đa ở môi trường khô hạn" },
        { question: "[Thông hiểu] NADPH có vai trò gì trong pha tối?", correctAnswer: "Cung cấp electron và năng lượng để khử hợp chất hữu cơ" },
        { question: "[Thông hiểu] Tại sao quang hợp lại điều hòa không khí?", correctAnswer: "Hấp thụ CO2 (gây nóng) và giải phóng O2 (duy trì sự sống)" },
        { question: "[Thông hiểu] Sự khác biệt về không gian cố định CO2 ở cây C4?", correctAnswer: "Cố định lần 1 ở TB mô giậu, lần 2 ở TB bao bó mạch" },
        { question: "[Thông hiểu] Tại sao pha tối lại gọi là chu trình?", correctAnswer: "Vì chất nhận CO2 ban đầu được tái sinh sau mỗi vòng" },
        { question: "[Thông hiểu] Ảnh hưởng của nồng độ CO2 đến quang hợp là?", correctAnswer: "Tỉ lệ thuận trong giới hạn cho phép (đến điểm bảo hòa CO2)" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Làm thế nào để biết một loại cây là cây ưa sáng hay ưa bóng qua màu lá?", correctAnswer: "Cây ưa bóng thường có lá màu xanh thẫm, diện tích lớn" },
        { question: "[Vận dụng] Tại sao cây trong nhà kính thường có năng suất cao hơn?", correctAnswer: "Kiểm soát được tối ưu ánh sáng, CO2, nhiệt độ và nước" },
        { question: "[Vận dụng] Nếu pha tối bị ngừng lại, pha sáng có tiếp tục mãi được không?", correctAnswer: "Không, vì pha sáng sẽ thiếu nguyên liệu tái chế (ADP, NADP+)" },
        { question: "[Vận dụng] Tại sao mùa đông ở vùng ôn đới cây xanh thường rụng lá?", correctAnswer: "Để hạn chế thoát hơi nước và giảm tiêu hao năng lượng khi ánh sáng yếu" },
        { question: "[Vận dụng] Giải thích hiện tượng hô hấp sáng làm giảm năng suất cây trồng?", correctAnswer: "Làm lãng phí từ 20-50% sản phẩm quang hợp mà không tạo ATP" },
        { question: "[Vận dụng] Tại sao tưới nước mặn cây lại chết dựa trên quang hợp?", correctAnswer: "Khí khổng đóng, CO2 không vào được, pha tối dừng" },
        { question: "[Vận dụng] Ý nghĩa thực tiễn của việc chọn giống cây trồng có bộ lá khỏe, bền?", correctAnswer: "Kéo dài thời gian quang hợp, tăng năng suất" },
        { question: "[Vận dụng] Tại sao quang hợp ở cây dứa lại diễn ra chậm hơn lúa?", correctAnswer: "Dứa là cây CAM, phải tích lũy CO2 đêm và sử dụng dần ngày nên tốc độ chậm" },
        { question: "[Vận dụng] Vai trò của phân bón vi lượng (như Fe, Mn) đối với quang hợp?", correctAnswer: "Tham gia cấu tạo enzyme và hệ vận chuyển electron" },
        { question: "[Vận dụng] Tại sao rừng Amazon được gọi là lá phổi xanh của Trái Đất?", correctAnswer: "Khả năng quang hợp khổng lồ cung cấp Oxy và hấp thụ CO2 toàn cầu" }
      ],
      essay: [
        { question: "Phân biệt các nhóm thực vật C3, C4 và CAM về các chỉ tiêu: Chất nhận CO2 đầu tiên, sản phẩm ổn định đầu tiên, thời gian và không gian diễn ra, năng suất sinh học. Tại sao các nhóm này lại có sự khác biệt như vậy?", suggestedAnswer: "Sự khác biệt chính: \n- C3: Chất nhận RuBP, sản phẩm 3-PGA, diễn ra ngày tại TB mô giậu. Năng suất trung bình. \n- C4: Chất nhận PEP, sản phẩm OAA, lần 1 tại TB mô giậu, lần 2 tại TB bao bó mạch. Năng suất cao nhất. \n- CAM: Chất nhận PEP, sản phẩm OAA, lần 1 đêm, lần 2 ngày cùng tại TB mô giậu. Năng suất thấp. \nNguyên nhân: Do sự thích nghi với các môi trường sống khác nhau. C3 thích nghi vùng ôn đới, C4 vùng nhiệt đới nóng ẩm có ánh sáng mạnh, CAM vùng sa mạc khô hạn. Sự tiến hóa này giúp thực vật tồn tại và tối ưu hóa quá trình tổng hợp chất hữu cơ trong điều kiện khắc nghiệt." }
      ]
    }
  },
  {
    id: "11-5",
    title: "Bài 5: Thí nghiệm về quang hợp và hô hấp",
    description: "Các thí nghiệm chứng minh vai trò và điều kiện của quang hợp và hô hấp ở thực vật.",
    content: "Thí nghiệm về quang hợp và hô hấp giúp hiểu rõ các quá trình sinh lí này thông qua các hiện tượng quan sát được. \n\n1. Quang hợp: Chứng minh sự tạo thành tinh bột (thí nghiệm dùng Iốt), chứng minh sự thải oxy (thí nghiệm với cành rong đuôi chó). \n\n2. Hô hấp: Chứng minh sự thải CO2 (thí nghiệm dùng nước vôi trong), sự hút O2 (thí nghiệm dùng nến cháy), sự tỏa nhiệt (thí nghiệm dùng phích giữ nhiệt). \n\n3. Ý nghĩa: Giúp học sinh nắm vững kiến thức lí thuyết và rèn luyện kỹ năng thực hành, quan sát hiện tượng khoa học.",
    keyPoints: [
      "Quang hợp giải phóng O2 và tổng hợp tinh bột.",
      "Hô hấp tiêu thụ O2, thải CO2 và tỏa nhiệt.",
      "Thí nghiệm thực hành giúp củng cố kiến thức lí thuyết."
    ],
    mindMap: {
      id: "root-11-5",
      label: "Thí nghiệm Quang hợp & Hô hấp",
      children: [
        { id: "tn1", label: "Quang hợp", children: [{ id: "tn1-1", label: "Tạo tinh bột" }, { id: "tn1-2", label: "Thải Oxy" }] },
        { id: "tn2", label: "Hô hấp", children: [{ id: "tn2-1", label: "Thải CO2" }, { id: "tn2-2", label: "Hút O2" }, { id: "tn2-3", label: "Tỏa nhiệt" }] }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Thuốc thử nào dùng để nhận biết tinh bột trong thí nghiệm quang hợp?", options: ["Nước vôi trong", "Dung dịch Iốt", "Dung dịch Xanh metylen", "Axit HCl"], correctAnswer: 1 },
        { question: "[Nhận biết] Trong thí nghiệm chứng minh quang hợp thải oxy, ta thường sử dụng mẫu vật nào?", options: ["Cây lúa", "Cây rong đuôi chó", "Cây xương rồng", "Cây khoai tây"], correctAnswer: 1 },
        { question: "[Nhận biết] Hiện tượng nước vôi trong bị vẩn đục trong thí nghiệm hô hấp là do khí nào?", options: ["Oxy", "Nitơ", "Cacbon đioxit (CO2)", "Hiđrô"], correctAnswer: 2 },
        { question: "[Nhận biết] Trong thí nghiệm hô hấp tỏa nhiệt, phích giữ nhiệt dùng để?", options: ["Cung cấp ánh sáng", "Ngăn cản sự mất nhiệt ra môi trường", "Cung cấp nước", "Đo nhiệt độ"], correctAnswer: 1 },
        { question: "[Nhận biết] Hiện tượng nến tắt trong phích đựng hạt nảy mầm chứng tỏ quá trình hô hấp đã?", options: ["Thải CO2", "Tiêu thụ O2", "Tỏa nhiệt", "Hút nước"], correctAnswer: 1 },
        { question: "[Nhận biết] Để chứng minh tinh bột được tạo thành, ta cần dùng lá cây đã?", options: ["Để ngoài sáng", "Để trong bóng tối hoàn toàn", "Phun nước", "Ngắt khỏi cây"], correctAnswer: 0 },
        { question: "[Nhận biết] Bọt khí thoát ra trong thí nghiệm quang hợp khi có ánh sáng là khí?", options: ["CO2", "O2", "N2", "CH4"], correctAnswer: 1 },
        { question: "[Nhận biết] Tại sao phải nhúng lá vào cồn đun sôi trước khi thử Iốt?", options: ["Để làm lá sạch", "Để tẩy sắc tố diệp lục", "Để làm chín lá", "Để diệt khuẩn"], correctAnswer: 1 },
        { question: "[Nhận biết] Hạt nảy mầm thường được dùng trong thí nghiệm hô hấp vì?", options: ["Chúng có kích thước lớn", "Chúng đang có cường độ hô hấp mạnh", "Chúng dễ kiếm", "Chúng có màu đẹp"], correctAnswer: 1 },
        { question: "[Nhận biết] Trong thí nghiệm quang hợp, việc che một phần lá bằng giấy màu đen nhằm?", options: ["Làm đẹp cho lá", "Tạo vùng không tiếp xúc với ánh sáng", "Giữ ấm cho lá", "Ngăn cản sự thoát hơi nước"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao khi thử Iốt, phần lá không bị che bởi giấy đen lại có màu xanh đen?", options: ["Do có hiện tượng quang hợp tổng hợp tinh bột", "Do giấy đen làm hỏng lá", "Do diệp lục phản ứng với Iốt", "Do lá bị héo"], correctAnswer: 0 },
        { question: "[Thông hiểu] Mục đích của việc ngâm hạt vào nước ấm trước khi làm thí nghiệm hô hấp là?", options: ["Để làm sạch hạt", "Để kích thích hạt nảy mầm, nâng cao cường độ hô hấp", "Để làm hạt mềm ra", "Để sát trùng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Trong thí nghiệm chứng minh thải CO2, tại sao phải dùng phễu đổ nước vào bình chứa hạt?", options: ["Để hạt không bị cháy", "Để đẩy khí CO2 sang bình đựng nước vôi trong", "Để cung cấp nước cho hạt", "Để quan sát mực nước"], correctAnswer: 1 },
        { question: "[Thông hiểu] Nếu thay hạt nảy mầm bằng hạt khô trong thí nghiệm tỏa nhiệt, kết quả sẽ thế nào?", options: ["Nhiệt độ tăng mạnh hơn", "Nhiệt độ không tăng hoặc tăng không đáng kể", "Phích sẽ bị nổ", "Nhiệt độ giảm"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao thí nghiệm quang hợp cần có ánh sáng?", options: ["Để cây không bị chết", "Vì ánh sáng là nguồn năng lượng cần thiết cho quang hợp", "Để quan sát bọt khí dễ hơn", "Để làm ấm nước"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao phần lá bị che giấy đen không chuyển màu xanh đen khi thử Iốt?", options: ["Vì không có ánh sáng dẫn đến không có tinh bột", "Vì giấy đen chứa chất độc", "Vì Iốt không ngấm qua giấy được", "Vì phần đó bị chết"], correctAnswer: 0 },
        { question: "[Thông hiểu] Trong thí nghiệm quang hợp thải oxy, tại sao bọt khí thoát ra nhiều hơn khi đưa đèn lại gần?", options: ["Do ánh sáng mạnh làm tăng cường độ quang hợp", "Do nước nóng lên", "Do đèn cung cấp oxy", "Do rong bị kích ứng"], correctAnswer: 0 },
        { question: "[Thông hiểu] Ý nghĩa của việc dùng phích giữ nhiệt đối chứng với hạt luộc chín là?", options: ["Để so sánh và khẳng định nhiệt tỏa ra là do quá trình sống của hạt", "Để tiết kiệm hạt", "Để kiểm tra chất lượng phích", "Để hạt không bị thối"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao nến lại tắt khi cho vào bình chứa hạt nảy mầm?", options: ["Do nồng độ O2 giảm mạnh và nồng độ CO2 tăng cao", "Do độ ẩm quá cao", "Do hạt hút hết lửa", "Do bình quá kín"], correctAnswer: 0 },
        { question: "[Thông hiểu] Điều kiện cần có để tinh bột được tạo thành trong lá cây là?", options: ["Ánh sáng và diệp lục", "Chỉ cần nước", "Chỉ cần CO2", "Chỉ cần nhiệt độ"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu một học sinh quên tẩy diệp lục mà thử Iốt ngay trên lá xanh, hiện tượng quan sát được sẽ là?", options: ["Lá có màu đen rõ rệt", "Màu xanh đen của tinh bột bị màu xanh của diệp lục che lấp, khó quan sát", "Lá bị cháy", "Lá tan trong Iốt"], correctAnswer: 1 },
        { question: "[Vận dụng] Một bạn làm thí nghiệm hô hấp thải CO2 nhưng dùng hạt đậu đã bị luộc chín. Hiện tượng nước vôi trong sẽ?", options: ["Vẫn bị vẩn đục", "Vẫn trong suốt vì hạt chết không hô hấp", "Chuyển màu hồng", "Bốc hơi"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao khi làm thí nghiệm quang hợp với rong đuôi chó, người ta thường cho thêm một ít NaHCO3 vào nước?", options: ["Để diệt khuẩn", "Để cung cấp thêm nguồn CO2 cho quang hợp", "Để nước trong hơn", "Để rong lớn nhanh"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu để thí nghiệm nến cháy trong bóng tối với hạt nảy mầm, nến có tắt nhanh hơn không?", options: ["Có, vì hô hấp diễn ra mạnh hơn trong tối", "Không thay đổi, vì hô hấp không phụ thuộc ánh sáng trực tiếp", "Nến sẽ cháy to hơn", "Không xác định được"], correctAnswer: 1 },
        { question: "[Vận dụng] Trong thí nghiệm tỏa nhiệt, nếu không có phích giữ nhiệt ta có thể dùng gì thay thế?", options: ["Bình thủy tinh thông thường", "Hộp xốp hoặc các vật liệu cách nhiệt tốt", "Chậu nhôm", "Túi nilon"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao phải để cây trong bóng tối 2 ngày trước khi làm thí nghiệm chứng minh sự tạo thành tinh bột?", options: ["Để cây nghỉ ngơi", "Để tiêu hết tinh bột có sẵn trong lá", "Để diệt sâu bệnh", "Để lá cây mềm hơn"], correctAnswer: 1 },
        { question: "[Vận dụng] Khi thu khí oxy trong thí nghiệm quang hợp bằng phương pháp dời chỗ nước, tại sao ống nghiệm phải chứa đầy nước ban đầu?", options: ["Để tránh lẫn không khí từ bên ngoài vào", "Để oxy dễ hòa tan", "Để ống nghiệm không bị vỡ", "Theo quy định"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu thí nghiệm quang hợp với mẫu vật có lá màu đỏ (như cây tía tô), việc thử Iốt có gì khó khăn?", options: ["Iốt không phản ứng", "Sắc tố đỏ che lấp màu xanh đen", "Lá đỏ không quang hợp", "Lá đỏ không có tinh bột"], correctAnswer: 1 },
        { question: "[Vận dụng] Để chứng minh quang hợp cần CO2, ta dùng dung dịch KOH để làm gì?", options: ["Cung cấp CO2", "Hấp thụ hết CO2 trong chuông thủy tinh", "Cung cấp độ ẩm", "Làm sạch lá"], correctAnswer: 1 },
        { question: "[Vận dụng] Thiết kế một thí nghiệm đơn giản nhất để chứng minh cây xanh hô hấp vào ban đêm.", options: ["Cho cây vào túi đen kín cùng một cốc nước vôi trong", "Để cây dưới ánh đèn", "Tưới nước cho cây", "Bón phân cho cây"], correctAnswer: 0 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Dung dịch Iốt chuyển sang màu xanh tím khi gặp tinh bột.", correctAnswer: true },
        { question: "[Nhận biết] Hô hấp chỉ diễn ra ở thực vật vào ban đêm.", correctAnswer: false },
        { question: "[Nhận biết] Cây xanh thải khí oxy trong quá trình quang hợp.", correctAnswer: true },
        { question: "[Nhận biết] Nước vôi trong dùng để nhận biết khí O2.", correctAnswer: false },
        { question: "[Nhận biết] Nhiệt độ trong phích chứa hạt nảy mầm sẽ tăng lên.", correctAnswer: true },
        { question: "[Nhận biết] Quá trình quang hợp diễn ra ở các bộ phận không có diệp lục.", correctAnswer: false },
        { question: "[Nhận biết] Hạt khô có cường độ hô hấp rất mạnh.", correctAnswer: false },
        { question: "[Nhận biết] Ánh sáng là điều kiện bắt buộc của quá trình quang hợp.", correctAnswer: true },
        { question: "[Nhận biết] Khi thổi vào nước vôi trong, nước vôi sẽ bị vẩn đục do CO2 trong hơi thở.", correctAnswer: true },
        { question: "[Nhận biết] Tinh bột là sản phẩm hữu cơ đầu tiên của quang hợp ở thực vật.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Cồn đun sôi dùng để hòa tan sắc tố diệp lục trong lá.", correctAnswer: true },
        { question: "[Thông hiểu] Thí nghiệm với phích giữ nhiệt chứng minh hô hấp tạo ra năng lượng nhiệt.", correctAnswer: true },
        { question: "[Thông hiểu] Bọt khí trong thí nghiệm rong đuôi chó chứng minh sự hút CO2.", correctAnswer: false },
        { question: "[Thông hiểu] Việc che phần lá bằng giấy đen để loại bỏ nhân tố ánh sáng.", correctAnswer: true },
        { question: "[Thông hiểu] Hạt nảy mầm hút O2 từ môi trường xung quanh.", correctAnswer: true },
        { question: "[Thông hiểu] Nước vôi trong bị vẩn đục do tạo thành kết tủa CaCO3.", correctAnswer: true },
        { question: "[Thông hiểu] Cây xanh chỉ quang hợp khi có ánh sáng nhân tạo, không cần ánh sáng mặt trời.", correctAnswer: false },
        { question: "[Thông hiểu] Quá trình hô hấp ở thực vật tiêu tốn năng lượng hữu cơ.", correctAnswer: true },
        { question: "[Thông hiểu] Thí nghiệm dùng Iốt là cách gián tiếp để chứng minh hiện tượng quang hợp.", correctAnswer: true },
        { question: "[Thông hiểu] Rau xanh để trong phòng ngủ kín vào ban đêm có hại cho sức khỏe.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu nồng độ CO2 trong nước quá thấp, bọt khí thoát ra từ rong sẽ giảm đi.", correctAnswer: true },
        { question: "[Vận dụng] Có thể dùng chuột thay thế cho nến để thực hiện thí nghiệm hô hấp.", correctAnswer: true },
        { question: "[Vận dụng] Thí nghiệm chứng minh sự tạo thành tinh bột cũng đúng với thực vật C4.", correctAnswer: true },
        { question: "[Vận dụng] Nhiệt lượng tỏa ra khi hạt nảy mầm có thể dùng để làm ấm môi trường xung quanh.", correctAnswer: true },
        { question: "[Vận dụng] Nếu dùng phích không cách nhiệt, ta vẫn quan sát được sự tăng nhiệt rõ rệt.", correctAnswer: false },
        { question: "[Vận dụng] Diệp lục chỉ tan trong cồn nóng, không tan trong nước lạnh.", correctAnswer: true },
        { question: "[Vận dụng] Phần lá không bị che giấy đen sẽ chứa nhiều tinh bột hơn phần bị che.", correctAnswer: true },
        { question: "[Vận dụng] Trong thực tế, phơi hạt giống trước khi bảo quản là để tăng cường hô hấp.", correctAnswer: false },
        { question: "[Vận dụng] Cây CAM làm thí nghiệm tinh bột vào ban ngày sẽ có kết quả rõ hơn ban đêm.", correctAnswer: true },
        { question: "[Vận dụng] Thí nghiệm rong thải oxy chỉ thực hiện được trong môi trường nước.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tên thuốc thử để nhận biết tinh bột là gì?", correctAnswer: "Iốt" },
        { question: "[Nhận biết] Khí nào làm nước vôi trong bị vẩn đục?", correctAnswer: "CO2" },
        { question: "[Nhận biết] Cồn đun sôi có tác dụng gì đối với lá cây?", correctAnswer: "Tẩy diệp lục" },
        { question: "[Nhận biết] Quá trình quang hợp tạo ra khí gì giúp duy trì sự cháy?", correctAnswer: "Oxy" },
        { question: "[Nhận biết] Mẫu vật thực vật nào thường dùng trong thí nghiệm tỏa nhiệt?", correctAnswer: "Hạt nảy mầm" },
        { question: "[Nhận biết] Điều kiện cần thiết nhất để tiến hành thí nghiệm quang hợp là gì?", correctAnswer: "Ánh sáng" },
        { question: "[Nhận biết] Hiện tượng gì xảy ra với phích nước chứa hạt nảy mầm sau vài giờ?", correctAnswer: "Nhiệt độ tăng" },
        { question: "[Nhận biết] Chất hữu cơ nào được tích lũy trong lá khi quang hợp?", correctAnswer: "Tinh bột" },
        { question: "[Nhận biết] Tại sao nến lại tắt khi cho vào bình kín chứa hạt nảy mầm?", correctAnswer: "Thiếu Oxy" },
        { question: "[Nhận biết] Dụng cụ nào dùng để giữ nhiệt độ trong thí nghiệm hô hấp?", correctAnswer: "Phích giữ nhiệt" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao khi làm thí nghiệm cần có mẫu đối chứng (như hạt luộc chín)?", correctAnswer: "Để khẳng định hiện tượng là do cơ thể sống gây ra" },
        { question: "[Thông hiểu] Nêu vai trò của tinh bột đối với thực vật.", correctAnswer: "Là nguồn dự trữ năng lượng" },
        { question: "[Thông hiểu] Tại sao bọt khí trong thí nghiệm quang hợp lại nổi lên mặt nước?", correctAnswer: "Do Oxy nhẹ hơn nước và không tan" },
        { question: "[Thông hiểu] Công thức hóa học của nước vôi trong là gì?", correctAnswer: "Ca(OH)2" },
        { question: "[Thông hiểu] Tại sao hô hấp ở hạt nảy mầm lại sinh ra nhiệt?", correctAnswer: "Do sự giải phóng năng lượng từ các liên kết hóa học" },
        { question: "[Thông hiểu] Tại sao phần lá bị che đen không đổi màu khi gặp Iốt?", correctAnswer: "Vì không có ánh sáng nên không tổng hợp được tinh bột" },
        { question: "[Thông hiểu] Nêu hiện tượng xảy ra khi thổi khí CO2 vào dung dịch Ba(OH)2.", correctAnswer: "Vẩn đục trắng" },
        { question: "[Thông hiểu] Tại sao cường độ quang hợp phụ thuộc vào khoảng cách đèn?", correctAnswer: "Vì cường độ ánh sáng tỉ lệ nghịch với khoảng cách" },
        { question: "[Thông hiểu] Vai trò của lá cây trong thí nghiệm quang hợp là gì?", correctAnswer: "Nơi thực hiện phản ứng tổng hợp hữu cơ" },
        { question: "[Thông hiểu] Tại sao hô hấp lại tiêu tốn khí Oxy?", correctAnswer: "Oxy là chất nhận điện tử cuối cùng trong chuỗi truyền electron" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu diện tích lá bị che quá lớn, cây có thể bị gì?", correctAnswer: "Thiếu dinh dưỡng và chết" },
        { question: "[Vận dụng] Tại sao mùa đông người ta thường ngâm hạt giống trong nước ấm?", correctAnswer: "Để đánh thức hạt, tăng cường hô hấp nảy mầm" },
        { question: "[Vận dụng] Tính lượng nhiệt tỏa ra khi hô hấp 180g glucose (biết 1 mol tỏa 2870kJ).", correctAnswer: "2870 kJ" },
        { question: "[Vận dụng] Nếu bình thí nghiệm hô hấp không kín, hiện tượng nước vôi trong sẽ thế nào?", correctAnswer: "Vẩn đục chậm hơn hoặc không rõ rệt" },
        { question: "[Vận dụng] Tại sao để nhiều hoa tươi trong phòng ngủ lại không tốt?", correctAnswer: "Vì hoa hô hấp lấy Oxy và thải CO2" },
        { question: "[Vận dụng] Làm thế nào để thu được Oxy tinh khiết hơn từ thực vật?", correctAnswer: "Dùng các bẫy khí và lọc tạp chất" },
        { question: "[Vận dụng] Tại sao phải dùng cồn cách thủy mà không đun trực tiếp trên lửa?", correctAnswer: "Để tránh cháy nổ do cồn dễ bắt lửa" },
        { question: "[Vận dụng] Nêu một ứng dụng của việc hiểu biết thí nghiệm tỏa nhiệt trong bảo quản nông sản.", correctAnswer: "Cần làm mát kho bãi để tránh cháy nổ và hỏng nông sản" },
        { question: "[Vận dụng] Nếu thay Rong đuôi chó bằng cây bèo tấm, kết quả thí nghiệm Oxy có khác không?", correctAnswer: "Không đáng kể, bèo tấm cũng quang hợp mạnh" },
        { question: "[Vận dụng] Tại sao kết quả thử Iốt trên lá đơn tử diệp (như lúa) lại khó quan sát hơn lá song tử diệp?", correctAnswer: "Do cấu trúc mô dậu và phân bố khí khổng khác nhau" }
      ],
      essay: [
        { question: "Mô tả chi tiết các bước tiến hành thí nghiệm chứng minh sự tạo thành tinh bột trong quá trình quang hợp. Giải thích tại sao phải để cây vào bóng tối trước khi làm thí nghiệm và tại sao phải tẩy diệp lục trước khi thử bằng Iốt.", suggestedAnswer: "Các bước: 1. Để cây trong tối 2 ngày. 2. Che 1 phần lá bằng giấy đen, để ra sáng 4-6h. 3. Ngắt lá, tẩy diệp lục trong cồn nóng. 4. Thử bằng Iốt. \nGiải thích: Để trong tối để tiêu hết tinh bột cũ. Tẩy diệp lục để màu xanh của diệp lục không che lấp màu xanh tím của phức hợp Iốt-tinh bột, giúp quan sát hiện tượng rõ ràng hơn." }
      ]
    }
  },
  {
    id: "11-6",
    title: "Bài 6: Dinh dưỡng và tiêu hóa ở động vật",
    description: "Quá trình lấy thức ăn, tiêu hóa, hấp thụ và đồng hóa chất dinh dưỡng ở các nhóm động vật khác nhau.",
    content: "Dinh dưỡng là quá trình cơ thể lấy thức ăn từ môi trường cung cấp nguyên liệu và năng lượng. \n\n1. Các hình thức tiêu hóa: Tiêu hóa nội bào (ở động vật đơn bào), tiêu hóa túi (ở ruột khoang), tiêu hóa ống (ở đa số động vật có xương sống và không xương sống). \n\n2. Cấu tạo ống tiêu hóa: Miệng -> Thực quản -> Dạ dày -> Ruột non -> Ruột già -> Hậu môn. \n\n3. Biến đổi thức ăn: Biến đổi cơ học và biến đổi hóa học nhờ enzyme. \n\n4. Hấp thụ chất dinh dưỡng: Chủ yếu diễn ra ở ruột non nhờ hệ thống lông cực nhỏ và mạch máu dày đặc.",
    keyPoints: [
      "Động vật có 3 hình thức tiêu hóa chính.",
      "Ở động vật có ống tiêu hóa, thức ăn được tiêu hóa ngoại bào.",
      "Thú ăn thực vật có cấu tạo dạ dày và ruột thích nghi với việc tiêu hóa cellulose."
    ],
    mindMap: {
      id: "root-11-6",
      label: "Dinh dưỡng ở Động vật",
      children: [
        { id: "td1", label: "Hình thức", children: [{ id: "td1-1", label: "Nội bào" }, { id: "td1-2", label: "Túi" }, { id: "td1-3", label: "Ống" }] },
        { id: "td2", label: "Ống tiêu hóa", children: [{ id: "td2-1", label: "Cơ học" }, { id: "td2-2", label: "Hóa học" }] },
        { id: "td3", label: "Thú ăn cỏ", children: [{ id: "td3-1", label: "Dạ dày 4 ngăn" }, { id: "td3-2", label: "Manh tràng lớn" }] }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Động vật đơn bào tiêu hóa thức ăn bằng hình thức nào?", options: ["Tiêu hóa trong ống tiêu hóa", "Tiêu hóa nội bào", "Tiêu hóa ngoại bào trong túi", "Tiêu hóa nhờ vi sinh vật"], correctAnswer: 1 },
        { question: "[Nhận biết] Enzyme amylase có trong nước bọt giúp biến đổi tinh bột thành đường gì?", options: ["Glucose", "Maltose", "Saccharose", "Lactose"], correctAnswer: 1 },
        { question: "[Nhận biết] Bộ phận nào của ống tiêu hóa là nơi hấp thụ chất dinh dưỡng chính?", options: ["Dạ dày", "Ruột non", "Ruột già", "Thực quản"], correctAnswer: 1 },
        { question: "[Nhận biết] Nhóm động vật nào sau đây có dạ dày 4 ngăn?", options: ["Ngựa", "Trâu", "Thỏ", "Lợn"], correctAnswer: 1 },
        { question: "[Nhận biết] Ở chim, bộ phận nào có chức năng nghiền nát thức ăn cơ học mạnh nhất?", options: ["Diều", "Dạ dày tuyến", "Dạ dày cơ (mề)", "Thực quản"], correctAnswer: 2 },
        { question: "[Nhận biết] Manh tràng phát triển mạnh nhất ở nhóm động vật nào?", options: ["Thú ăn thịt", "Thú ăn thực vật có dạ dày đơn", "Động vật ăn tạp", "Ruột khoang"], correctAnswer: 1 },
        { question: "[Nhận biết] Dịch vị trong dạ dày chứa thành phần nào giúp tiêu hóa protein?", options: ["Amylase", "Pepsin", "Lipase", "Trypsin"], correctAnswer: 1 },
        { question: "[Nhận biết] Ở động vật có ống tiêu hóa, thức ăn được tiêu hóa chủ yếu theo hình thức nào?", options: ["Nội bào", "Ngoại bào", "Vừa nội bào vừa ngoại bào", "Nhờ không bào tiêu hóa"], correctAnswer: 1 },
        { question: "[Nhận biết] Tuyến tụy tiết ra dịch tụy đổ vào bộ phận nào của ống tiêu hóa?", options: ["Dạ dày", "Tá tràng", "Hồi tràng", "Ruột già"], correctAnswer: 1 },
        { question: "[Nhận biết] Quá trình tiêu hóa ở thủy tức diễn ra ở đâu?", options: ["Chỉ trong không bào tiêu hóa", "Trong túi tiêu hóa và nội bào", "Chỉ trong túi tiêu hóa", "Trong ống tiêu hóa"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao ruột non lại có diện tích bề mặt hấp thụ rất lớn?", options: ["Do ruột rất dài", "Do có các nếp gấp, lông ruột và lông cực nhỏ", "Do chứa nhiều dịch tiêu hóa", "Tất cả các ý trên"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự khác biệt cơ bản giữa tiêu hóa nội bào và ngoại bào là gì?", options: ["Vị trí diễn ra tiêu hóa (trong hay ngoài tế bào)", "Loại enzyme sử dụng", "Tốc độ tiêu hóa", "Sản phẩm tạo thành"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao thú ăn thực vật lại cần có ruột rất dài?", options: ["Để chứa nhiều thức ăn", "Vì thức ăn thực vật khó tiêu hóa và ít chất dinh dưỡng", "Để ngăn cản vi sinh vật", "Do kích thước cơ thể lớn"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vai trò của HCl trong dịch vị là gì?", options: ["Trực tiếp phân giải protein", "Hoạt hóa pepsinogen thành pepsin và tiêu diệt vi khuẩn", "Hấp thụ nước", "Nhũ tương hóa chất béo"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao ở người, tinh bột không được tiêu hóa ở dạ dày?", options: ["Do dạ dày không có sóng nhu động", "Do pH dạ dày quá thấp làm bất hoạt amylase", "Do dạ dày không có enzyme", "Do tinh bột quá cứng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Ở động vật nhai lại, sự tiêu hóa cellulose diễn ra chủ yếu ở đâu?", options: ["Dạ dày cơ", "Dạ cỏ nhờ vi sinh vật cộng sinh", "Dạ múi khế", "Manh tràng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao dịch mật có vai trò quan trọng trong tiêu hóa lipid dù không chứa enzyme?", options: ["Nó làm tăng pH", "Nó giúp nhũ tương hóa lipid, tạo điều kiện cho lipase hoạt động", "Nó bảo vệ niêm mạc ruột", "Nó chứa axit mạnh"], correctAnswer: 1 },
        { question: "[Thông hiểu] Trật tự đúng của các ngăn trong dạ dày 4 ngăn là?", options: ["Dạ cỏ -> Dạ tổ ong -> Dạ lá sách -> Dạ múi khế", "Dạ cỏ -> Dạ lá sách -> Dạ tổ ong -> Dạ múi khế", "Dạ múi khế -> Dạ cỏ -> Dạ lá sách -> Dạ tổ ong", "Dạ tổ ong -> Dạ cỏ -> Dạ lá sách -> Dạ múi khế"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao ở thú ăn thịt, manh tràng lại không phát triển?", options: ["Vì chúng không ăn cellulose", "Vì chúng có dạ dày rất lớn", "Vì thức ăn của chúng dễ hấp thụ hơn", "Cả A và C"], correctAnswer: 3 },
        { question: "[Thông hiểu] Chức năng chính của ruột già là?", options: ["Hấp thụ lại nước và cô đặc chất thải", "Tiêu hóa protein", "Hấp thụ vitamin B12", "Tiết dịch tiêu hóa mạnh"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu một người bị sỏi mật làm tắc ống dẫn mật, họ sẽ gặp khó khăn gì?", options: ["Khó tiêu hóa tinh bột", "Khó tiêu hóa chất béo", "Khó tiêu hóa protein", "Đau dạ dày"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao động vật ăn cỏ thường phải ăn một lượng thức ăn rất lớn mỗi ngày?", options: ["Do chúng thích ăn", "Do thức ăn thực vật nghèo dinh dưỡng và khó tiêu", "Do chúng có dạ dày lớn", "Do chúng lười vận động"], correctAnswer: 1 },
        { question: "[Vận dụng] Điều gì xảy ra nếu dạ dày không tiết ra chất nhầy (mucin)?", options: ["Acid và enzyme sẽ hủy hoại niêm mạc dạ dày (gây loét)", "Thức ăn không được trộn đều", "Không hấp thụ được nước", "Protein không được tiêu hóa"], correctAnswer: 0 },
        { question: "[Vận dụng] Ở thỏ, tại sao chúng lại có hiện tượng ăn lại phân mềm của chính mình?", options: ["Do thói quen xấu", "Để tận dụng tối đa chất dinh dưỡng và vi sinh vật từ manh tràng", "Do thiếu thức ăn", "Để làm sạch tổ"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao trẻ em bị tiêu chảy kéo dài thường dẫn đến suy dinh dưỡng?", options: ["Do mất nước", "Do thức ăn bị đẩy ra ngoài nhanh, ruột không kịp hấp thụ chất dinh dưỡng", "Do trẻ không muốn ăn", "Do uống nhiều thuốc"], correctAnswer: 1 },
        { question: "[Vận dụng] Giải thích tại sao thú ăn thịt có thời gian tiêu hóa ngắn hơn thú ăn thực vật?", options: ["Vì thịt mềm hơn", "Vì thức ăn giàu dinh dưỡng và ít chất xơ (cellulose) hơn", "Vì chúng chạy nhanh hơn", "Vì hệ enzyme của chúng mạnh hơn"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao việc nhai kỹ thức ăn lại giúp tiêu hóa tốt hơn?", options: ["Làm thức ăn nhỏ hơn, tăng diện tích tiếp xúc với enzyme", "Làm giảm cân", "Làm nước bọt tiết ra ít đi", "Tiết kiệm thời gian cho dạ dày"], correctAnswer: 0 },
        { question: "[Vận dụng] Phân tích tác hại của việc lạm dụng kháng sinh đối với hệ tiêu hóa?", options: ["Gây đau bụng", "Tiêu diệt vi khuẩn có lợi trong ruột, gây loạn khuẩn", "Làm hỏng dạ dày", "Gây táo bón"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao các vận động viên thường ăn thức ăn giàu tinh bột trước khi thi đấu?", options: ["Để no lâu", "Cung cấp nguồn năng lượng (glucose) nhanh chóng cho cơ bắp", "Để tăng cơ", "Để giảm stress"], correctAnswer: 1 },
        { question: "[Vận dụng] Một bệnh nhân bị cắt bỏ một phần lớn ruột non sẽ gặp vấn đề gì nghiêm trọng nhất?", options: ["Tăng huyết áp", "Suy dinh dưỡng do khả năng hấp thụ giảm mạnh", "Táo bón", "Khó thở"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tiêu hóa nội bào diễn ra bên ngoài tế bào.", correctAnswer: false },
        { question: "[Nhận biết] Enzyme pepsin hoạt động trong môi trường có pH thấp.", correctAnswer: true },
        { question: "[Nhận biết] Gan tiết ra dịch mật.", correctAnswer: true },
        { question: "[Nhận biết] Ruột non là nơi duy nhất tiêu hóa thức ăn.", correctAnswer: false },
        { question: "[Nhận biết] Thủy tức có ống tiêu hóa hoàn chỉnh.", correctAnswer: false },
        { question: "[Nhận biết] Amylase phân giải protein thành peptide.", correctAnswer: false },
        { question: "[Nhận biết] Động vật nhai lại có dạ dày bốn ngăn.", correctAnswer: true },
        { question: "[Nhận biết] Chất dinh dưỡng được hấp thụ chủ yếu nhờ các lông ruột.", correctAnswer: true },
        { question: "[Nhận biết] Thú ăn cỏ có manh tràng rất phát triển.", correctAnswer: true },
        { question: "[Nhận biết] Tiêu hóa cơ học không quan trọng bằng tiêu hóa hóa học.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Dịch vị không chứa enzyme tiêu hóa tinh bột.", correctAnswer: true },
        { question: "[Thông hiểu] Vi sinh vật cộng sinh ở dạ cỏ giúp trâu bò tiêu hóa cellulose.", correctAnswer: true },
        { question: "[Thông hiểu] Lipid được nhũ tương hóa bởi dịch tụy.", correctAnswer: false },
        { question: "[Thông hiểu] Thú ăn thịt có ruột dài để tiêu hóa protein.", correctAnswer: false },
        { question: "[Thông hiểu] Sợi xơ thực vật cung cấp năng lượng chính cho con người.", correctAnswer: false },
        { question: "[Thông hiểu] Hồi tràng là một phần của ruột non.", correctAnswer: true },
        { question: "[Thông hiểu] Quá trình hấp thụ diễn ra theo cả cơ chế chủ động và thụ động.", correctAnswer: true },
        { question: "[Thông hiểu] Nước bọt chỉ có tác dụng bôi trơn thức ăn.", correctAnswer: false },
        { question: "[Thông hiểu] Pepsinogen là dạng chưa hoạt động của enzyme pepsin.", correctAnswer: true },
        { question: "[Thông hiểu] Hệ vi khuẩn đường ruột tham gia tổng hợp một số vitamin.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Uống nhiều rượu bia có thể gây tổn thương gan và giảm khả năng tiêu hóa lipid.", correctAnswer: true },
        { question: "[Vận dụng] Chế độ ăn ít chất xơ giúp phòng ngừa bệnh táo bón.", correctAnswer: false },
        { question: "[Vận dụng] Việc ăn quá nhanh làm tăng gánh nặng cho dạ dày.", correctAnswer: true },
        { question: "[Vận dụng] Người nhóm máu O tiêu hóa thịt tốt hơn các nhóm máu khác.", correctAnswer: false },
        { question: "[Vận dụng] Ở chim, diều là nơi dự trữ và làm mềm thức ăn hạt.", correctAnswer: true },
        { question: "[Vận dụng] Enzyme trypsin được tiết ra từ tuyến nước bọt.", correctAnswer: false },
        { question: "[Vận dụng] Dạ múi khế là ngăn dạ dày thực sự ở động vật nhai lại.", correctAnswer: true },
        { question: "[Vận dụng] Thú ăn thịt không cần tiêu hóa cơ học ở miệng.", correctAnswer: false },
        { question: "[Vận dụng] Sự hấp thụ Vitamin B12 cần có yếu tố nội tại từ dạ dày.", correctAnswer: true },
        { question: "[Vận dụng] Tiêu hóa ở trùng giày là tiêu hóa ngoại bào.", correctAnswer: false }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Cơ quan nào tiết ra dịch mật?", correctAnswer: "Gan" },
        { question: "[Nhận biết] Tên enzyme phân giải tinh bột trong nước bọt?", correctAnswer: "Amylase" },
        { question: "[Nhận biết] Ở chim, bộ phận nào thay thế chức năng răng?", correctAnswer: "Mề (Dạ dày cơ)" },
        { question: "[Nhận biết] Hình thức tiêu hóa ở Amip?", correctAnswer: "Nội bào" },
        { question: "[Nhận biết] Dạ dày của trâu bò có mấy ngăn?", correctAnswer: "4" },
        { question: "[Nhận biết] Chất nào trong dạ dày tiêu diệt vi khuẩn?", correctAnswer: "HCl" },
        { question: "[Nhận biết] Nơi diễn ra sự hấp thụ chính trong cơ thể người?", correctAnswer: "Ruột non" },
        { question: "[Nhận biết] Enyme nào tiêu hóa protein ở dạ dày?", correctAnswer: "Pepsin" },
        { question: "[Nhận biết] Ngân nào của dạ dày 4 ngăn chứa nhiều vi sinh vật cộng sinh nhất?", correctAnswer: "Dạ cỏ" },
        { question: "[Nhận biết] Bộ phận cuối cùng của ống tiêu hóa?", correctAnswer: "Hậu môn" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao dịch mật lại quan trọng cho tiêu hóa lipid?", correctAnswer: "Nhũ tương hóa lipid" },
        { question: "[Thông hiểu] Sự khác nhau về manh tràng thú ăn thịt và ăn cỏ?", correctAnswer: "Thú ăn cỏ phát triển hơn" },
        { question: "[Thông hiểu] Tại sao dạ dày không tiêu hóa chính nó?", correctAnswer: "Nhờ lớp chất nhầy bảo vệ" },
        { question: "[Thông hiểu] Tác dụng của nhu động ruột là gì?", correctAnswer: "Đẩy thức ăn đi tới và nhào trộn" },
        { question: "[Thông hiểu] Vi khuẩn dạ cỏ giúp động vật nhai lại tiêu hóa gì?", correctAnswer: "Cellulose" },
        { question: "[Thông hiểu] Thức ăn biến đổi thành gì ở ruột non?", correctAnswer: "Chất dinh dưỡng đơn giản" },
        { question: "[Thông hiểu] Vai trò của ruột già đối với nước?", correctAnswer: "Hấp thụ lại nước" },
        { question: "[Thông hiểu] Tại sao dạ dày tuyến của chim lại phát triển?", correctAnswer: "Tiết enzyme tiêu hóa hóa học" },
        { question: "[Thông hiểu] Nêu tên một loại bệnh phổ biến ở dạ dày người.", correctAnswer: "Viêm loét dạ dày" },
        { question: "[Thông hiểu] Tên cơ chế vận chuyển chất dinh dưỡng vào máu?", correctAnswer: "Khuếch tán và vận chuyển tích cực" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Tại sao ăn nhiều rau xanh lại giúp ngăn ngừa táo bón?", correctAnswer: "Cung cấp chất xơ kích thích nhu động" },
        { question: "[Vận dụng] Tại sao chó mèo thường hay ăn cỏ khi gặp vấn đề tiêu hóa?", correctAnswer: "Để gây nôn hoặc kích thích đào thải" },
        { question: "[Vận dụng] Nếu thiếu Vitamin D, khả năng hấp thụ chất nào sẽ giảm?", correctAnswer: "Canxi" },
        { question: "[Vận dụng] Tại sao không nên hoạt động mạnh ngay sau khi ăn?", correctAnswer: "Máu dồn về cơ bắp làm giảm máu đến hệ tiêu hóa" },
        { question: "[Vận dụng] Phân loại thú theo dạ dày đơn và dạ dày 4 ngăn (Cho 1 ví dụ mỗi loại).", correctAnswer: "Đơn: Lợn; 4 ngăn: Bò" },
        { question: "[Vận dụng] Tại sao vi khuẩn HP lại nguy hiểm?", correctAnswer: "Gây viêm loét và ung thư dạ dày" },
        { question: "[Vận dụng] Năng lượng từ thức ăn được chuyển hóa thành dạng nào trong tế bào?", correctAnswer: "ATP" },
        { question: "[Vận dụng] Động vật ăn thịt thích nghi với việc săn mồi bằng đặc điểm tiêu hóa nào?", correctAnswer: "Răng nanh sắc nhọn, ruột ngắn" },
        { question: "[Vận dụng] Tại sao người bị cắt mật lại phải kiêng mỡ?", correctAnswer: "Vì không đủ dịch mật để tiêu biến mỡ" },
        { question: "[Vận dụng] Ruột non của người dài khoảng bao nhiêu mét?", correctAnswer: "5-7 mét" }
      ],
      essay: [
        { question: "So sánh cấu tạo và chức năng của hệ tiêu hóa ở thú ăn thịt và thú ăn thực vật. Tại sao có sự khác biệt đó?", suggestedAnswer: "Thú ăn thịt: Răng sắc nhọn, dạ dày đơn to, ruột ngắn. Thú ăn thực vật: Răng bằng, dạ dày có thể 4 ngăn, manh tràng phát triển, ruột rất dài. \nNguyên nhân: Do đặc điểm nguồn thức ăn (thịt giàu dinh dưỡng, dễ tiêu; thực vật nghèo dinh dưỡng, chứa nhiều cellulose khó tiêu), cơ thể phải biến đổi cấu tạo để thích nghi tối đa." }
      ]
    }
  },
  {
    id: "11-7",
    title: "Bài 7: Hô hấp ở động vật",
    description: "Quá trình trao đổi khí giữa cơ thể và môi trường ở các nhóm động vật khác nhau.",
    content: "Hô hấp ở động vật là quá trình lấy O2 từ môi trường và thải CO2 ra ngoài. \n\n1. Các bề mặt trao đổi khí: Qua bề mặt cơ thể (Giun đất), hệ thống ống khí (Côn trùng), mang (Cá, tôm), phổi (Bò sát, Chim, Thú). \n\n2. Đặc điểm bề mặt trao đổi khí: Diện tích lớn, mỏng, ẩm ướt, có mạng lưới mao mạch dày đặc (ở mang, phổi). \n\n3. Hô hấp ở cá: Nhờ dòng nước chảy một chiều qua mang và dòng máu chảy ngược chiều (hiệu quả trao đổi khí rất cao). \n\n4. Hô hấp ở chim: Phổi không có phế nang nhưng có hệ thống ống khí và túi khí, thực hiện hô hấp kép, không có khí cặn.",
    keyPoints: [
      "Bề mặt trao đổi khí quyết định hiệu quả hô hấp.",
      "Mang cá là cơ quan hô hấp hiệu quả nhất dưới nước.",
      "Chim có hệ thống hô hấp hiệu quả nhất trên cạn nhờ túi khí."
    ],
    mindMap: {
      id: "root-11-7",
      label: "Hô hấp ở Động vật",
      children: [
        { id: "hh1", label: "Hình thức", children: [{ id: "hh1-1", label: "Qua da" }, { id: "hh1-2", label: "Ống khí" }, { id: "hh1-3", label: "Mang" }, { id: "hh1-4", label: "Phổi" }] },
        { id: "hh2", label: "Đặc điểm mang cá", children: [{ id: "hh2-1", label: "Chảy ngược chiều" }, { id: "hh2-2", label: "Trao đổi 80% O2" }] },
        { id: "hh3", label: "Chim", children: [{ id: "hh3-1", label: "Túi khí" }, { id: "hh3-2", label: "Hô hấp kép" }] }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Động vật nào trao đổi khí chủ yếu qua bề mặt cơ thể?", options: ["Châu chấu", "Giun đất", "Cá chép", "Thỏ"], correctAnswer: 1 },
        { question: "[Nhận biết] Hệ thống ống khí là cơ quan hô hấp của nhóm nào?", options: ["Chim", "Thú", "Côn trùng", "Cá lưỡng cư"], correctAnswer: 2 },
        { question: "[Nhận biết] Ở cá, quá trình trao đổi khí diễn ra tại đâu?", options: ["Phổi", "Các cung mang", "Da", "Ống khí"], correctAnswer: 1 },
        { question: "[Nhận biết] Nhóm động vật nào có phổi và túi khí tham gia hô hấp?", options: ["Lưỡng cư", "Bò sát", "Chim", "Thú"], correctAnswer: 2 },
        { question: "[Nhận biết] Đặc điểm nào của bề mặt trao đổi khí giúp khí khuếch tán dễ dàng?", options: ["Dày và khô", "Mỏng và ẩm ướt", "Cứng và có lông", "Nhẵn và lạnh"], correctAnswer: 1 },
        { question: "[Nhận biết] Phế nang là đơn vị cấu tạo của cơ quan hô hấp nào?", options: ["Mang", "Ống khí", "Phổi người", "Túi khí"], correctAnswer: 2 },
        { question: "[Nhận biết] Sự thông khí ở phổi thú diễn ra nhờ sự co giãn của?", options: ["Cơ tim", "Cơ liên sườn và cơ hoành", "Cơ chi", "Cơ thành mạch"], correctAnswer: 1 },
        { question: "[Nhận biết] Động vật nào sau đây có hiệu quả trao đổi O2 cao nhất dưới nước?", options: ["Cua", "Cá xương", "Mực", "Rùa biển"], correctAnswer: 1 },
        { question: "[Nhận biết] Khí quản và phế quản thuộc hệ cơ quan nào?", options: ["Tuần hoàn", "Hô hấp", "Tiêu hóa", "Bài tiết"], correctAnswer: 1 },
        { question: "[Nhận biết] Động vật nào sau đây vừa hô hấp bằng phổi, vừa hô hấp bằng da?", options: ["Ếch đồng", "Thằn lằn", "Chim đại bàng", "Cá sấu"], correctAnswer: 0 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao cá lên cạn lại bị chết nhanh chóng (trừ một số loài đặc biệt)?", options: ["Do thiếu nước uống", "Do các lá mang dính bết lại, diện tích trao đổi khí giảm", "Do ánh nắng quá nóng", "Do cá không biết đi"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao hô hấp ở chim lại có hiệu suất cao nhất trong các động vật trên cạn?", options: ["Do chim có phổi lớn", "Do có hệ thống túi khí giúp không khí qua phổi 2 lần (chiều đi và về)", "Do chim bay cao nên nhiều Oxy", "Do chim có nhịp tim nhanh"], correctAnswer: 1 },
        { question: "[Thông hiểu] Nguyên tắc trao đổi khí giữa cơ thể và môi trường là?", options: ["Vận chuyển tích cực", "Khuếch tán theo gradient nồng độ", "Thẩm thấu", "Ẩm bào"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao côn trùng không cần hệ tuần hoàn vận chuyển khí O2?", options: ["Vì chúng quá nhỏ", "Vì hệ thống ống khí phân nhánh đến tận từng tế bào", "Vì máu chúng chứa nhiều Hemoglobin", "Vì chúng không cần nhiều Oxy"], correctAnswer: 1 },
        { question: "[Thông hiểu] Đặc điểm 'dòng máu chảy ngược chiều dòng nước' ở mang cá có ý nghĩa gì?", options: ["Làm cá bơi nhanh hơn", "Tối đa hóa sự chênh lệch nồng độ O2 để tăng hiệu suất hấp thụ", "Giúp cá giữ ấm", "Ngăn chặn vi khuẩn"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự phát tầng của các phế nang ở phổi thú có ý nghĩa gì?", options: ["Làm phổi nhẹ hơn", "Làm tăng diện tích bề mặt trao đổi khí lên hàng trăm lần", "Để chứa nhiều khí cặn", "Để bảo vệ phổi"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao da giun đất phải luôn ẩm ướt?", options: ["Để dễ di chuyển", "Để khí Oxy có thể hòa tan và khuếch tán vào bên trong", "Để làm mát", "Để không bị kẻ thù phát hiện"], correctAnswer: 1 },
        { question: "[Thông hiểu] Ở động vật lưỡng cư, khi ở dưới nước chúng hô hấp chủ yếu bằng gì?", options: ["Phổi", "Da", "Mang", "Cả phổi và da"], correctAnswer: 1 },
        { question: "[Thông hiểu] Khí cặn trong phổi thú có vai trò gì?", options: ["Gây hại cho cơ thể", "Giữ cho các phế nang không bị xẹp hoàn toàn", "Cung cấp thêm Oxy", "Làm tăng nhịp thở"], correctAnswer: 1 },
        { question: "[Thông hiểu] Cơ chế thông khí ở côn trùng chủ yếu nhờ?", options: ["Sự co giãn của các cơ bụng", "Sự co bóp của tim", "Sự chuyển động của cánh", "Sự khuếch tán tự nhiên"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Tại sao khi nuôi cá trong bể kính người ta thường dùng máy sục khí O2?", options: ["Để làm đẹp", "Để tăng nồng độ O2 hòa tan trong nước cho cá hô hấp", "Để làm nước sạch", "Để tạo dòng chảy"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu nồng độ khí CO trong không khí cao, tại sao lại gây nguy hiểm cho người?", options: ["Gây buồn ngủ", "CO liên kết chặt với Hemoglobin ngăn cản vận chuyển O2", "Làm hỏng phổi", "Làm tăng nhịp tim"], correctAnswer: 1 },
        { question: "[Vận dụng] Phân tích lý do tại sao các loài chim di cư có thể bay liên tục quãng đường dài mà không bị kiệt sức vì thiếu O2?", options: ["Do chúng dự trữ mỡ", "Do hệ thống hô hấp kép siêu hiệu quả cung cấp đủ năng lượng", "Do chúng ngủ khi bay", "Do chúng bơi giỏi"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao những người sống ở vùng núi cao thường có số lượng hồng cầu nhiều hơn người ở đồng bằng?", options: ["Do không khí trên cao loãng, ít O2, cơ thể tăng hồng cầu để bù đắp", "Do họ vận động nhiều", "Do di truyền", "Do chế độ ăn uống"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu một con cá xương bị hỏng nắp mang, hiệu quả hô hấp sẽ thay đổi thế nào?", options: ["Không thay đổi", "Giảm mạnh vì không tạo được dòng nước một chiều qua mang", "Tăng lên", "Cá sẽ hô hấp bằng da"], correctAnswer: 1 },
        { question: "[Vận dụng] Giải thích hiện tượng tại sao khi lao động nặng, nhịp hô hấp của con người lại tăng lên?", options: ["Do thiếu CO2", "Do cơ bắp cần nhiều năng lượng, sinh ra nhiều CO2 kích thích trung tâm hô hấp", "Do cơ thể nóng lên", "Do mệt mỏi"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao khi trời mưa to, giun đất lại thường bò lên mặt đất?", options: ["Để lấy thức ăn", "Do hang bị ngập nước, thiếu Oxy nên chúng bò lên để hô hấp qua da", "Để tắm mát", "Để tìm bạn tình"], correctAnswer: 1 },
        { question: "[Vận dụng] Khói thuốc lá ảnh hưởng như thế nào đến bề mặt trao đổi khí ở phổi?", options: ["Làm sạch phổi", "Phá hủy vách phế nang, làm giảm diện tích trao đổi khí", "Làm tăng khả năng hít thở", "Làm phổi hồng hào hơn"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao lặn dưới nước quá lâu mà không có bình dưỡng khí lại dẫn đến tử vong?", options: ["Do lạnh", "Do nồng độ O2 trong máu giảm thấp không đủ cung cấp cho não", "Do áp suất nước", "Do sợ hãi"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu một người bị tràn dịch màng phổi, họ sẽ gặp khó khăn gì?", options: ["Đau dạ dày", "Khó khăn trong việc giãn nở phổi, gây khó thở", "Mất tiếng", "Tăng cân"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Côn trùng hô hấp bằng phổi.", correctAnswer: false },
        { question: "[Nhận biết] Bề mặt trao đổi khí cần phải khô ráo.", correctAnswer: false },
        { question: "[Nhận biết] Cá xương có dòng nước chảy một chiều qua mang.", correctAnswer: true },
        { question: "[Nhận biết] Chim thực hiện sự trao đổi khí ở các túi khí.", correctAnswer: false },
        { question: "[Nhận biết] O2 khuếch tán từ nơi có nồng độ cao sang nơi có nồng độ thấp.", correctAnswer: true },
        { question: "[Nhận biết] Hệ thống ống khí dẫn khí trực tiếp đến từng tế bào cơ thể.", correctAnswer: true },
        { question: "[Nhận biết] Thú là nhóm có phổi phát triển nhất.", correctAnswer: true },
        { question: "[Nhận biết] Giun đất hô hấp hoàn toàn bằng phổi.", correctAnswer: false },
        { question: "[Nhận biết] Nắp mang giúp cá tạo ra dòng nước chảy liên tục.", correctAnswer: true },
        { question: "[Nhận biết] Hô hấp ngoài là quá trình trao đổi khí ở tế bào.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Hiệu quả trao đổi khí ở mang cá đạt khoảng 80% lượng O2 trong nước.", correctAnswer: true },
        { question: "[Thông hiểu] Khí CO2 được thải ra ngoài nhờ sự chênh lệch phân áp.", correctAnswer: true },
        { question: "[Thông hiểu] Ống khí của côn trùng không có mạch máu đi kèm.", correctAnswer: true },
        { question: "[Thông hiểu] Phổi chim không có khí cặn.", correctAnswer: true },
        { question: "[Thông hiểu] Lưỡng cư trưởng thành chỉ hô hấp bằng phổi.", correctAnswer: false },
        { question: "[Thông hiểu] Sự thông khí ở phổi người là nhờ các cơ hô hấp.", correctAnswer: true },
        { question: "[Thông hiểu] Trao đổi khí ở tế bào gọi là hô hấp trong.", correctAnswer: true },
        { question: "[Thông hiểu] Các túi khí ở chim cũng trực tiếp trao đổi khí với máu.", correctAnswer: false },
        { question: "[Thông hiểu] Da ếch có nhiều tuyến tiết chất nhầy để giữ ẩm.", correctAnswer: true },
        { question: "[Thông hiểu] Hồng cầu vận chuyển phần lớn khí O2 dưới dạng Oxyhemoglobin.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Đeo khẩu trang giúp ngăn chặn bụi bẩn xâm nhập vào đường hô hấp.", correctAnswer: true },
        { question: "[Vận dụng] Cá voi là loài thú nên hô hấp bằng mang.", correctAnswer: false },
        { question: "[Vận dụng] Khi nồng độ CO2 trong máu tăng, nhịp thở sẽ giảm.", correctAnswer: false },
        { question: "[Vận dụng] Ô nhiễm không khí là nguyên nhân chính gây các bệnh về phổi.", correctAnswer: true },
        { question: "[Vận dụng] Chim bay càng nhanh thì hô hấp càng hiệu quả nhờ túi khí.", correctAnswer: true },
        { question: "[Vận dụng] Nếu phế nang bị sơ hóa, khả năng khuếch tán khí sẽ giảm.", correctAnswer: true },
        { question: "[Vận dụng] Cây xanh trong nhà vào ban ngày giúp cung cấp thêm O2 cho con người.", correctAnswer: true },
        { question: "[Vận dụng] Luyện tập thể thao giúp tăng dung tích sống của phổi.", correctAnswer: true },
        { question: "[Vận dụng] Giác túc (như tôm) hô hấp bằng mang nằm ở phần đầu ngực.", correctAnswer: true },
        { question: "[Vận dụng] Cá mập phải bơi liên tục để đẩy nước qua mang.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Cơ quan hô hấp của châu chấu là gì?", correctAnswer: "Ống khí" },
        { question: "[Nhận biết] Động vật nào hô hấp bằng da và phổi?", correctAnswer: "Ếch (Lưỡng cư)" },
        { question: "[Nhận biết] Tên đơn vị nhỏ nhất trong phổi thú nơi diễn ra trao đổi khí?", correctAnswer: "Phế nang" },
        { question: "[Nhận biết] Khí nào được lấy vào trong quá trình hô hấp?", correctAnswer: "Oxy (O2)" },
        { question: "[Nhận biết] Bộ phận nào giúp cá đẩy nước qua mang?", correctAnswer: "Nắp mang" },
        { question: "[Nhận biết] Chim hô hấp bằng cơ quan nào?", correctAnswer: "Phổi và túi khí" },
        { question: "[Nhận biết] Đặc điểm quan trọng nhất của bề mặt trao đổi khí là gì?", correctAnswer: "Mỏng và ẩm" },
        { question: "[Nhận biết] Khí nào là sản phẩm thải của hô hấp?", correctAnswer: "CO2" },
        { question: "[Nhận biết] Hiện tượng hô hấp ở chim được gọi là hô hấp gì?", correctAnswer: "Hô hấp kép" },
        { question: "[Nhận biết] Động vật đơn bào trao đổi khí qua đâu?", correctAnswer: "Màng tế bào" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao mang cá lại có màu đỏ tươi?", correctAnswer: "Chứa nhiều mao mạch máu" },
        { question: "[Thông hiểu] Tại sao không khí vào phổi thú luôn được làm ấm và ẩm?", correctAnswer: "Nhờ niêm mạc đường dẫn khí" },
        { question: "[Thông hiểu] Nêu vai trò của Hemoglobin.", correctAnswer: "Vận chuyển O2 và CO2" },
        { question: "[Thông hiểu] Tại sao phổi chim không bị xẹp khi bay?", correctAnswer: "Nhờ các túi khí nâng đỡ" },
        { question: "[Thông hiểu] Cơ chế khuếch tán khí phụ thuộc vào yếu tố nào?", correctAnswer: "Sự chênh lệch phân áp" },
        { question: "[Thông hiểu] Tại sao hệ thống ống khí côn trùng lại hiệu quả?", correctAnswer: "Dẫn khí trực tiếp đến tế bào" },
        { question: "[Thông hiểu] Phân biệt hô hấp ngoài và hô hấp trong.", correctAnswer: "Ngoài: ở phổi/mang; Trong: ở tế bào" },
        { question: "[Thông hiểu] Tác dụng của chất nhầy trên da ếch?", correctAnswer: "Giúp hòa tan khí để khuếch tán" },
        { question: "[Thông hiểu] Tại sao cá xương có thể lấy được 80% O2 trong nước?", correctAnswer: "Dòng máu và nước ngược chiều" },
        { question: "[Thông hiểu] Dung tích sống là gì?", correctAnswer: "Lượng khí tối đa hít vào/thở ra" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Tại sao khi tập thể dục, ta thường thở bằng miệng?", correctAnswer: "Lấy khí nhanh hơn nhưng không tốt bằng mũi" },
        { question: "[Vận dụng] Làm thế nào để sơ cứu người bị ngạt nước?", correctAnswer: "Hà hơi thổi nạt, ép tim ngoài lồng ngực" },
        { question: "[Vận dụng] Tại sao ngủ trong phòng kín đốt than tổ ong lại dẫn đến tử vong?", correctAnswer: "Ngộ độc khí CO" },
        { question: "[Vận dụng] Phân tích lợi ích của việc trồng cây xanh đô thị đối với hô hấp?", correctAnswer: "Giảm CO2, tăng O2, lọc bụi" },
        { question: "[Vận dụng] Một người bị hen suyễn gặp khó khăn gì khi hô hấp?", correctAnswer: "Co thắt phế quản làm hẹp đường dẫn khí" },
        { question: "[Vận dụng] Tại sao các vận động viên bơi lội thường có lồng ngực to?", correctAnswer: "Tăng dung tích phổi" },
        { question: "[Vận dụng] Tại sao không nên hít thở sâu trong môi trường quá ô nhiễm?", correctAnswer: "Đưa nhiều chất độc vào tận phế nang" },
        { question: "[Vận dụng] Tại sao lợn, bò lại hay thở dốc khi trời quá nóng?", correctAnswer: "Để thải nhiệt qua đường hô hấp" },
        { question: "[Vận dụng] Nêu 2 bệnh phổ biến của hệ hô hấp ở người.", correctAnswer: "Viêm phổi, lao phổi" },
        { question: "[Vận dụng] Tại sao việc nín thở lâu lại gây cảm giác đau tức ngực?", correctAnswer: "Do tích tụ CO2 quá mức kích thích thần kinh" }
      ],
      essay: [
        { question: "Tại sao nói hệ hô hấp của Chim là hoàn thiện nhất trên cạn và hệ hô hấp của Cá xương là hoàn thiện nhất dưới nước? Phân tích dựa trên đặc thù cấu tạo và cơ chế hoạt động.", suggestedAnswer: "Chim: Hệ thống túi khí (trước và sau) phối hợp với phổi giúp không khí sạch luôn chảy một chiều qua phổi cả khi hít vào và thở ra -> Hô hấp kép, không khí cặn. \nCá xương: Cấu tạo mang gồm nhiều lá mang mỏng, dòng nước chảy một chiều từ miệng qua mang nhờ nắp mang, dòng máu trong mao mạch mang chảy ngược chiều dòng nước -> Tận dụng tối đa sự chênh lệch phân áp O2 để hấp thụ tới 80% lượng O2 hòa tan." }
      ]
    }
  },
  {
    id: "11-8",
    title: "Bài 8: Hệ tuần hoàn ở động vật",
    description: "Cấu tạo và hoạt động của hệ tuần hoàn ở các nhóm động vật; vận chuyển các chất trong cơ thể.",
    content: "Hệ tuần hoàn có chức năng vận chuyển các chất (dinh dưỡng, khí, chất thải, hormone) đến tế bào và đi. \n\n1. Các loại hệ tuần hoàn: Hệ tuần hoàn hở (ở côn trùng, thân mềm), hệ tuần hoàn kín (ở giun đốt, mực ống, động vật có xương sống). Hệ tuần hoàn kín chia thành tuần hoàn đơn (cá) và tuần hoàn kép (lưỡng cư, bò sát, chim, thú). \n\n2. Cấu tạo hệ tuần hoàn: Dịch tuần hoàn (máu hoặc hỗn hợp máu-dịch mô), tim (cơ quan đẩy máu), hệ thống mạch máu (động mạch, mao mạch, tĩnh mạch). \n\n3. Hoạt động của tim: Tính tự động của tim (nhờ hệ dẫn truyền tim), chu kỳ tim (tâm nhĩ co, tâm thất co, giãn chung). \n\n4. Hoạt động của hệ mạch: Huyết áp (áp lực máu lên thành mạch), vận tốc máu (tốc độ máu chảy trong mạch).",
    keyPoints: [
      "Hệ tuần hoàn kín vận chuyển máu dưới áp lực cao, tốc độ nhanh hơn hệ tuần hoàn hở.",
      "Tim có tính tự động nhờ nút xoang nhĩ.",
      "Huyết áp giảm dần từ động mạch đến mao mạch và thấp nhất ở tĩnh mạch."
    ],
    mindMap: {
      id: "root-11-8",
      label: "Hệ Tuần hoàn",
      children: [
        { id: "th1", label: "Phân loại", children: [{ id: "th1-1", label: "Hở" }, { id: "th1-2", label: "Kín (Đơn/Kép)" }] },
        { id: "th2", label: "Cấu tạo", children: [{ id: "th2-1", label: "Tim" }, { id: "th2-2", label: "Hệ mạch" }, { id: "th2-3", label: "Dịch tuần hoàn" }] },
        { id: "th3", label: "Thông số", children: [{ id: "th3-1", label: "Huyết áp" }, { id: "th3-2", label: "Vận tốc máu" }] }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Nhóm động vật nào sau đây có hệ tuần hoàn hở?", options: ["Giun đất", "Châu chấu", "Cá chép", "Phổi"], correctAnswer: 1 },
        { question: "[Nhận biết] Hệ tuần hoàn đơn có ở nhóm động vật nào?", options: ["Lưỡng cư", "Cá xương", "Bò sát", "Chim"], correctAnswer: 1 },
        { question: "[Nhận biết] Trật tự đúng về hệ thống mạch máu tính từ tim đi là?", options: ["Mao mạch -> Tĩnh mạch -> Động mạch", "Động mạch -> Mao mạch -> Tĩnh mạch", "Tĩnh mạch -> Động mạch -> Mao mạch", "Động mạch -> Tĩnh mạch -> Mao mạch"], correctAnswer: 1 },
        { question: "[Nhận biết] Tim thú có bao nhiêu ngăn?", options: ["2 ngăn", "3 ngăn", "4 ngăn", "1 ngăn"], correctAnswer: 2 },
        { question: "[Nhận biết] Thành phần nào trong máu tham gia vào quá trình đông máu?", options: ["Hồng cầu", "Bạch cầu", "Tiểu cầu", "Huyết tương"], correctAnswer: 2 },
        { question: "[Nhận biết] Nút xoang nhĩ có vai trò gì trong hoạt động của tim?", options: ["Ngăn máu chảy ngược", "Phát xung điện gây co bóp tim tự động", "Lọc máu", "Dẫn máu đi nuôi tim"], correctAnswer: 1 },
        { question: "[Nhận biết] Huyết áp là gì?", options: ["Sức cản của mạch", "Áp lực của máu tác động lên thành mạch", "Tốc độ máu chảy", "Độ quánh của máu"], correctAnswer: 1 },
        { question: "[Nhận biết] Vận tốc máu chảy thấp nhất ở đâu?", options: ["Động mạch chủ", "Tĩnh mạch chủ", "Mao mạch", "Tiểu động mạch"], correctAnswer: 2 },
        { question: "[Nhận biết] Tim cá có mấy ngăn?", options: ["2 ngăn (1 tâm thất, 1 tâm nhĩ)", "3 ngăn", "4 ngăn", "2 tâm thất"], correctAnswer: 0 },
        { question: "[Nhận biết] Nhóm động vật nào máu đi nuôi cơ thể là máu pha nhiều nhất?", options: ["Chim", "Thú", "Lưỡng cư", "Cá xương"], correctAnswer: 2 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao hệ tuần hoàn hở chỉ có ở động vật có kích thước nhỏ?", options: ["Vì chúng không có máu", "Vì áp lực máu thấp, tốc độ chảy chậm, không đáp ứng được nhu cầu vận chuyển đi xa", "Vì chúng không cần nhiều Oxy", "Vì mạch máu của chúng dễ vỡ"], correctAnswer: 1 },
        { question: "[Thông hiểu] Đặc điểm của hệ tuần hoàn kín so với hệ tuần hoàn hở là?", options: ["Máu chảy trong mạch kín với áp lực cao", "Máu tiếp xúc trực tiếp với tế bào", "Máu chảy rất chậm", "Không có tim"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao tim lại có khả năng hoạt động suốt đời mà không mệt mỏi?", options: ["Vì cơ tim rất dày", "Vì tim có thời gian nghỉ ngơi trong mỗi chu kỳ (pha giãn chung)", "Vì tim được cung cấp năng lượng đặc biệt", "Vì tim không phải làm việc"], correctAnswer: 1 },
        { question: "[Thông hiểu] Huyết áp tối đa (tâm thu) xuất hiện khi?", options: ["Tâm nhĩ co", "Tâm thất co", "Tim giãn chung", "Máu chảy vào mạch máu tĩnh mạch"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao vận tốc máu ở mao mạch lại chậm nhất?", options: ["Vì mao mạch quá nhỏ", "Vì tổng tiết diện của hệ thống mao mạch là lớn nhất", "Vì máu ở đó bị đông", "Vì thành mao mạch mỏng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Ý nghĩa của vận tốc máu chậm ở mao mạch là?", options: ["Để tim không bị mệt", "Để có đủ thời gian trao đổi chất và khí giữa máu và tế bào", "Để máu không bị tràn ra ngoài", "Để huyết áp tăng lên"], correctAnswer: 1 },
        { question: "[Thông hiểu] Hệ tuần hoàn kép có ưu điểm gì hơn hệ tuần hoàn đơn?", options: ["Máu đi nuôi cơ thể là máu đỏ tươi, áp lực cao", "Cấu tạo tim đơn giản hơn", "Tốn ít năng lượng hơn", "Máu chảy chậm hơn"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao huyết áp lại giảm dần từ động mạch đến tĩnh mạch?", options: ["Do ma sát giữa máu và thành mạch và ma sát giữa các phân tử máu", "Do tĩnh mạch xa tim", "Do tĩnh mạch có van", "Do máu ở tĩnh mạch ít hơn"], correctAnswer: 0 },
        { question: "[Thông hiểu] Hệ dẫn truyền tim gồm các bộ phận nào theo đúng trật tự?", options: ["Nút xoang nhĩ -> Nút nhĩ thất -> Bó His -> Mạng Purkinje", "Nút nhĩ thất -> Bó His -> Nút xoang nhĩ -> Mạng Purkinje", "Bó His -> Nút xoang nhĩ -> Nút nhĩ thất -> Mạng Purkinje", "Mạng Purkinje -> Bó His -> Nút nhĩ thất -> Nút xoang nhĩ"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao ở người, tim bên trái (tâm thất trái) lại có thành cơ dày hơn bên phải?", options: ["Để chứa nhiều máu hơn", "Để tạo lực mạnh đẩy máu đi khắp cơ thể (vòng tuần hoàn lớn)", "Vì nó gần phổi hơn", "Do cấu tạo tự nhiên không có ý nghĩa"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Khi ta vận động mạnh, nhịp tim tăng lên nhằm mục đích gì?", options: ["Để làm nóng cơ thể", "Cung cấp kịp thời O2 và chất dinh dưỡng cho cơ bắp đang hoạt động", "Để giảm huyết áp", "Để máu không bị đông"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao những người bị cao huyết áp có nguy cơ bị tai biến mạch máu não?", options: ["Do máu bị loãng", "Áp lực máu quá lớn làm vỡ các mạch máu nhỏ ở não", "Do tim đập quá nhanh", "Do thiếu máu não"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao khi đứng lâu một chỗ, ta hay bị tê chân hoặc phù chân?", options: ["Do thiếu canxi", "Do máu ở tĩnh mạch khó trở về tim do trọng lực và thiếu sự co bóp cơ chân", "Do giày quá chật", "Do xương bị đau"], correctAnswer: 1 },
        { question: "[Vận dụng] Phân tích tác hại của mỡ máu (cholesterol) cao đối với hệ tuần hoàn?", options: ["Làm máu đỏ hơn", "Gây xơ vữa động mạch, hẹp lòng mạch, tăng huyết áp", "Làm tim nghỉ ngơi nhiều hơn", "Làm vận tốc máu tăng"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao ăn mặn lại dễ dẫn đến bệnh cao huyết áp?", options: ["Do muối làm máu đặc", "Muối giữ nước trong máu làm tăng thể tích máu dẫn đến tăng huyết áp", "Do muối làm hỏng tim", "Do muối làm người ta uống nhiều nước"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu một người có nhịp tim là 60 nhịp/phút, tính thời gian của một chu kỳ tim?", options: ["1 giây", "0,8 giây", "1,2 giây", "0,5 giây"], correctAnswer: 0 },
        { question: "[Vận dụng] Tại sao khi bị mất máu nhiều, huyết áp lại giảm?", options: ["Do tim sợ", "Do giảm thể tích máu trong hệ mạch", "Do máu chảy nhanh hơn", "Do máu loãng đi"], correctAnswer: 1 },
        { question: "[Vận dụng] Giải thích tại sao thú ăn thực vật vẫn có hệ tuần hoàn kép 4 ngăn hoàn chỉnh như thú ăn thịt?", options: ["Do chung tổ tiên", "Do nhu cầu chuyển hóa năng lượng cao phục vụ đời sống và duy trì thân nhiệt", "Do chúng cũng chạy nhanh", "Do cấu tạo cơ thể giống nhau"], correctAnswer: 1 },
        { question: "[Vận dụng] Sự khác biệt giữa động mạch và tĩnh mạch về cấu tạo vách và van?", options: ["Động mạch có vách dày, không van (trừ gốc); tĩnh mạch vách mỏng, có van một chiều", "Ngược lại", "Cả hai giống hệt nhau", "Chỉ khác về kích thước"], correctAnswer: 0 },
        { question: "[Vận dụng] Tại sao tập thể dục đều đặn lại giúp tim khỏe mạnh hơn?", options: ["Làm tim đập nhanh suốt ngày", "Cơ tim khỏe hơn, mỗi lần bóp đẩy được nhiều máu hơn (tăng thể tích tâm thu)", "Làm tim nhỏ đi", "Làm máu chảy chậm lại"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Côn trùng có hệ tuần hoàn kín.", correctAnswer: false },
        { question: "[Nhận biết] Máu ở tĩnh mạch phổi là máu đỏ tươi.", correctAnswer: true },
        { question: "[Nhận biết] Huyết áp thấp nhất ở tĩnh mạch chủ.", correctAnswer: true },
        { question: "[Nhận biết] Tim hoạt động theo quy luật 'tất cả hoặc không có gì'.", correctAnswer: true },
        { question: "[Nhận biết] Hệ tuần hoàn hở có mao mạch nối giữa động mạch và tĩnh mạch.", correctAnswer: false },
        { question: "[Nhận biết] Ở chim và thú, máu nuôi cơ thể là máu pha.", correctAnswer: false },
        { question: "[Nhận biết] Hệ dẫn truyền tim điều khiển tính tự động của tim.", correctAnswer: true },
        { question: "[Nhận biết] Vận tốc máu tỉ lệ thuận với tổng tiết diện mạch.", correctAnswer: false },
        { question: "[Nhận biết] Huyết áp tâm trương là huyết áp tối thiểu.", correctAnswer: true },
        { question: "[Nhận biết] Bạch cầu có chức năng chính là vận chuyển khí.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Hệ tuần hoàn kép bao gồm vòng tuần hoàn lớn và vòng tuần hoàn nhỏ.", correctAnswer: true },
        { question: "[Thông hiểu] Máu đỏ thẫm là máu nghèo CO2.", correctAnswer: false },
        { question: "[Thông hiểu] Nút xoang nhĩ nằm ở tâm nhĩ phải.", correctAnswer: true },
        { question: "[Thông hiểu] Mao mạch có thành rất mỏng để dễ trao đổi chất.", correctAnswer: true },
        { question: "[Thông hiểu] Ở hệ tuần hoàn hở, máu chảy dưới áp lực thấp.", correctAnswer: true },
        { question: "[Thông hiểu] Vòng tuần hoàn nhỏ đưa máu đến các cơ quan ở xa tim.", correctAnswer: false },
        { question: "[Thông hiểu] Sợi Purkinje truyền xung điện đến thành tâm thất.", correctAnswer: true },
        { question: "[Thông hiểu] Huyết áp giảm khi cơ thể bị mất nước nghiêm trọng.", correctAnswer: true },
        { question: "[Thông hiểu] Tĩnh mạch luôn mang máu đỏ thẫm.", correctAnswer: false },
        { question: "[Thông hiểu] Nhịp tim của trẻ em thường nhanh hơn người lớn.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Xơ vữa mạch máu làm tăng vận tốc máu.", correctAnswer: false },
        { question: "[Vận dụng] Khi sợ hãi, hormone adrenaline làm tăng nhịp tim.", correctAnswer: true },
        { question: "[Vận dụng] Van tim giúp máu chảy theo hai chiều để bù đắp áp suất.", correctAnswer: false },
        { question: "[Vận dụng] Đo huyết áp ở cánh tay là đo áp lực máu ở động mạch.", correctAnswer: true },
        { question: "[Vận dụng] Người bị hở van tim thường có sức khỏe yếu hơn người bình thường.", correctAnswer: true },
        { question: "[Vận dụng] Hệ tuần hoàn kép chỉ xuất hiện ở động vật hằng nhiệt.", correctAnswer: false },
        { question: "[Vận dụng] Tiếng đập của tim mà ta nghe được là tiếng đóng của các van tim.", correctAnswer: true },
        { question: "[Vận dụng] Caffeine làm giảm nhịp tim và ổn định huyết áp.", correctAnswer: false },
        { question: "[Vận dụng] Cá voi có hệ tuần hoàn đơn giống cá chép.", correctAnswer: false },
        { question: "[Vận dụng] Sự co bóp của các cơ thành bụng giúp máu côn trùng lưu thông.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Hệ tuần hoàn ở ốc sên thuộc loại nào?", correctAnswer: "Hệ tuần hoàn hở" },
        { question: "[Nhận biết] Cơ quan nào đóng vai trò như chiếc bơm đẩy máu?", correctAnswer: "Tim" },
        { question: "[Nhận biết] Khí nào được hồng cầu vận chuyển đến tế bào?", correctAnswer: "Oxy (O2)" },
        { question: "[Nhận biết] Huyết áp đạt giá trị lớn nhất ở đâu?", correctAnswer: "Động mạch chủ" },
        { question: "[Nhận biết] Tên loại mạch trung gian giữa động mạch và tĩnh mạch?", correctAnswer: "Mao mạch" },
        { question: "[Nhận biết] Một chu kỳ tim ở người bình thường kéo dài bao lâu?", correctAnswer: "0,8 giây" },
        { question: "[Nhận biết] Thành phần chiếm thể tích lớn nhất trong máu là gì?", correctAnswer: "Huyết tương" },
        { question: "[Nhận biết] Nhóm động vật nào có tim 3 ngăn nhưng tâm thất có vách ngăn hụt?", correctAnswer: "Bò sát (trừ cá sấu)" },
        { question: "[Nhận biết] Van nào ngăn máu chảy ngược từ tâm thất về tâm nhĩ?", correctAnswer: "Van nhĩ thất" },
        { question: "[Nhận biết] Dụng cụ dùng để đo huyết áp là gì?", correctAnswer: "Huyết áp kế" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao hệ tuần hoàn kín lại hiệu quả hơn hệ tuần hoàn hở?", correctAnswer: "Áp lực cao, máu chảy nhanh" },
        { question: "[Thông hiểu] Nêu 3 bộ phận chính của hệ tuần hoàn.", correctAnswer: "Tim, hệ mạch, dịch tuần hoàn" },
        { question: "[Thông hiểu] Tại sao máu cá có màu đỏ?", correctAnswer: "Chứa Hemoglobin" },
        { question: "[Thông hiểu] Vai trò của động mạch phổi là gì?", correctAnswer: "Đưa máu nghèo Oxy đến phổi" },
        { question: "[Thông hiểu] Tại sao gọi là 'hệ tuần hoàn hở'?", correctAnswer: "Máu có đoạn chảy ra khỏi mạch vào xoang cơ thể" },
        { question: "[Thông hiểu] Tính bằng sức cản và lực đẩy, đại lượng nào quyết định huyết áp?", correctAnswer: "Cả hai" },
        { question: "[Thông hiểu] Thời gian pha nhĩ co trong chu kỳ tim là bao nhiêu?", correctAnswer: "0,1 giây" },
        { question: "[Thông hiểu] Tại sao nói tim hoạt động có tính chu kỳ?", correctAnswer: "Các pha co giãn lặp lại đều đặn" },
        { question: "[Thông hiểu] Nêu một yếu tố làm tăng huyết áp.", correctAnswer: "Căng thẳng/Vận động mạnh" },
        { question: "[Thông hiểu] Cơ chế giúp máu tĩnh mạch chân chảy ngược trọng lực về tim?", correctAnswer: "Sự co bóp cơ và van tĩnh mạch" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Tại sao người già thường dễ bị cao huyết áp?", correctAnswer: "Mạch máu kém đàn hồi, xơ cứng" },
        { question: "[Vận dụng] Khi mất ngủ kéo dài, hệ tuần hoàn bị ảnh hưởng như thế nào?", correctAnswer: "Nhịp tim rối loạn, dễ tăng huyết áp" },
        { question: "[Vận dụng] Tại sao tim cá sấu lại có 4 ngăn hoàn chỉnh?", correctAnswer: "Phù hợp lối sống săn mồi cần năng lượng cao" },
        { question: "[Vận dụng] Tính nhịp tim của một người nếu một chu kỳ là 0,75s.", correctAnswer: "80 nhịp/phút" },
        { question: "[Vận dụng] Tại sao động cơ hằng nhiệt phải có hệ tuần hoàn kép?", correctAnswer: "Để cung cấp đủ Oxy duy trì thân nhiệt" },
        { question: "[Vận dụng] Thuốc giãn mạch có tác dụng gì đối với huyết áp?", correctAnswer: "Làm giảm huyết áp" },
        { question: "[Vận dụng] Tại sao nói hệ tuần hoàn hở thích nghi với lối sống chậm của thân mềm?", correctAnswer: "Vì nhu cầu Oxy của chúng thấp" },
        { question: "[Vận dụng] Tại sao máu ở tâm thất trái lại đỏ tươi hơn tâm thất phải (ở người)?", correctAnswer: "Vì nó vừa nhận Oxy từ phổi" },
        { question: "[Vận dụng] Hiện tượng 'đứt mạch máu não' liên quan đến thông số nào?", correctAnswer: "Huyết áp quá cao" },
        { question: "[Vận dụng] Tại sao nhịp tim của chuột lại nhanh hơn nhịp tim của voi?", correctAnswer: "Do kích thước nhỏ, diện tích bề mặt lớn, mất nhiệt nhanh cần chuyển hóa mạnh" }
      ],
      essay: [
        { question: "So sánh hệ tuần hoàn hở và hệ tuần hoàn kín. Tại sao nói hệ tuần hoàn kín là một bước tiến hóa quan trọng trong thế giới động vật?", suggestedAnswer: "So sánh: Hệ hở có máu trộn dịch mô, chảy chậm, áp lực thấp; hệ kín máu chảy hoàn toàn trong mạch, áp lực cao, chảy nhanh. \nÝ nghĩa tiến hóa: Hệ kín giúp cung cấp chất dinh dưỡng và O2 nhanh chóng, kịp thời đến từng tế bào, hỗ trợ các hoạt động sống mạnh mẽ và kích thước cơ thể lớn hơn, giúp sinh vật thích nghi tốt hơn với môi trường sống đa dạng." }
      ]
    }
  },
  {
    id: "11-9",
    title: "Bài 9: Miễn dịch ở người và động vật",
    description: "Các cơ chế bảo vệ cơ thể chống lại tác nhân gây bệnh; hệ miễn dịch và vaccine.",
    content: "Miễn dịch là khả năng cơ thể chống lại tác nhân gây hại (vi khuẩn, virus, độc tố). \n\n1. Các loại miễn dịch: Miễn dịch không đặc hiệu (hào rào bảo vệ tự nhiên như da, niêm mạc, thực bào) và miễn dịch đặc hiệu (miễn dịch dịch thể nhờ kháng thể, miễn dịch tế bào nhờ tế bào T độc). \n\n2. Kháng nguyên và Kháng thể: Kháng nguyên là chất lạ kích thích miễn dịch. Kháng thể là protein đặc hiệu (Ig) do tế bào B tiết ra để vô hiệu hóa kháng nguyên. \n\n3. Tuyến phòng thủ: Hàng rào bề mặt -> Phản ứng viêm và thực bào -> Phản ứng đặc hiệu. \n\n4. Vaccine và miễn dịch chủ động: Tiêm vaccine là đưa kháng nguyên yếu vào để cơ thể tạo trí nhớ miễn dịch.",
    keyPoints: [
      "Miễn dịch đặc hiệu có tính trí nhớ.",
      "Tế bào lympho B sản sinh kháng thể (miễn dịch dịch thể).",
      "Tế bào lympho T tiêu diệt tế bào nhiễm (miễn dịch tế bào)."
    ],
    mindMap: {
      id: "root-11-9",
      label: "Hệ Miễn dịch",
      children: [
        { id: "md1", label: "Không đặc hiệu", children: [{ id: "md1-1", label: "Da, niêm mạc" }, { id: "md1-2", label: "Thực bào, Viêm" }] },
        { id: "md2", label: "Đặc hiệu", children: [{ id: "md2-1", label: "Dịch thể (B)" }, { id: "md2-2", label: "Tế bào (T)" }] },
        { id: "md3", label: "Vaccine", children: [{ id: "md3-1", label: "Phòng bệnh" }, { id: "md3-2", label: "Trí nhớ MD" }] }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Loại tế bào nào trực tiếp thực hiện quá trình thực bào để tiêu diệt vi khuẩn?", options: ["Hồng cầu", "Bạch cầu trung tính", "Tiểu cầu", "Tế bào thần kinh"], correctAnswer: 1 },
        { question: "[Nhận biết] Kháng thể được sản sinh bởi loại tế bào nào?", options: ["Tế bào T độc", "Tế bào B (tương bào)", "Tế bào hồng cầu", "Tế bào da"], correctAnswer: 1 },
        { question: "[Nhận biết] Miễn dịch dịch thể liên quan đến sự hoạt động của?", options: ["Kháng thể hòa tan trong dịch cơ thể", "Tế bào T tiêu diệt trực tiếp", "Hàng rào da", "HCl dạ dày"], correctAnswer: 0 },
        { question: "[Nhận biết] Vaccine chứa thành phần nào sau đây?", options: ["Kháng thể có sẵn", "Kháng nguyên đã được làm yếu hoặc bất hoạt", "Thuốc kháng sinh", "Vitamin"], correctAnswer: 1 },
        { question: "[Nhận biết] Đâu là hàng rào bảo vệ vật lý đầu tiên của cơ thể?", options: ["Máu", "Da và niêm mạc", "Hạch bạch huyết", "Lách"], correctAnswer: 1 },
        { question: "[Nhận biết] Phản ứng viêm có đặc điểm nào dưới đây?", options: ["Sưng, nóng, đỏ, đau", "Chỉ xuất hiện khi có virus", "Không liên quan đến bạch cầu", "Làm vết thương lâu lành"], correctAnswer: 0 },
        { question: "[Nhận biết] Tế bào T hỗ trợ có vai trò gì?", options: ["Trực tiếp diệt vi khuẩn", "Kích hoạt các tế bào B và T khác", "Sản sinh hồng cầu", "Vận chuyển Oxy"], correctAnswer: 1 },
        { question: "[Nhận biết] Miễn dịch tế bào do loại tế bào nào đảm nhiệm chính?", options: ["Lympho B", "Lympho T độc", "Đại thực bào", "Tế bào mỡ"], correctAnswer: 1 },
        { question: "[Nhận biết] Khả năng cơ thể nhận diện và chống lại tác nhân gây bệnh gọi là gì?", options: ["Tiêu hóa", "Miễn dịch", "Tuần hoàn", "Bài tiết"], correctAnswer: 1 },
        { question: "[Nhận biết] Cơ quan nào sau đây là cơ quan lympho trung ương?", options: ["Lách", "Tủy xương và tuyến ức", "Hạch hạnh nhân", "Mảng Peyer ở ruột"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao miễn dịch không đặc hiệu lại có tác dụng bảo vệ tức thì?", options: ["Vì nó có sẵn và không cần nhận diện cụ thể từng loại mầm bệnh", "Vì nó mạnh hơn miễn dịch đặc hiệu", "Vì nó sử dụng kháng thể", "Vì nó có trí nhớ"], correctAnswer: 0 },
        { question: "[Thông hiểu] Cơ chế hoạt động của kháng thể đối với kháng nguyên là?", options: ["Làm kháng nguyên nổ tung", "Kết hợp đặc hiệu giúp vô hiệu hóa hoặc đánh dấu để thực bào tiêu diệt", "Chuyển kháng nguyên thành vitamin", "Đẩy kháng nguyên ra khỏi cơ thể"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao sau khi bị bệnh quai bị, chúng ta thường không bị lại nữa?", options: ["Do virus sợ", "Do cơ thể đã tạo ra các tế bào nhớ để phản ứng nhanh khi virus xâm nhập lại", "Do kháng sinh vẫn còn trong máu", "Do cơ thể không còn chỗ cho virus"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự khác biệt cơ bản giữa miễn dịch dịch thể và miễn dịch tế bào là?", options: ["Môi trường diễn ra", "Tế bào thực hiện và cách thức tiêu diệt mầm bệnh", "Thời gian tồn tại", "Loại mầm bệnh tác động"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vai trò của interferon trong miễn dịch là gì?", options: ["Tiêu diệt vi khuẩn", "Ngăn cản sự nhân lên của virus trong các tế bào lân cận", "Làm đông máu", "Giảm đau"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao nói vaccine là biện pháp phòng bệnh chủ động hiệu quả nhất?", options: ["Vì nó rẻ tiền", "Vì nó kích thích cơ thể tự sản sinh miễn dịch và tạo trí nhớ dài hạn", "Vì nó chứa thuốc chữa bệnh", "Vì nó không có tác dụng phụ"], correctAnswer: 1 },
        { question: "[Thông hiểu] Hiện tượng dị ứng thực chất là gì?", options: ["Phản ứng miễn dịch quá mức của cơ thể đối với một chất bình thường", "Do nhiễm độc", "Do thiếu vitamin", "Do virus tấn công mạnh"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao người nhiễm HIV lại dễ bị các bệnh cơ hội?", options: ["Do virus HIV ăn phổi", "Do HIV tấn công và phá hủy tế bào T hỗ trợ, làm suy yếu toàn bộ hệ miễn dịch", "Do người bệnh không ăn được", "Do máu bị loãng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Kháng nguyên có đặc điểm gì quan trọng nhất?", options: ["Kích thước lớn", "Có tính lạ đối với cơ thể và khả năng gây đáp ứng miễn dịch", "Có màu sắc đặc trưng", "Luôn có độc tính cao"], correctAnswer: 1 },
        { question: "[Thông hiểu] Quá trình thực bào diễn ra như thế nào?", options: ["Bạch cầu ăn vi khuẩn", "Bạch cầu bao vây, nuốt và tiêu hóa mầm bệnh bằng enzyme", "Bạch cầu đẩy vi khuẩn ra ngoài", "Bạch cầu làm vi khuẩn tan chảy"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Tại sao việc rửa tay bằng xà phòng lại giúp phòng ngừa bệnh dịch?", options: ["Làm tay thơm", "Diệt mầm bệnh trên bề mặt da, ngăn cản chúng xâm nhập qua các ổ mở", "Làm da mềm hơn", "Để xà phòng thấm vào máu"], correctAnswer: 1 },
        { question: "[Vận dụng] Việc nuôi con bằng sữa mẹ trong 6 tháng đầu giúp trẻ có miễn dịch gì?", options: ["Miễn dịch chủ động", "Miễn dịch thụ động (thông qua kháng thể từ sữa mẹ)", "Miễn dịch không đặc hiệu", "Miễn dịch tế bào"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao chúng ta cần tiêm nhắc lại một số loại vaccine (như uốn ván)?", options: ["Để tốn tiền", "Để duy trì nồng độ kháng thể và tế bào nhớ ở mức bảo vệ", "Vì vaccine cũ bị hỏng", "Do vi khuẩn đã biến đổi"], correctAnswer: 1 },
        { question: "[Vận dụng] Một người bị vết thương sâu do đinh gỉ nên tiêm gì ngay lập tức?", options: ["Vaccine uốn ván", "Serum (huyết thanh) kháng độc tố uốn ván", "Vitamin C", "Thuốc hạ sốt"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao tiêm vaccine COVID-19 lại có thể gây sốt nhẹ?", options: ["Do bị nhiễm bệnh", "Đó là phản ứng tự nhiên của hệ miễn dịch khi nhận diện kháng nguyên", "Do kim tiêm bẩn", "Do thuốc độc"], correctAnswer: 1 },
        { question: "[Vận dụng] Giải thích hiện tượng đào thải cơ quan ghép trong phẫu thuật thay tạng?", options: ["Do bác sĩ làm sai", "Hệ miễn dịch của người nhận nhận diện cơ quan ghép là kháng nguyên lạ và tấn công", "Do cơ quan đó không hoạt động", "Do bệnh nhân sợ hãi"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao người bị suy giảm miễn dịch cần phải sống trong môi trường vô trùng?", options: ["Để tránh ánh nắng", "Để ngăn chặn các tác nhân gây bệnh dù là yếu nhất xâm nhập", "Để tăng cân", "Theo sở thích"], correctAnswer: 1 },
        { question: "[Vận dụng] Phân tích lợi ích của việc tiêm vaccine cộng đồng (miễn dịch cộng đồng)?", options: ["Làm tăng giá vaccine", "Khiến mầm bệnh khó lây truyền, bảo vệ cả những người chưa tiêm hoặc không thể tiêm", "Để mọi người cùng bị sốt", "Không có lợi ích"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao kháng sinh không có tác dụng tiêu diệt virus?", options: ["Vì virus quá nhỏ", "Cấu trúc và cơ chế sinh sản của virus khác hoàn toàn với vi khuẩn - đối tượng tác động của kháng sinh", "Vì kháng sinh yếu", "Vì virus có vỏ bọc cứng"], correctAnswer: 1 },
        { question: "[Vận dụng] Một đứa trẻ sinh ra trong môi trường 'quá sạch' có thể ảnh hưởng gì đến hệ miễn dịch?", options: ["Làm hệ miễn dịch mạnh lên", "Hệ miễn dịch ít được 'huấn luyện', dễ dẫn đến dị ứng hoặc bệnh tự miễn sau này", "Làm trẻ thông minh hơn", "Không ảnh hưởng"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Thực bào là một hình thức miễn dịch đặc hiệu.", correctAnswer: false },
        { question: "[Nhận biết] Kháng thể là protein đặc hiệu chống lại kháng nguyên.", correctAnswer: true },
        { question: "[Nhận biết] Da là hàng rào bảo vệ đầu tiên của cơ thể.", correctAnswer: true },
        { question: "[Nhận biết] Lympho T hỗ trợ không quan trọng trong miễn dịch.", correctAnswer: false },
        { question: "[Nhận biết] Sốt là một phản ứng của miễn dịch không đặc hiệu.", correctAnswer: true },
        { question: "[Nhận biết] Vaccine chữa khỏi các bệnh nhiễm trùng đang mắc.", correctAnswer: false },
        { question: "[Nhận biết] Cơ thể tự sản sinh kháng thể sau khi mắc bệnh là miễn dịch chủ động.", correctAnswer: true },
        { question: "[Nhận biết] Tế bào nhớ tồn tại rất ngắn trong cơ thể.", correctAnswer: false },
        { question: "[Nhận biết] Lysozyme trong nước mắt có tác dụng diệt khuẩn.", correctAnswer: true },
        { question: "[Nhận biết] Miễn dịch dịch thể diễn ra bên trong tế bào mục tiêu.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Kháng nguyên có kích thước càng lớn thì tính kháng nguyên càng mạnh.", correctAnswer: true },
        { question: "[Thông hiểu] Hệ miễn dịch có khả năng phân biệt cái 'tự thể' và cái 'ngoại lai'.", correctAnswer: true },
        { question: "[Thông hiểu] Sự kết hợp kháng nguyên - kháng thể mang tính đặc hiệu như chìa và khóa.", correctAnswer: true },
        { question: "[Thông hiểu] Tế bào T độc tiết ra perforin để làm thủng màng tế bào đích.", correctAnswer: true },
        { question: "[Thông hiểu] Interferon là một loại kháng thể đặc hiệu cho từng loại virus.", correctAnswer: false },
        { question: "[Thông hiểu] Huyết thanh (Serum) chứa kháng thể có tác dụng bảo vệ tức thời.", correctAnswer: true },
        { question: "[Thông hiểu] Kháng sinh có thể thay thế hoàn toàn vai trò của hệ miễn dịch.", correctAnswer: false },
        { question: "[Thông hiểu] Các bệnh tự miễn là khi hệ miễn dịch tấn công chính cơ thể mình.", correctAnswer: true },
        { question: "[Thông hiểu] Tuyến ức là nơi huấn luyện các tế bào lympho B.", correctAnswer: false },
        { question: "[Thông hiểu] Vaccine ARN hoạt động bằng cách đưa mã di chuyển protein virus vào tế bào.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Việc tiêm vaccine giúp giảm tỉ lệ tử vong do các bệnh truyền nhiễm.", correctAnswer: true },
        { question: "[Vận dụng] Stress kéo dài có thể làm giảm khả năng miễn dịch của cơ thể.", correctAnswer: true },
        { question: "[Vận dụng] Rửa sạch vết thương bằng oxy già giúp tăng cường miễn dịch đặc hiệu.", correctAnswer: false },
        { question: "[Vận dụng] Người nhiễm HIV chết chủ yếu do các bệnh nhiễm trùng cơ hội.", correctAnswer: true },
        { question: "[Vận dụng] Dùng thuốc ức chế miễn dịch là cần thiết sau khi ghép thận.", correctAnswer: true },
        { question: "[Vận dụng] Ăn chín uống sôi là cách bảo vệ hệ miễn dịch đường tiêu hóa.", correctAnswer: true },
        { question: "[Vận dụng] Kháng thể từ mẹ truyền qua nhau thai là miễn dịch chủ động của thai nhi.", correctAnswer: false },
        { question: "[Vận dụng] Mỗi loại vaccine có thể phòng được hàng chục loại bệnh khác nhau.", correctAnswer: false },
        { question: "[Vận dụng] Sự xuất hiện của các biến thể virus mới có thể làm giảm hiệu quả của vaccine cũ.", correctAnswer: true },
        { question: "[Vận dụng] Tế bào ung thư đôi khi có thể lẩn tránh được sự kiểm soát của hệ miễn dịch.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Viết tắt của các phân tử kháng thể?", correctAnswer: "Ig" },
        { question: "[Nhận biết] Tên loại tế bào lympho sản sinh kháng thể?", correctAnswer: "Lympho B" },
        { question: "[Nhận biết] Loại chất lạ kích thích hệ miễn dịch?", correctAnswer: "Kháng nguyên" },
        { question: "[Nhận biết] Dung dịch nào chứa kháng nguyên dùng để phòng bệnh?", correctAnswer: "Vaccine" },
        { question: "[Nhận biết] Enzyme trong nước bọt giúp tiêu diệt vi khuẩn?", correctAnswer: "Lysozyme" },
        { question: "[Nhận biết] Tên loại tế bào 'ăn' vi khuẩn?", correctAnswer: "Đại thực bào / Bạch cầu thực bào" },
        { question: "[Nhận biết] Virus gây suy giảm miễn dịch ở người?", correctAnswer: "HIV" },
        { question: "[Nhận biết] Đâu là hạch bạch huyết lớn nhất cơ thể?", correctAnswer: "Lách" },
        { question: "[Nhận biết] Phản ứng tại chỗ khi bị dằm đâm vào tay thường là gì?", correctAnswer: "Viêm" },
        { question: "[Nhận biết] Miễn dịch đặc hiệu chia làm mấy loại chính?", correctAnswer: "2 loại (Dịch thể và Tế bào)" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao da lại có tác dụng diệt khuẩn?", correctAnswer: "Nhờ pH thấp và các axit béo" },
        { question: "[Thông hiểu] Nêu vai trò của tế bào lympho T độc.", correctAnswer: "Tiêu diệt tế bào nhiễm mầm bệnh hoặc ung thư" },
        { question: "[Thông hiểu] Tại sao miễn dịch đặc hiệu lại cần thời gian để khởi động?", correctAnswer: "Cần thời gian nhận diện và nhân dòng lympho" },
        { question: "[Thông hiểu] Thế nào là miễn dịch cộng đồng?", correctAnswer: "Đa số quần thể có MD làm giảm lây truyền" },
        { question: "[Thông hiểu] Tại sao kháng thể không tiêu diệt được virus nằm trong tế bào?", correctAnswer: "Kháng thể chỉ có trong dịch thể (ngoài TB)" },
        { question: "[Thông hiểu] Vai trò của sốt trong miễn dịch là gì?", correctAnswer: "Ức chế mầm bệnh và tăng cường hoạt động MD" },
        { question: "[Thông hiểu] Tại sao dị ứng lại gây hắt hơi, sổ mũi?", correctAnswer: "Do giải phóng histamine" },
        { question: "[Thông hiểu] Nêu tác động của kháng thể lên vi khuẩn.", correctAnswer: "Ngưng kết hoặc kết tủa kháng nguyên" },
        { question: "[Thông hiểu] Tại sao lympho T hỗ trợ lại cực kỳ quan trọng?", correctAnswer: "Trung tâm điều phối các đáp ứng MD khác" },
        { question: "[Thông hiểu] Vai trò của tuyến ức là gì?", correctAnswer: "Nơi biệt hóa lympho T" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Tại sao người bị bỏng diện rộng thường dễ nhiễm trùng huyết?", correctAnswer: "Mất đi hàng rào bảo vệ tiên quyết (da)" },
        { question: "[Vận dụng] Tại sao chúng ta cần ngủ đủ giấc để tăng miễn dịch?", correctAnswer: "Lúc ngủ cơ thể sản sinh nhiều cytokine bảo vệ" },
        { question: "[Vận dụng] Tại sao trẻ em cần tiêm chủng theo đúng lịch?", correctAnswer: "Đảm bảo hình thành MD trước khi tiếp xúc mầm bệnh" },
        { question: "[Vận dụng] Giải thích việc dùng thuốc kháng histamine để chữa dị ứng.", correctAnswer: "Ngăn chặn histamine gắn vào thụ thể gây triệu chứng" },
        { question: "[Vận dụng] Tại sao việc tự ý dùng corticoid lại nguy hiểm cho hệ MD?", correctAnswer: "Gây ức chế miễn dịch mạnh" },
        { question: "[Vận dụng] Tại sao người già thường có miễn dịch yếu hơn?", correctAnswer: "Do sự lão hóa tế bào và teo tuyến ức" },
        { question: "[Vận dụng] Ý nghĩa của việc sát trùng vết thương bằng cồn 70 độ?", correctAnswer: "Diệt khuẩn bề mặt bằng cách biến tính protein" },
        { question: "[Vận dụng] Tại sao chúng ta chưa thể tạo được vaccine HIV hiệu quả?", correctAnswer: "Do virus HIV đột biến quá nhanh" },
        { question: "[Vận dụng] Tại sao phụ nữ mang thai không nên tiêm vaccine sống giảm độc lực?", correctAnswer: "Để tránh rủi ro virus tấn công thai nhi" },
        { question: "[Vận dụng] Năng lượng cho hệ miễn dịch lấy từ đâu?", correctAnswer: "Dinh dưỡng và ATP tế bào" }
      ],
      essay: [
        { question: "Phân tích cơ chế tác động của vaccine trong việc tạo lập miễn dịch cho cơ thể. Tại sao việc tiêm vaccine không chỉ bảo vệ cá nhân mà còn bảo vệ cả cộng đồng?", suggestedAnswer: "Cơ chế: Vaccine chứa kháng nguyên kích thích hệ miễn dịch nhận diện và sinh ra các tế bào lympho nhớ. Khi mầm bệnh thật xâm nhập, tế bào nhớ phản ứng nhanh và mạnh, tiêu diệt mầm bệnh trước khi gây hại. \nBảo vệ cộng đồng: Khi đa số mọi người có miễn dịch, mầm bệnh không tìm được vật chủ mới để lây lan, giúp bảo vệ những người có hệ miễn dịch yếu hoặc không thể tiêm chủng (trẻ sơ sinh, người già bệnh nặng). Đây gọi là miễn dịch cộng đồng." }
      ]
    }
  },
  {
    id: "11-10",
    title: "Bài 10: Thí nghiệm về quang hợp và hô hấp",
    description: "Các thí nghiệm thực hành chứng minh cơ chế quang hợp và hô hấp ở thực vật.",
    content: "Nghiên cứu các thí nghiệm thực hành cơ bản để chứng minh các quá trình sinh lý quan trọng ở thực vật. \n\n1. Thí nghiệm về quang hợp: \n- Chứng minh sự tạo thành tinh bột: Sử dụng băng giấy đen che một phần lá cây đang xanh, sau vài giờ chiếu sáng, tẩy sắc tố lá bằng cồn rồi nhúng vào dung dịch iod. Phần lá không bị che (có quang hợp) sẽ chuyển màu xanh tím do có tinh bột. \n- Chứng minh sự giải phóng Oxy (O2): Đặt cành rong đuôi chó trong cốc thủy tinh úp ngược dưới ánh sáng. Các bọt khí thoát ra tập trung ở đáy ống nghiệm làm que đốm còn tàn đỏ bùng cháy. \n\n2. Thí nghiệm về hô hấp: \n- Chứng minh sự thải CO2: Cho hạt nảy mầm vào bình kín. Sau một thời gian, dẫn khí trong bình vào cốc nước vôi trong (Ca(OH)2). Hiện tượng nước vôi bị vẩn đục chứng tỏ có CO2. \n- Chứng minh sự hấp thụ Oxy (O2): Hạt nảy mầm tiêu thụ O2 trong bình kín làm giảm áp suất, khiến giọt nước màu trong ống dẫn dịch chuyển về phía bình chứa hạt. \n- Chứng minh sự tỏa nhiệt: Hạt nảy mầm được đặt trong bình cách nhiệt có cắm nhiệt kế. Sự tăng nhiệt độ trên nhiệt kế chứng tỏ hô hấp giải phóng năng lượng dưới dạng nhiệt.",
    keyPoints: [
      "Thuốc thử iod dùng để nhận biết tinh bột (quang hợp).",
      "Nước vôi trong dùng để nhận biết CO2 (hô hấp).",
      "Cần sử dụng lô đối chứng (ví dụ hạt đã luộc chín) để so sánh kết quả thí nghiệm.",
      "Hô hấp giải phóng năng lượng dưới dạng ATP và nhiệt."
    ],
    mindMap: {
      id: "root-11-10",
      label: "Thí nghiệm Quang hợp & Hô hấp",
      children: [
        { id: "tn1", label: "Quang hợp", children: [
          { id: "tn1-1", label: "Sản phẩm Tinh bột (Iodine)" },
          { id: "tn1-2", label: "Giải phóng O2 (Que đốm)" }
        ]},
        { id: "tn2", label: "Hô hấp", children: [
          { id: "tn2-1", label: "Giải phóng CO2 (Nước vôi)" },
          { id: "tn2-2", label: "Hấp thụ O2 (Giọt nước màu)" },
          { id: "tn2-3", label: "Tỏa nhiệt (Nhiệt kế)" }
        ]}
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Thuốc thử nào dùng để phát hiện sự tạo thành tinh bột trong lá cây?", options: ["Nước vôi trong", "Dung dịch iod", "Dung dịch NaCl", "Cồn 70 độ"], correctAnswer: 1 },
        { question: "[Nhận biết] Trong thí nghiệm quang hợp, tại sao phải dùng băng giấy đen che một phần lá?", options: ["Để bảo vệ lá", "Để làm lô đối chứng (không được chiếu sáng)", "Để lá không bị héo", "Để tập trung ánh sáng"], correctAnswer: 1 },
        { question: "[Nhận biết] Chất khí nào làm que đốm đang tàn đỏ bùng cháy trở lại trong thí nghiệm quang hợp?", options: ["Nitơ", "Carbon dioxide", "Oxy", "Hydro"], correctAnswer: 2 },
        { question: "[Nhận biết] Hiện tượng vẩn đục nước vôi trong khi dẫn khí từ bình chứa hạt nảy mầm chứng tỏ sự thải khí nào?", options: ["O2", "N2", "CO2", "CH4"], correctAnswer: 2 },
        { question: "[Nhận biết] Loại hạt nào thường được ưu tiên dùng trong các thí nghiệm về hô hấp?", options: ["Hạt đã được luộc chín", "Hạt đang nảy mầm", "Hạt khô hoàn toàn", "Hạt bị mốc"], correctAnswer: 1 },
        { question: "[Nhận biết] Trong thí nghiệm tỏa nhiệt của hô hấp, người ta dùng dụng cụ nào?", options: ["Nhiệt kế", "Tĩnh kế", "Huyết áp kế", "Ẩm kế"], correctAnswer: 0 },
        { question: "[Nhận biết] Mục đích của việc đun sôi lá cây trong cồn trước khi thử iod là gì?", options: ["Để lá chín", "Để loại bỏ sắc tố diệp lục", "Để diệt vi khuẩn", "Để tinh bột tan ra"], correctAnswer: 1 },
        { question: "[Nhận biết] Khi hạt nảy mầm hô hấp, giọt nước màu trong ống dẫn sẽ di chuyển như thế nào?", options: ["Di chuyển ra xa bình chứa hạt", "Di chuyển về phía bình chứa hạt", "Không di chuyển", "Lên xuống liên tục"], correctAnswer: 1 },
        { question: "[Nhận biết] Hô hấp ở thực vật giải phóng năng lượng dưới những dạng chủ yếu nào?", options: ["Ánh sáng và nhiệt", "ATP và nhiệt", "ATP và hóa năng", "Điện năng và nhiệt"], correctAnswer: 1 },
        { question: "[Nhận biết] Nước vôi trong có công thức hóa học là?", options: ["Ca CO3", "CaO", "Ca(OH)2", "CaCl2"], correctAnswer: 2 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao trong thí nghiệm tỏa nhiệt, bình chứa hạt cần phải cách nhiệt?", options: ["Để tránh ánh sáng", "Để giữ cho nhiệt lượng không bị thất thoát ra môi trường", "Để giữ độ ẩm cho hạt", "Để hạt nảy mầm nhanh hơn"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự xuất hiện của các bọt khí trong thí nghiệm với cây rong đuôi chó chứng minh điều gì?", options: ["Cây đang hô hấp", "Cây đang thực hiện quá trình quang hợp và giải phóng O2", "Cây đang hút nước", "Cây đang bị thối"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao phải để cây trong bóng tối 2-3 ngày trước khi làm thí nghiệm về tinh bột?", options: ["Để lá cây héo đi", "Để cây tiêu thụ hết tinh bột tích lũy từ trước", "Để làm yếu diệp lục", "Để cây quang hợp mạnh hơn sau đó"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao hạt đã luộc chín không làm nước vôi trong bị đục?", options: ["Vì hạt chín thải ít CO2 hơn", "Vì quá trình hô hấp đã ngừng lại, không thải CO2", "Vì hạt chín không cần oxy", "Vì nhiệt độ hạt chín quá cao"], correctAnswer: 1 },
        { question: "[Thông hiểu] Mối quan hệ giữa cường độ ánh sáng và số lượng bọt khí thoát ra ở cây rong là gì?", options: ["Ánh sáng càng mạnh, bọt khí càng ít", "Ánh sáng càng mạnh, bọt khí càng nhiều (đến một giới hạn)", "Không liên quan", "Tùy thuộc vào loại nước"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao giọt nước màu lại dịch chuyển về phía bình chứa hạt nảy mầm?", options: ["Do hạt thải nhiều CO2 tạo áp suất", "Do hạt tiêu thụ O2 làm giảm áp suất trong bình", "Do hạt hút nhiệt", "Do giọt nước quá nặng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Nếu trong thí nghiệm thải CO2, khí thoát ra không làm đục nước vôi, nguyên nhân có thể là?", options: ["Hạt đang nảy mầm rất mạnh", "Bình bị hở hoặc hạt đã chết", "Ánh sáng quá mạnh", "CO2 bị hòa tan hoàn toàn"], correctAnswer: 1 },
        { question: "[Thông hiểu] Trong thí nghiệm tinh bột, phần lá bị che giấy đen có màu gì sau khi nhúng iod?", options: ["Xanh tím", "Vàng nâu (màu của iod)", "Đỏ tươi", "Trắng xóa"], correctAnswer: 1 },
        { question: "[Thông hiểu] Thí nghiệm nào giúp phân biệt rõ nhất giữa hạt khô và hạt đang nảy mầm?", options: ["Thí nghiệm hút nước", "Thí nghiệm đo nhiệt độ tỏa ra do hô hấp", "Thí nghiệm đếm số lượng hạt", "Thí nghiệm nhuộm màu"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vai trò của CO2 trong quá trình quang hợp là?", options: ["Sản phẩm của quang hợp", "Nguyên liệu để tổng hợp chất hữu cơ", "Chất xúc tác", "Nguồn cung cấp oxy"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một bạn làm thí nghiệm quang hợp nhưng quên tẩy diệp lục lá trước khi thử iod. Kết quả sẽ như thế nào?", options: ["Lá đổi màu xanh tím rõ rệt", "Khó quan sát sự đổi màu do màu xanh của diệp lục che lấp", "Lá không bao giờ đổi màu", "Lá bị cháy đen"], correctAnswer: 1 },
        { question: "[Vận dụng] Để chứng minh quang hợp cần ánh sáng, ta nên thiết kế thí nghiệm như thế nào?", options: ["Đặt một cây trong tối hoàn toàn", "Dùng băng giấy đen che một phần lá trên cùng một cây", "Dùng hai cây khác loài", "Tưới nước khác nhau cho hai cây"], correctAnswer: 1 },
        { question: "[Vận dụng] Trong thực tế, tại sao người ta không để nhiều hoa hoặc cây xanh trong phòng ngủ kín vào ban đêm?", options: ["Vì cây thải nhiều O2 gây ngạt", "Vì ban đêm cây chỉ hô hấp, lấy O2 và thải CO2 dễ gây ngạt thở", "Vì hoa có mùi thơm quá nồng", "Vì cây tỏa nhiều nhiệt"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu muốn tăng tốc độ thoát bọt khí O2 trong thí nghiệm cây rong, bạn có thể?", options: ["Thêm một ít NaHCO3 vào nước để tăng lượng CO2", "Thanh trùng nước", "Tắt bớt đèn", "Che cốc bằng vải đen"], correctAnswer: 0 },
        { question: "[Vận dụng] Tại sao lúa mới gặt về phải phơi khô trước khi cất giữ?", options: ["Để trông đẹp hơn", "Để giảm độ ẩm, từ đó giảm cường độ hô hấp tránh làm hỏng hạt và tỏa nhiệt gây cháy", "Để diệt hết sâu mầm", "Để hạt lúa chín thêm"], correctAnswer: 1 },
        { question: "[Vận dụng] Bạn thấy nhiệt kế trong bình hạt nảy mầm tăng từ 25 lên 35 độ. Bạn có thể kết luận gì?", options: ["Hạt đã bị hỏng", "Hô hấp giải phóng năng lượng dưới dạng nhiệt", "Ánh sáng đã chiếu vào bình", "Hạt đang quang hợp mạnh"], correctAnswer: 1 },
        { question: "[Vận dụng] Khi làm thí nghiệm CO2, nếu không có nước vôi trong, bạn có thể dùng gì?", options: ["Nước muối sinh lý", "Dung dịch Ba(OH)2", "Nước cất", "Cồn"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao thí nghiệm quang hợp thải O2 thường dùng cây rong đuôi chó dưới nước?", options: ["Vì cây rong rẻ tiền", "Vì dễ quan sát bọt khí thoát ra trong môi trường lỏng", "Vì cây rong quang hợp nhanh hơn cây trên cạn", "Vì cây rong không có CO2"], correctAnswer: 1 },
        { question: "[Vận dụng] Việc giẫm lên giọt nước màu dịch chuyển có độ chính xác cao phụ thuộc vào điều gì?", options: ["Độ hở của bình", "Độ kín của hệ thống thí nghiệm", "Số lượng hạt", "Loại màu dùng"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu che toàn bộ lá cây bằng giấy đen trong 1 tuần, điều gì sẽ xảy ra?", options: ["Lá sẽ xanh hơn", "Cây sẽ vàng lá do không quang hợp được và tiêu thụ hết dự trữ", "Cây sẽ mọc cao nhanh hơn", "Không có thay đổi gì"], correctAnswer: 1 }
      ],
      trueFalse: [
        { question: "[Nhận biết] Thuốc thử iod chuyển sang màu xanh tím khi gặp tinh bột.", correctAnswer: true },
        { question: "[Nhận biết] Hô hấp chỉ xảy ra ở thực vật vào ban đêm.", correctAnswer: false },
        { question: "[Thông hiểu] Quá trình hô hấp tiêu thụ CO2 và thải O2.", correctAnswer: false },
        { question: "[Thông hiểu] Ánh sáng là điều kiện bắt buộc để xảy ra quá trình quang hợp.", correctAnswer: true },
        { question: "[Vận dụng] Hạt khô có cường độ hô hấp cao hơn hạt đang nảy mầm.", correctAnswer: false },
        { question: "[Vận dụng] Lớp diệp lục của lá cây có thể được hòa tan trong cồn nóng.", correctAnswer: true },
        { question: "[Nhận biết] CO2 làm nước vôi trong bị vẩn đục.", correctAnswer: true },
        { question: "[Thông hiểu] Que đốm bùng cháy trong thí nghiệm rong chứng minh sự thải CO2.", correctAnswer: false },
        { question: "[Vận dụng] Bình cách nhiệt giúp quan sát sự thay đổi nhiệt độ do hô hấp tốt hơn.", correctAnswer: true },
        { question: "[Thông hiểu] Toàn bộ năng lượng hô hấp đều được tích lũy trong ATP.", correctAnswer: false }
      ],
      shortAnswer: [],
      essay: []
    }
  }
];

const grade12Topics = [
  {
    id: "12-1",
    title: "Bài 1: DNA và cơ chế tái bản DNA",
    description: "Khám phá cấu trúc của DNA và cách thức thông tin di truyền được nhân bản chính xác.",
    content: "DNA (Acid Deoxyribonucleic) là phân tử mang thông tin di truyền của sinh vật. \n\n1. Cấu trúc của phân tử DNA: \n- Cấu tạo theo nguyên tắc đa phân, đơn phân là các nucleotide. Mỗi nucleotide gồm: Đạm (Base nitơ), Đường (Deoxyribose) và nhóm Phosphate. \n- 4 loại nucleotide: Adenine (A), Thymine (T), Guanine (G), Cytosine (C). \n- Cấu trúc xoắn kép: Gồm hai mạch polynucleotide song song ngược chiều (5'-3' và 3'-5'), xoắn đều quanh một trục. \n- Liên kết trong DNA: \n  + Liên kết phosphodiester giữa các nucleotide trên cùng một mạch (bền vững). \n  + Liên kết hydrogen giữa các base nitơ của hai mạch theo nguyên tắc bổ sung (A liên kết với T bằng 2 liên kết, G liên kết với C bằng 3 liên kết). \n\n2. Cơ chế tái bản DNA (Nhân đôi DNA): \n- Diễn ra tại nhân tế bào (ở sinh vật nhân thực) vào pha S của chu kỳ tế bào. \n- Nguyên tắc: Bổ sung và Bán bảo tồn (mỗi phân tử DNA con giữ lại một mạch của mẹ). \n- Các bước chính: \n  + Tháo xoắn: Enzyme helicase cắt các liên kết hydrogen. \n  + Tổng hợp mạch mới: Enzyme DNA polymerase lắp ráp các nucleotide tự do vào mạch khuôn theo chiều 5' -> 3'. Mạch 3'-5' được tổng hợp liên tục; mạch 5'-3' được tổng hợp gián đoạn thành các đoạn Okazaki. \n  + Nối đoạn: Enzyme ligase nối các đoạn Okazaki lại thành mạch hoàn chỉnh. \n- Kết quả: Từ 1 phân tử DNA ban đầu tạo ra 2 phân tử DNA con giống hệt mẹ.",
    keyPoints: [
      "DNA có cấu trúc xoắn kép, các mạch liên kết theo nguyên tắc bổ sung.",
      "Tái bản DNA đảm bảo duy trì ổn định thông tin di truyền qua các thế hệ tế bào.",
      "DNA polymerase chỉ tổng hợp mạch mới theo chiều 5'-3'.",
      "Nguyên tắc bán bảo tồn: Giữ lại một nửa thông tin cũ."
    ],
    mindMap: { id: "root-12-1", label: "DNA & Tái bản", children: [{ id: "ct1", label: "Cấu trúc DNA" }, { id: "ct2", label: "Tái bản DNA" }] },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Đơn vị cấu tạo nên phân tử DNA là gì?", options: ["Axit amin", "Nucleotide", "Glucose", "Axit béo"], correctAnswer: 1 },
        { question: "[Nhận biết] Thành phần nào sau đây không có trong cấu tạo của một nucleotide DNA?", options: ["Đường Deoxyribose", "Nhóm Phosphate", "Base nitơ", "Đường Ribose"], correctAnswer: 3 },
        { question: "[Nhận biết] Các loại base nitơ có trong cấu trúc của DNA là?", options: ["A, U, G, X", "A, T, G, X", "A, T, U, X", "A, T, G, U"], correctAnswer: 1 },
        { question: "[Nhận biết] Liên kết hóa học giữa các nucleotide trên cùng một mạch đơn DNA là?", options: ["Liên kết hydrogen", "Liên kết phosphodiester", "Liên kết peptide", "Liên kết ion"], correctAnswer: 1 },
        { question: "[Nhận biết] Mã di truyền là mã bộ mấy?", options: ["Mã bộ một", "Mã bộ hai", "Mã bộ ba", "Mã bộ bốn"], correctAnswer: 2 },
        { question: "[Nhận biết] Bộ ba nào sau đây là bộ ba mở đầu trên mRNA?", options: ["UAA", "UAG", "UGA", "AUG"], correctAnswer: 3 },
        { question: "[Nhận biết] Enzyme có vai trò tháo xoắn phân tử DNA trong quá trình nhân đôi là?", options: ["DNA polymerase", "Ligase", "Helicase", "RNA polymerase"], correctAnswer: 2 },
        { question: "[Nhận biết] Enzyme chính thực hiện quá trình tổng hợp mạch DNA mới là?", options: ["DNA polymerase", "Ligase", "Amylase", "Pepsin"], correctAnswer: 0 },
        { question: "[Nhận biết] Trong quá trình nhân đôi DNA, mạch mới luôn được tổng hợp theo chiều nào?", options: ["3' -> 5'", "5' -> 3'", "Cùng chiều tháo xoắn", "Ngược chiều tháo xoắn"], correctAnswer: 1 },
        { question: "[Nhận biết] Nguyên tắc nhân đôi DNA mà trong đó mỗi phân tử DNA con có một mạch của mẹ và một mạch mới tổng hợp gọi là?", options: ["Nguyên tắc bổ sung", "Nguyên tắc bán bảo tồn", "Nguyên tắc giữ lại", "Nguyên tắc đối song"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Đặc điểm nào của mã di truyền giúp giảm thiểu tác hại của đột biến gen thay thế nucleotide?", options: ["Tính phổ biến", "Tính đặc hiệu", "Tính thoái hóa", "Tính liên tục"], correctAnswer: 2 },
        { question: "[Thông hiểu] Tại sao trong quá trình nhân đôi DNA lại xuất hiện các đoạn Okazaki?", options: ["Do DNA polymerase chỉ tổng hợp mạch mới theo chiều 5'->3'", "Do DNA polymerase chỉ tổng hợp mạch mới theo chiều 3'->5'", "Do enzyme tháo xoắn hoạt động không liên tục", "Do thiếu hụt nucleotide tự do"], correctAnswer: 0 },
        { question: "[Thông hiểu] Vai trò của đoạn mồi (RNA mồi) trong quá trình nhân đôi DNA là gì?", options: ["Để tháo xoắn DNA", "Cung cấp đầu 3'OH tự do cho DNA polymerase", "Nối các đoạn Okazaki", "Làm khuôn mẫu cho mạch mới"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tính đặc hiệu của mã di truyền có nghĩa là?", options: ["Nhiều bộ ba cùng mã hóa cho một axit amin", "Một bộ ba chỉ mã hóa cho một loại axit amin", "Tất cả các loài đều dùng chung bảng mã di truyền", "Mã di truyền được đọc liên tục"], correctAnswer: 1 },
        { question: "[Thông hiểu] Bản chất của gen là gì?", options: ["Một phân tử protein", "Một đoạn của phân tử DNA mang thông tin mã hóa", "Một bào quan trong tế bào", "Một chuỗi axit amin"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vùng điều hòa của gen cấu trúc nằm ở vị trí nào?", options: ["Đầu 3' của mạch mã gốc", "Đầu 5' của mạch mã gốc", "Giữa gen", "Đầu 3' của mạch bổ sung"], correctAnswer: 0 },
        { question: "[Thông hiểu] Sự khác biệt cơ bản giữa nhân đôi DNA ở sinh vật nhân sơ và nhân thực là gì?", options: ["Nguyên tắc bổ sung", "Chiều tổng hợp mạch mới", "Số lượng điểm khởi đầu nhân đôi", "Loại nucleotide sử dụng"], correctAnswer: 2 },
        { question: "[Thông hiểu] Ý nghĩa quan trọng nhất của quá trình nhân đôi DNA là gì?", options: ["Tạo ra năng lượng cho tế bào", "Truyền đạt thông tin di truyền qua các thế hệ", "Giúp tế bào sinh trưởng", "Tổng hợp protein"], correctAnswer: 1 },
        { question: "[Thông hiểu] Nếu mạch gốc của gen có trình tự 3'AGX5' thì bộ ba tương ứng trên mRNA là?", options: ["5'UXG3'", "5'AGX3'", "5'UXG3'", "5'UXG3'"], correctAnswer: 0 },
        { question: "[Thông hiểu] Trong nhân đôi DNA, nguyên tắc bổ sung được thể hiện như thế nào?", options: ["A liên kết với G, T liên kết với X", "A liên kết với T, G liên kết với X", "A liên kết với X, G liên kết với T", "A liên kết với U, G liên kết với X"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một gen có chiều dài 4080 Angstrom. Tổng số nucleotide của gen đó là?", options: ["1200", "2400", "3000", "4800"], correctAnswer: 1 },
        { question: "[Vận dụng] Một gen có 3000 nucleotide, trong đó A = 600. Số liên kết hydrogen của gen là?", options: ["3600", "3900", "4200", "4500"], correctAnswer: 1 },
        { question: "[Vận dụng] Một phân tử DNA nhân đôi 3 lần liên tiếp. Số phân tử DNA con được tạo thành là?", options: ["3", "6", "8", "16"], correctAnswer: 2 },
        { question: "[Vận dụng] Một gen có 20% Adenine. Tỉ lệ phần trăm nucleotide loại Guanine của gen đó là?", options: ["20%", "30%", "40%", "80%"], correctAnswer: 1 },
        { question: "[Vận dụng] Đoạn mạch gốc của gen có trình tự 3'TAX GAT AGX 5'. Trình tự mạch bổ sung sẽ là?", options: ["5'ATG XTA TXG 3'", "5'AUG XUA UXG 3'", "3'ATG XTA TXG 5'", "5'TAX GAT AGX 3'"], correctAnswer: 0 },
        { question: "[Vận dụng] Một phân tử DNA có 2400 nucleotide nhân đôi 2 lần. Số nucleotide môi trường cung cấp là?", options: ["2400", "4800", "7200", "9600"], correctAnswer: 2 },
        { question: "[Vận dụng] Nếu một bộ ba trên mạch gốc là 3'TAG5' bị đột biến thay thế G bằng X thành 3'TAX5' thì codon tương ứng thay đổi thế nào?", options: ["5'AUX3' thành 5'AUG3'", "5'ATX3' thành 5'ATG3'", "5'UAG3' thành 5'UAX3'", "Không thay đổi"], correctAnswer: 0 },
        { question: "[Vận dụng] Một gen có 150 chu kỳ xoắn. Số liên kết phosphodiester giữa các nucleotide của gen là?", options: ["2998", "2999", "3000", "5998"], correctAnswer: 0 },
        { question: "[Vận dụng] Trong một đơn vị tái bản, có 10 đoạn Okazaki. Số đoạn mồi cần thiết cho đơn vị tái bản này là?", options: ["10", "11", "12", "20"], correctAnswer: 2 },
        { question: "[Vận dụng] Một gen nhân đôi một số lần đã sử dụng của môi trường 21000 nucleotide tự do. Biết gen có 3000 nucleotide. Số lần nhân đôi là?", options: ["2", "3", "4", "5"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] DNA có cấu trúc gồm hai mạch polynucleotide song song và cùng chiều.", correctAnswer: false },
        { question: "[Nhận biết] Mã di truyền được đọc từ một điểm xác định và không gối lên nhau.", correctAnswer: true },
        { question: "[Nhận biết] Enzyme Ligase có chức năng tháo xoắn phân tử DNA.", correctAnswer: false },
        { question: "[Nhận biết] Quá trình nhân đôi DNA diễn ra theo nguyên tắc bổ sung và bán bảo tồn.", correctAnswer: true },
        { question: "[Nhận biết] Nucleotide loại Uracil (U) là đơn phân cấu tạo nên DNA.", correctAnswer: false },
        { question: "[Nhận biết] Mạch mới luôn được kéo dài theo chiều 5' -> 3'.", correctAnswer: true },
        { question: "[Nhận biết] Gen là một đoạn DNA mang thông tin mã hóa cho một sản phẩm nhất định.", correctAnswer: true },
        { question: "[Nhận biết] Liên kết giữa A và T là liên kết hydrogen kép (2 liên kết).", correctAnswer: true },
        { question: "[Nhận biết] Quá trình nhân đôi DNA diễn ra chủ yếu trong nhân tế bào ở sinh vật nhân thực.", correctAnswer: true },
        { question: "[Nhận biết] Tất cả các bộ ba đều mã hóa cho axit amin.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tính thoái hóa của mã di truyền nghĩa là một bộ ba có thể mã hóa cho nhiều loại axit amin.", correctAnswer: false },
        { question: "[Thông hiểu] DNA polymerase chỉ có thể gắn nucleotide vào đầu 3'OH của chuỗi polynucleotide đang tổng hợp.", correctAnswer: true },
        { question: "[Thông hiểu] Mạch dẫn đầu (mạch khuôn 3'-5') được tổng hợp gián đoạn tạo thành các đoạn Okazaki.", correctAnswer: false },
        { question: "[Thông hiểu] Nguyên tắc bán bảo tồn đảm bảo thông tin di truyền được truyền đạt nguyên vẹn.", correctAnswer: true },
        { question: "[Thông hiểu] Sinh vật nhân thực có nhiều điểm khởi đầu nhân đôi trên một phân tử DNA.", correctAnswer: true },
        { question: "[Thông hiểu] Mã di truyền có tính phổ biến, nghĩa là tất cả các loài sinh vật đều dùng chung một bảng mã di truyền (trừ một vài ngoại lệ).", correctAnswer: true },
        { question: "[Thông hiểu] Vùng mã hóa của gen ở sinh vật nhân sơ có cấu trúc phân mảnh (exon và intron).", correctAnswer: false },
        { question: "[Thông hiểu] Enzyme tháo xoắn phá vỡ các liên kết phosphodiester giữa các nucleotide.", correctAnswer: false },
        { question: "[Thông hiểu] Quá trình nhân đôi DNA ở tế bào nhân sơ diễn ra nhanh hơn ở tế bào nhân thực.", correctAnswer: true },
        { question: "[Thông hiểu] Đoạn mồi trong nhân đôi DNA có bản chất là DNA.", correctAnswer: false },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một gen có 20% A thì sẽ có 30% G.", correctAnswer: true },
        { question: "[Vận dụng] Phân tử DNA nhân đôi 4 lần sẽ tạo ra 16 phân tử DNA con.", correctAnswer: true },
        { question: "[Vận dụng] Gen dài 5100 Angstrom thì có 3000 nucleotide.", correctAnswer: true },
        { question: "[Vận dụng] Nếu mạch gốc là 3'ATG5' thì codon tương ứng trên mRNA là 5'UAG3'.", correctAnswer: false },
        { question: "[Vận dụng] Một phân tử DNA có 2 mạch cũ của mẹ sau bất kỳ số lần nhân đôi nào.", correctAnswer: true },
        { question: "[Vận dụng] Đột biến thay thế một cặp A-T bằng một cặp G-X sẽ làm tăng 1 liên kết hydrogen.", correctAnswer: true },
        { question: "[Vận dụng] Số liên kết hydrogen của gen có 600A và 900G là 3900.", correctAnswer: true },
        { question: "[Vận dụng] Sau 3 lần nhân đôi, số DNA con có mạch mới hoàn toàn là 6.", correctAnswer: true },
        { question: "[Vận dụng] Một gen có 120 chu kỳ xoắn thì có 2400 nucleotide.", correctAnswer: true },
        { question: "[Vận dụng] DNA polymerase có khả năng tự khởi đầu tổng hợp mạch mới mà không cần đoạn mồi.", correctAnswer: false }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tên đầy đủ của phân tử DNA là gì?", correctAnswer: "Axit deoxyribonucleic" },
        { question: "[Nhận biết] Đơn vị cấu tạo cơ bản của DNA là gì?", correctAnswer: "Nucleotide" },
        { question: "[Nhận biết] Loại liên kết nào nối giữa các base nitơ của hai mạch DNA?", correctAnswer: "Liên kết hydrogen" },
        { question: "[Nhận biết] Bộ ba mở đầu AUG mã hóa cho axit amin nào ở sinh vật nhân thực?", correctAnswer: "Methionine" },
        { question: "[Nhận biết] Enzyme nào có nhiệm vụ nối các đoạn Okazaki lại với nhau?", correctAnswer: "Ligase" },
        { question: "[Nhận biết] Quá trình nhân đôi DNA diễn ra ở pha nào của chu kỳ tế bào?", correctAnswer: "Pha S" },
        { question: "[Nhận biết] Có bao nhiêu loại nucleotide cấu tạo nên DNA?", correctAnswer: "4" },
        { question: "[Nhận biết] Vùng nào của gen mang tín hiệu kết thúc quá trình phiên mã?", correctAnswer: "Vùng kết thúc" },
        { question: "[Nhận biết] Số liên kết hydrogen giữa cặp G-X là bao nhiêu?", correctAnswer: "3" },
        { question: "[Nhận biết] Thành phần đường trong nucleotide của DNA là gì?", correctAnswer: "Deoxyribose" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao DNA polymerase chỉ tổng hợp mạch mới theo chiều 5' -> 3'?", correctAnswer: "Do enzyme chỉ có thể gắn nucleotide vào đầu 3'OH tự do" },
        { question: "[Thông hiểu] Nêu ý nghĩa của nguyên tắc bán bảo tồn trong nhân đôi DNA.", correctAnswer: "Giúp duy trì sự ổn định của thông tin di truyền qua các thế hệ" },
        { question: "[Thông hiểu] Tại sao mã di truyền lại là mã bộ ba mà không phải bộ hai?", correctAnswer: "Vì mã bộ ba tạo ra 64 tổ hợp, đủ để mã hóa cho 20 loại axit amin" },
        { question: "[Thông hiểu] Đặc điểm nào của mã di truyền cho thấy nguồn gốc chung của sinh giới?", correctAnswer: "Tính phổ biến" },
        { question: "[Thông hiểu] Vai trò của enzyme Primase trong nhân đôi DNA là gì?", correctAnswer: "Tổng hợp đoạn mồi RNA" },
        { question: "[Thông hiểu] Thế nào là gen không phân mảnh?", correctAnswer: "Là gen có vùng mã hóa liên tục, không chứa các đoạn intron" },
        { question: "[Thông hiểu] Tại sao trên một chạc tái bản, một mạch được tổng hợp liên tục còn mạch kia gián đoạn?", correctAnswer: "Do hai mạch khuôn đối song và DNA polymerase chỉ tổng hợp theo chiều 5'-3'" },
        { question: "[Thông hiểu] Tính thoái hóa của mã di truyền là gì?", correctAnswer: "Nhiều bộ ba khác nhau cùng mã hóa cho một loại axit amin" },
        { question: "[Thông hiểu] Vùng điều hòa của gen có chức năng gì?", correctAnswer: "Mang tín hiệu khởi động và kiểm soát quá trình phiên mã" },
        { question: "[Thông hiểu] Protein SSB có vai trò gì trong quá trình nhân đôi?", correctAnswer: "Giúp căng mạch và ngăn hai mạch đơn liên kết lại với nhau" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một gen có 1200 nucleotide. Chiều dài của gen đó là bao nhiêu nanomet (nm)?", correctAnswer: "204" },
        { question: "[Vận dụng] Gen có A = 500, G = 1000. Tính tổng số liên kết hydrogen của gen.", correctAnswer: "4000" },
        { question: "[Vận dụng] Một phân tử DNA nhân đôi 4 lần. Có bao nhiêu phân tử DNA con có mạch mới hoàn toàn?", correctAnswer: "14" },
        { question: "[Vận dụng] Mạch 1 của gen có A1=100, T1=200. Tính số nucleotide loại A của cả gen.", correctAnswer: "300" },
        { question: "[Vận dụng] Một gen có 3000 nucleotide. Tính số chu kỳ xoắn của gen đó.", correctAnswer: "150" },
        { question: "[Vận dụng] Nếu một bộ ba trên mạch gốc là 3'TAX5' thì axit amin tương ứng là gì?", correctAnswer: "Methionine" },
        { question: "[Vận dụng] Gen có 2400 nucleotide. Tính số liên kết phosphodiester giữa các nucleotide.", correctAnswer: "2398" },
        { question: "[Vận dụng] Một gen nhân đôi 3 lần, môi trường cung cấp 14000 nucleotide. Tính số nucleotide của gen ban đầu.", correctAnswer: "2000" },
        { question: "[Vận dụng] Nếu đột biến thay thế 1 cặp G-X bằng 1 cặp A-T, số liên kết hydrogen thay đổi như thế nào?", correctAnswer: "Giảm 1" },
        { question: "[Vận dụng] Tính khối lượng phân tử của một gen có 3000 nucleotide (đơn vị carbon).", correctAnswer: "900000" }
      ],
      essay: [
        { question: "Phân tích mối quan hệ giữa cấu trúc của DNA và cơ chế nhân đôi của nó.", suggestedAnswer: "Cấu trúc hai mạch đối song và liên kết theo nguyên tắc bổ sung (A-T, G-X) là cơ sở cho việc sử dụng cả hai mạch làm khuôn. Liên kết hydrogen yếu giúp dễ dàng tách mạch, trong khi liên kết phosphodiester bền vững giữ cho thông tin trên mỗi mạch ổn định." }
      ]
    }
  },
  {
    id: "12-2",
    title: "Bài 2: Gene, quá trình truyền đạt thông tin di truyền và hệ gene",
    description: "Tìm hiểu về bản chất của gene và cách thức thông tin truyền từ DNA đến protein.",
    content: "Gene là đơn vị cơ bản của di truyền học, điều khiển sự phát triển của sinh vật. \n\n1. Khái niệm về Gene: \n- Gene là một đoạn DNA mang thông tin mã hóa cho một sản phẩm nhất định (chuỗi polypeptide hoặc RNA). \n- Cấu trúc gene: Gồm vùng điều hòa (khởi động), vùng mã hóa (mang thông tin amino acid) và vùng kết thúc. \n- Ở sinh vật nhân thực, vùng mã hóa thường phân mảnh (exon xen kẽ intron). \n\n2. Mã di truyền: \n- Là mật mã quy định amino acid tương ứng với các bộ ba nucleotide (codon) trên mRNA. \n- Đặc điểm: Tính bộ ba, tính phổ biến (dùng chung bảng mã), tính đặc hiệu (1 bộ ba - 1 amino acid) và tính thoái hóa (nhiều bộ ba - 1 amino acid). \n\n3. Quá trình phiên mã: \n- Là quá trình tổng hợp RNA dựa trên mạch khuôn DNA. \n- Enzyme RNA polymerase bám vào vùng điều hòa, tháo xoắn và lắp ráp các ribonucleotide (A-U, G-C). \n- Kết quả: Tạo ra mRNA, tRNA hoặc rRNA. Ở nhân thực, mRNA sơ khai phải cắt bỏ intron để thành mRNA trưởng thành. \n\n4. Quá trình dịch mã: \n- Là quá trình tổng hợp protein tại ribosome. \n- Các bộ ba trên mRNA khớp với các bộ ba đối mã (anticodon) trên tRNA mang amino acid tương ứng. \n- Kết quả: Chuỗi polypeptide được hình thành và cuộn xoắn thành protein chức năng. \n\n5. Hệ gene: \n- Là toàn bộ thông tin di truyền trong tế bào của một sinh vật. Nghiên cứu hệ gene giúp hiểu về tiến hóa và y học.",
    keyPoints: [
      "Gene là đoạn DNA mã hóa sản phẩm sinh học cụ thể.",
      "Phiên mã diễn ra trong nhân, dịch mã diễn ra ở tế bào chất.",
      "Mã di truyền có tính phổ biến và thoái hóa quan trọng.",
      "Hệ gene phản ánh đặc điểm di truyền riêng biệt của mỗi loài."
    ],
    mindMap: { id: "root-12-2", label: "Gene & Di truyền", children: [{ id: "g1", label: "Cấu trúc Gene" }, { id: "g2", label: "Phiên mã & Dịch mã" }] },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Enzyme chính tham gia vào quá trình phiên mã là?", options: ["DNA polymerase", "RNA polymerase", "Ligase", "Helicase"], correctAnswer: 1 },
        { question: "[Nhận biết] Quá trình phiên mã sử dụng mạch nào của gen làm khuôn?", options: ["Mạch có chiều 5' -> 3'", "Mạch có chiều 3' -> 5'", "Cả hai mạch", "Mạch bất kỳ"], correctAnswer: 1 },
        { question: "[Nhận biết] Loại đường có trong cấu tạo của phân tử RNA là?", options: ["Deoxyribose", "Glucose", "Ribose", "Fructose"], correctAnswer: 2 },
        { question: "[Nhận biết] Trong RNA, base nitơ nào thay thế cho Thymine (T) của DNA?", options: ["Adenine (A)", "Guanine (G)", "Cytosine (X)", "Uracil (U)"], correctAnswer: 3 },
        { question: "[Nhận biết] Nơi diễn ra quá trình dịch mã trong tế bào là?", options: ["Nhân tế bào", "Ribosome", "Ti thể", "Bộ máy Golgi"], correctAnswer: 1 },
        { question: "[Nhận biết] Bộ ba đối mã (anticodon) nằm trên phân tử nào?", options: ["mRNA", "tRNA", "rRNA", "DNA"], correctAnswer: 1 },
        { question: "[Nhận biết] Đơn phân cấu tạo nên phân tử protein là?", options: ["Nucleotide", "Axit amin", "Axit béo", "Glucose"], correctAnswer: 1 },
        { question: "[Nhận biết] Liên kết hóa học nối các axit amin trong chuỗi polypeptide là?", options: ["Liên kết hydrogen", "Liên kết phosphodiester", "Liên kết peptide", "Liên kết ion"], correctAnswer: 2 },
        { question: "[Nhận biết] Phân tử nào trực tiếp làm khuôn cho quá trình dịch mã?", options: ["DNA", "mRNA", "tRNA", "rRNA"], correctAnswer: 1 },
        { question: "[Nhận biết] Quá trình tổng hợp chuỗi polypeptide dừng lại khi ribosome tiếp xúc với?", options: ["Bộ ba mở đầu", "Bộ ba kết thúc", "Enzyme RNA polymerase", "Protein ức chế"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Chiều tổng hợp của chuỗi RNA trong quá trình phiên mã là?", options: ["3' -> 5'", "5' -> 3'", "Cùng chiều với mạch khuôn", "Ngược chiều tháo xoắn"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vai trò của tRNA trong quá trình dịch mã là gì?", options: ["Làm khuôn mẫu", "Vận chuyển axit amin và khớp bộ ba đối mã", "Cấu tạo nên ribosome", "Xúc tác phản ứng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao mã di truyền có tính thoái hóa?", options: ["Một bộ ba mã hóa cho nhiều axit amin", "Nhiều bộ ba cùng mã hóa cho một loại axit amin", "Tất cả các loài dùng chung bảng mã", "Mã di truyền đọc liên tục"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự khác biệt chính trong phiên mã ở sinh vật nhân thực so với nhân sơ là?", options: ["Nguyên tắc bổ sung", "Loại enzyme sử dụng", "Có giai đoạn cắt bỏ intron, nối exon", "Chiều tổng hợp RNA"], correctAnswer: 2 },
        { question: "[Thông hiểu] Hiện tượng nhiều ribosome cùng trượt trên một phân tử mRNA (polysome) có ý nghĩa gì?", options: ["Tăng tốc độ tổng hợp protein", "Tăng hiệu suất tổng hợp cùng một loại protein", "Tổng hợp được nhiều loại protein khác nhau", "Tiết kiệm mRNA"], correctAnswer: 1 },
        { question: "[Thông hiểu] Giai đoạn hoạt hóa axit amin trong dịch mã cần sự tham gia của?", options: ["ATP và enzyme đặc hiệu", "GTP và ribosome", "mRNA và tRNA", "DNA polymerase"], correctAnswer: 0 },
        { question: "[Thông hiểu] Các bộ ba kết thúc (UAA, UAG, UGA) có đặc điểm gì?", options: ["Mã hóa cho axit amin cuối cùng", "Không mã hóa cho axit amin nào", "Mã hóa cho methionine", "Chỉ xuất hiện ở sinh vật nhân thực"], correctAnswer: 1 },
        { question: "[Thông hiểu] Mối quan hệ giữa gen và tính trạng được thể hiện qua sơ đồ nào?", options: ["Gen -> mRNA -> Protein -> Tính trạng", "Gen -> Protein -> mRNA -> Tính trạng", "Protein -> Gen -> mRNA -> Tính trạng", "mRNA -> Gen -> Protein -> Tính trạng"], correctAnswer: 0 },
        { question: "[Thông hiểu] RNA polymerase bắt đầu phiên mã tại vị trí nào trên gen?", options: ["Vùng mã hóa", "Vùng điều hòa (vùng khởi động)", "Vùng kết thúc", "Bất kỳ vị trí nào"], correctAnswer: 1 },
        { question: "[Thông hiểu] Trong dịch mã, nguyên tắc bổ sung được thể hiện giữa?", options: ["Codon và anticodon", "Mạch khuôn và mRNA", "DNA và RNA", "Axit amin và tRNA"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một phân tử mRNA có 600 nucleotide. Số bộ ba có trên mRNA này là?", options: ["200", "300", "600", "1200"], correctAnswer: 0 },
        { question: "[Vận dụng] Một chuỗi polypeptide hoàn chỉnh có 298 axit amin. Số bộ ba trên mRNA mã hóa cho chuỗi này (kể cả bộ ba kết thúc) là?", options: ["298", "299", "300", "301"], correctAnswer: 2 },
        { question: "[Vận dụng] Mạch gốc của gen có trình tự 3' TAX GAT AGX 5'. Trình tự mRNA tương ứng là?", options: ["5' AUG XUA UXG 3'", "5' ATG XTA TXG 3'", "3' AUG XUA UXG 5'", "5' UAX GAU AGX 3'"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu bộ ba đối mã trên tRNA là 3' GUX 5' thì codon tương ứng trên mRNA là?", options: ["5' XAG 3'", "5' GUX 3'", "5' XAU 3'", "5' GAT 3'"], correctAnswer: 0 },
        { question: "[Vận dụng] Một gen dài 4080 Angstrom thực hiện phiên mã. Phân tử mRNA tạo ra có bao nhiêu nucleotide?", options: ["1200", "2400", "600", "300"], correctAnswer: 0 },
        { question: "[Vận dụng] Trong quá trình dịch mã, có 50 phân tử nước được giải phóng. Số axit amin có trong chuỗi polypeptide là?", options: ["50", "51", "52", "49"], correctAnswer: 1 },
        { question: "[Vận dụng] Một phân tử mRNA có tỉ lệ các loại nucleotide A:U:G:X = 1:2:3:4. Nếu mRNA có 1000 nucleotide, số nucleotide loại U là?", options: ["100", "200", "300", "400"], correctAnswer: 1 },
        { question: "[Vận dụng] Một gen có 3000 nucleotide. Số axit amin có trong phân tử protein hoàn chỉnh được tổng hợp từ gen này là?", options: ["498", "499", "500", "1000"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu một đột biến làm bộ ba 5' UGG 3' trên mRNA thành 5' UGA 3' thì chuỗi polypeptide sẽ?", options: ["Dài thêm", "Ngắn đi", "Không thay đổi", "Thay đổi 1 axit amin"], correctAnswer: 1 },
        { question: "[Vận dụng] Một ribosome trượt qua một phân tử mRNA mất 40 giây. Nếu mRNA có 300 bộ ba, tốc độ dịch mã của ribosome là bao nhiêu axit amin/giây?", options: ["5", "7.5", "10", "15"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Phiên mã là quá trình tổng hợp DNA từ RNA.", correctAnswer: false },
        { question: "[Nhận biết] mRNA là loại RNA duy nhất được dùng làm khuôn để dịch mã.", correctAnswer: true },
        { question: "[Nhận biết] Ribosome được cấu tạo từ rRNA và protein.", correctAnswer: true },
        { question: "[Nhận biết] Codon mở đầu AUG mã hóa cho axit amin Formyl-methionine ở vi khuẩn.", correctAnswer: true },
        { question: "[Nhận biết] Quá trình phiên mã diễn ra theo nguyên tắc bổ sung A-U, T-A, G-X, X-G.", correctAnswer: true },
        { question: "[Nhận biết] tRNA có cấu trúc mạch đơn nhưng có những đoạn xoắn kép cục bộ.", correctAnswer: true },
        { question: "[Nhận biết] Dịch mã là bước cuối cùng trong quá trình biểu hiện gen để tạo ra protein.", correctAnswer: true },
        { question: "[Nhận biết] Enzyme RNA polymerase có khả năng tự tháo xoắn DNA.", correctAnswer: true },
        { question: "[Nhận biết] Sản phẩm của quá trình dịch mã là chuỗi polynucleotide.", correctAnswer: false },
        { question: "[Nhận biết] Bộ ba kết thúc nằm ở đầu 5' của phân tử mRNA.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Ở sinh vật nhân thực, mRNA sau phiên mã phải được cắt bỏ các đoạn exon.", correctAnswer: false },
        { question: "[Thông hiểu] Mỗi phân tử tRNA có thể vận chuyển nhiều loại axit amin khác nhau.", correctAnswer: false },
        { question: "[Thông hiểu] Mã di truyền có tính đặc hiệu, nghĩa là một bộ ba chỉ mã hóa cho một loại axit amin.", correctAnswer: true },
        { question: "[Thông hiểu] Quá trình dịch mã kết thúc khi ribosome gặp bộ ba kết thúc trên mRNA.", correctAnswer: true },
        { question: "[Thông hiểu] Polysome giúp tạo ra nhiều loại protein khác nhau từ một phân tử mRNA.", correctAnswer: false },
        { question: "[Thông hiểu] Phiên mã ở sinh vật nhân sơ diễn ra đồng thời với quá trình dịch mã.", correctAnswer: true },
        { question: "[Thông hiểu] Liên kết peptide được hình thành giữa nhóm carboxyl của aa trước và nhóm amino của aa sau.", correctAnswer: true },
        { question: "[Thông hiểu] RNA polymerase di chuyển trên mạch khuôn theo chiều 3' -> 5'.", correctAnswer: true },
        { question: "[Thông hiểu] Giai đoạn kéo dài chuỗi polypeptide cần sự tham gia của các yếu tố giải phóng.", correctAnswer: false },
        { question: "[Thông hiểu] Tất cả các loại RNA đều được tổng hợp từ khuôn mẫu DNA.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu gen có 1500 cặp nucleotide thì mRNA tương ứng có 1500 nucleotide.", correctAnswer: true },
        { question: "[Vận dụng] Một bộ ba trên DNA là 3' AAA 5' thì anticodon tương ứng là 3' AAA 5'.", correctAnswer: true },
        { question: "[Vận dụng] Protein có 200 axit amin thì mRNA mã hóa nó có ít nhất 603 nucleotide.", correctAnswer: true },
        { question: "[Vận dụng] Đột biến mất 1 cặp nucleotide ở vùng mã hóa chắc chắn làm thay đổi toàn bộ các axit amin từ vị trí đột biến.", correctAnswer: true },
        { question: "[Vận dụng] Số liên kết peptide trong chuỗi polypeptide có n axit amin là n-1.", correctAnswer: true },
        { question: "[Vận dụng] Nếu mRNA có 20% U thì mạch gốc của gen có 20% A.", correctAnswer: true },
        { question: "[Vận dụng] Một phân tử mRNA có thể được dịch mã bởi nhiều ribosome cùng lúc.", correctAnswer: true },
        { question: "[Vận dụng] Sau khi dịch mã xong, axit amin mở đầu luôn bị cắt bỏ khỏi chuỗi polypeptide.", correctAnswer: true },
        { question: "[Vận dụng] Tốc độ phiên mã của RNA polymerase nhanh hơn tốc độ nhân đôi của DNA polymerase.", correctAnswer: false },
        { question: "[Vận dụng] Một gen phiên mã 5 lần sẽ tạo ra 5 phân tử mRNA có trình tự giống hệt nhau.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tên loại RNA mang thông tin di truyền từ nhân ra tế bào chất là gì?", correctAnswer: "mRNA" },
        { question: "[Nhận biết] Bộ ba đối mã trên tRNA được gọi là gì?", correctAnswer: "Anticodon" },
        { question: "[Nhận biết] Axit amin mở đầu ở sinh vật nhân thực là gì?", correctAnswer: "Methionine" },
        { question: "[Nhận biết] Enzyme nào thực hiện quá trình phiên mã?", correctAnswer: "RNA polymerase" },
        { question: "[Nhận biết] Có bao nhiêu bộ ba kết thúc trong bảng mã di truyền?", correctAnswer: "3" },
        { question: "[Nhận biết] Thành phần nào cung cấp năng lượng cho quá trình dịch mã?", correctAnswer: "ATP" },
        { question: "[Nhận biết] Cấu trúc nào là nơi diễn ra sự liên kết các axit amin?", correctAnswer: "Ribosome" },
        { question: "[Nhận biết] Loại RNA nào có hàm lượng lớn nhất trong tế bào?", correctAnswer: "rRNA" },
        { question: "[Nhận biết] Mạch khuôn của gen có chiều như thế nào?", correctAnswer: "3' -> 5'" },
        { question: "[Nhận biết] Đơn vị đo chiều dài của gen thường dùng là gì?", correctAnswer: "Angstrom" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao mRNA ở sinh vật nhân thực phải trải qua quá trình biến đổi sau phiên mã?", correctAnswer: "Để loại bỏ các đoạn không mã hóa (intron)" },
        { question: "[Thông hiểu] Nêu vai trò của rRNA.", correctAnswer: "Cấu tạo nên ribosome" },
        { question: "[Thông hiểu] Tại sao mã di truyền được đọc theo bộ ba?", correctAnswer: "Để đủ mã hóa cho 20 loại axit amin" },
        { question: "[Thông hiểu] Giải thích ý nghĩa của hiện tượng polysome.", correctAnswer: "Tăng hiệu suất tổng hợp protein" },
        { question: "[Thông hiểu] Nguyên tắc bổ sung trong phiên mã là gì?", correctAnswer: "A-U, T-A, G-X, X-G" },
        { question: "[Thông hiểu] Tại sao dịch mã lại diễn ra ở tế bào chất?", correctAnswer: "Vì đó là nơi có ribosome và các axit amin tự do" },
        { question: "[Thông hiểu] Thế nào là mã di truyền có tính phổ biến?", correctAnswer: "Các loài dùng chung một bảng mã di truyền" },
        { question: "[Thông hiểu] Vai trò của bộ ba kết thúc là gì?", correctAnswer: "Tín hiệu dừng dịch mã" },
        { question: "[Thông hiểu] Sự khác nhau về sản phẩm giữa phiên mã và nhân đôi DNA là gì?", correctAnswer: "Phiên mã tạo RNA, nhân đôi tạo DNA" },
        { question: "[Thông hiểu] Tại sao RNA polymerase không cần đoạn mồi?", correctAnswer: "Vì nó có khả năng tự khởi đầu tổng hợp mạch mới" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một gen có 900 cặp nucleotide. Tính số axit amin của chuỗi polypeptide sơ khai.", correctAnswer: "299" },
        { question: "[Vận dụng] mRNA có 1500 nucleotide. Tính chiều dài của gen tương ứng (Angstrom).", correctAnswer: "5100" },
        { question: "[Vận dụng] Nếu codon là 5' UGG 3' thì anticodon tương ứng là gì?", correctAnswer: "3' AXX 5'" },
        { question: "[Vận dụng] Một gen phiên mã 3 lần, mỗi mRNA có 5 ribosome trượt qua. Tổng số chuỗi protein tạo ra là?", correctAnswer: "15" },
        { question: "[Vận dụng] Tính số liên kết peptide trong protein hoàn chỉnh có 400 axit amin.", correctAnswer: "399" },
        { question: "[Vận dụng] Một gen có G = 600. Tính số nucleotide loại X của mRNA phiên mã từ gen này (tối đa).", correctAnswer: "600" },
        { question: "[Vận dụng] Nếu chuỗi polypeptide có khối lượng 33000 đvC, tính số axit amin (biết 1 aa = 110 đvC).", correctAnswer: "300" },
        { question: "[Vận dụng] Một mRNA có 1200 nucleotide. Tính số bộ ba đối mã tRNA đã được sử dụng để dịch mã.", correctAnswer: "399" },
        { question: "[Vận dụng] Nếu mạch gốc có 30% A, tính tỉ lệ % U trên mRNA.", correctAnswer: "30%" },
        { question: "[Vận dụng] Một gen có 2400 nucleotide. Tính số bộ ba trên mRNA.", correctAnswer: "400" }
      ],
      essay: [
        { question: "So sánh quá trình phiên mã và dịch mã về nơi diễn ra, nguyên liệu, enzyme và sản phẩm.", suggestedAnswer: "Phiên mã: Nhân (nhân thực), nucleotide (A,U,G,X), RNA polymerase, tạo RNA. Dịch mã: Tế bào chất, axit amin, ribosome, tạo chuỗi polypeptide." }
      ]
    }
  },
  {
    id: "12-3",
    title: "Bài 3: Điều hòa biểu hiện gene",
    description: "Cơ chế kiểm soát hoạt động của gene để đáp ứng nhu cầu tế bào và môi trường.",
    content: "Điều hòa biểu hiện gene đảm bảo gene chỉ hoạt động khi cần thiết, giúp tiết kiệm năng lượng. \n\n1. Khái niệm: \n- Là quá trình điều khiển lượng sản phẩm của gene (RNA hoặc protein) được tạo ra. \n- Ở sinh vật nhân sơ, điều hòa chủ yếu ở giai đoạn phiên mã. Ở sinh vật nhân thực, điều hòa phức tạp hơn (nhiều giai đoạn). \n\n2. Mô hình Operon Lac (Jacob và Monod): \n- Cấu trúc Operon: \n  + Vùng khởi động (P): Nơi RNA polymerase bám vào. \n  + Vùng vận hành (O): Vị trí protein ức chế có thể bám để ngăn cản phiên mã. \n  + Các gene cấu trúc (Z, Y, A): Mã hóa các enzyme phân giải đường lactose. \n- Gene điều hòa (R): Nằm ngoài Operon, tổng hợp protein ức chế. \n\n3. Cơ chế hoạt động: \n- Khi môi trường không có Lactose: Protein ức chế bám vào O -> RNA polymerase không phiên mã được. \n- Khi môi trường có Lactose: Lactose (chất cảm ứng) bám vào protein ức chế làm nó biến đổi hình dạng và rời khỏi O -> RNA polymerase phiên mã các gene Z, Y, A. \n\n4. Ý nghĩa: Giúp sinh vật thích nghi linh hoạt với môi trường dinh dưỡng.",
    keyPoints: [
      "Điều hòa gene giúp tế bào hoạt động hiệu quả và tiết kiệm năng lượng.",
      "Operon là cụm gene cấu trúc có cùng cơ chế điều hòa.",
      "Lactose đóng vai trò là chất cảm ứng trong mô hình Operon Lac.",
      "Ở nhân thực, điều hòa còn diễn ra ở mức NST, dịch mã và sau dịch mã."
    ],
    mindMap: { id: "root-12-3", label: "Điều hòa gene", children: [{ id: "op1", label: "Cấu trúc Operon" }, { id: "op2", label: "Cơ chế hoạt động" }] },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Operon là gì?", options: ["Một gen duy nhất", "Cụm các gen cấu trúc có chung cơ chế điều hòa", "Một bào quan trong tế bào", "Một đoạn RNA"], correctAnswer: 1 },
        { question: "[Nhận biết] Thành phần nào sau đây KHÔNG thuộc cấu trúc của Operon Lac?", options: ["Vùng vận hành (O)", "Vùng khởi động (P)", "Gen điều hòa (R)", "Các gen cấu trúc (Z, Y, A)"], correctAnswer: 2 },
        { question: "[Nhận biết] Vùng vận hành (O) là nơi bám của thành phần nào?", options: ["Enzyme RNA polymerase", "Protein ức chế", "Chất cảm ứng Lactose", "Axit amin"], correctAnswer: 1 },
        { question: "[Nhận biết] Vùng khởi động (P) là nơi bám của thành phần nào?", options: ["Enzyme RNA polymerase", "Protein ức chế", "DNA polymerase", "Ribosome"], correctAnswer: 0 },
        { question: "[Nhận biết] Các gen cấu trúc Z, Y, A trong Operon Lac mã hóa cho các loại enzyme nào?", options: ["Enzyme phân giải đường Glucose", "Enzyme phân giải đường Lactose", "Enzyme tổng hợp DNA", "Enzyme tiêu hóa protein"], correctAnswer: 1 },
        { question: "[Nhận biết] Chất cảm ứng trong mô hình Operon Lac là?", options: ["Glucose", "Lactose", "Protein ức chế", "Galactose"], correctAnswer: 1 },
        { question: "[Nhận biết] Điều hòa biểu hiện gen ở sinh vật nhân sơ chủ yếu diễn ra ở cấp độ nào?", options: ["Cấp độ phiên mã", "Cấp độ dịch mã", "Cấp độ sau dịch mã", "Cấp độ NST"], correctAnswer: 0 },
        { question: "[Nhận biết] Protein ức chế được tổng hợp bởi thành phần nào?", options: ["Gen cấu trúc Z", "Vùng vận hành O", "Gen điều hòa R", "Vùng khởi động P"], correctAnswer: 2 },
        { question: "[Nhận biết] Khi môi trường không có lactose, protein ức chế sẽ bám vào đâu?", options: ["Vùng khởi động P", "Vùng vận hành O", "Gen cấu trúc Z", "Gen điều hòa R"], correctAnswer: 1 },
        { question: "[Nhận biết] Trình tự các thành phần trong Operon Lac từ đầu 3' đến 5' trên mạch mã gốc là?", options: ["P - O - Z,Y,A", "O - P - Z,Y,A", "Z,Y,A - O - P", "R - P - O - Z,Y,A"], correctAnswer: 0 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao các gen Z, Y, A lại được xếp thành một cụm trong Operon?", options: ["Để dễ dàng nhân đôi", "Để cùng được điều hòa bởi một cơ chế duy nhất", "Để tiết kiệm không gian trên DNA", "Để tổng hợp được nhiều loại protein"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vai trò của gen điều hòa R là gì?", options: ["Trực tiếp phân giải lactose", "Tổng hợp protein ức chế để kiểm soát operon", "Khởi động quá trình phiên mã", "Mang thông tin di truyền của vi khuẩn"], correctAnswer: 1 },
        { question: "[Thông hiểu] Khi có lactose trong môi trường, tại sao Operon Lac lại hoạt động?", options: ["Lactose bám vào vùng P", "Lactose làm biến đổi cấu hình protein ức chế khiến nó rời vùng O", "Lactose kích thích RNA polymerase", "Lactose tiêu diệt gen điều hòa"], correctAnswer: 1 },
        { question: "[Thông hiểu] Ý nghĩa của việc điều hòa biểu hiện gen là gì?", options: ["Giúp tế bào luôn hoạt động tối đa", "Giúp tế bào tiết kiệm năng lượng và thích nghi với môi trường", "Để tạo ra nhiều đột biến", "Để tăng tốc độ sinh sản"], correctAnswer: 1 },
        { question: "[Thông hiểu] Nếu gen cấu trúc Z bị đột biến mất chức năng thì các gen Y và A có được phiên mã không?", options: ["Có, vì chúng chung một mRNA", "Không, vì Z đứng đầu", "Chỉ gen Y được phiên mã", "Chỉ gen A được phiên mã"], correctAnswer: 0 },
        { question: "[Thông hiểu] Nếu vùng vận hành O bị đột biến khiến protein ức chế không bám vào được thì?", options: ["Operon luôn đóng", "Operon luôn hoạt động (phiên mã liên tục)", "Operon bị phân hủy", "Gen điều hòa ngừng hoạt động"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự khác biệt cơ bản giữa điều hòa ở sinh vật nhân thực và nhân sơ là?", options: ["Nhân thực phức tạp hơn, qua nhiều cấp độ", "Nhân sơ không có điều hòa", "Nhân thực chỉ điều hòa ở phiên mã", "Nhân sơ điều hòa ở cấp độ NST"], correctAnswer: 0 },
        { question: "[Thông hiểu] Lactose đóng vai trò gì đối với protein ức chế?", options: ["Là nguyên liệu cấu tạo", "Là chất ức chế hoạt động của protein ức chế", "Là chất xúc tác", "Là nguồn năng lượng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao protein ức chế bám vào vùng O lại ngăn cản được phiên mã?", options: ["Nó làm hỏng DNA", "Nó ngăn cản RNA polymerase bám vào vùng P và di chuyển", "Nó tiêu diệt nucleotide", "Nó làm biến tính enzyme"], correctAnswer: 1 },
        { question: "[Thông hiểu] Một mRNA của Operon Lac ở vi khuẩn E. coli mang thông tin của bao nhiêu gen cấu trúc?", options: ["1 gen", "2 gen", "3 gen", "Nhiều gen tùy loại vi khuẩn"], correctAnswer: 2 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Đột biến ở gen R làm protein ức chế bị mất chức năng sẽ dẫn đến hậu quả gì?", options: ["Operon không bao giờ hoạt động", "Operon luôn hoạt động kể cả khi không có lactose", "Vi khuẩn chết ngay lập tức", "Gen cấu trúc bị mất đoạn"], correctAnswer: 1 },
        { question: "[Vận dụng] Trong môi trường có lactose, nếu vùng P bị đột biến mất chức năng thì?", options: ["Operon vẫn hoạt động bình thường", "Các gen cấu trúc không được phiên mã", "Protein ức chế bám chặt vào vùng O", "Gen điều hòa R ngừng hoạt động"], correctAnswer: 1 },
        { question: "[Vận dụng] Một Operon Lac thực hiện phiên mã 5 lần. Số phân tử mRNA được tạo ra là?", options: ["5", "15", "1", "10"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu môi trường có cả Glucose và Lactose, tại sao vi khuẩn thường ưu tiên sử dụng Glucose trước?", options: ["Glucose dễ phân giải hơn và ức chế Operon Lac", "Lactose có độc", "Vi khuẩn không có enzyme phân giải lactose", "Glucose làm hỏng protein ức chế"], correctAnswer: 0 },
        { question: "[Vận dụng] Sơ đồ nào mô tả đúng trạng thái của Operon Lac khi KHÔNG có lactose?", options: ["R -> Protein ức chế -| O", "R -> Lactose -> O", "P -> RNA polymerase -> Z,Y,A", "Lactose -| Protein ức chế"], correctAnswer: 0 },
        { question: "[Vận dụng] Một mRNA của Operon Lac có 5 ribosome cùng trượt qua. Số chuỗi polypeptide loại enzyme Z được tạo ra là?", options: ["5", "15", "1", "3"], correctAnswer: 0 },
        { question: "[Vận dụng] Đột biến ở vùng O làm tăng khả năng liên kết với protein ức chế sẽ dẫn đến?", options: ["Operon dễ mở hơn", "Operon khó mở hơn (cần nồng độ lactose cao hơn)", "Operon luôn mở", "Gen R ngừng hoạt động"], correctAnswer: 1 },
        { question: "[Vận dụng] Khi nồng độ lactose trong tế bào giảm xuống thấp, điều gì sẽ xảy ra?", options: ["Protein ức chế lại bám vào vùng O", "Gen R bị tiêu diệt", "RNA polymerase hoạt động mạnh hơn", "Gen cấu trúc nhân đôi"], correctAnswer: 0 },
        { question: "[Vận dụng] Trong công nghệ sinh học, người ta có thể dùng Operon Lac để?", options: ["Sản xuất protein mong muốn bằng cách thêm chất cảm ứng", "Tạo ra vi khuẩn khổng lồ", "Thay đổi màu sắc vi khuẩn", "Làm sạch môi trường nước"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu một đoạn DNA chứa Operon Lac được chuyển vào tế bào nhân thực, nó có hoạt động bình thường không?", options: ["Có", "Không, vì khác biệt về cơ chế điều hòa và enzyme", "Chỉ hoạt động khi có glucose", "Chỉ hoạt động trong nhân"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Gen điều hòa R là một thành phần nằm trong cấu trúc của Operon Lac.", correctAnswer: false },
        { question: "[Nhận biết] Vùng vận hành O nằm giữa vùng khởi động P và các gen cấu trúc.", correctAnswer: true },
        { question: "[Nhận biết] Lactose là chất cảm ứng trong mô hình điều hòa của Jacob và Monod.", correctAnswer: true },
        { question: "[Nhận biết] Protein ức chế do các gen cấu trúc Z, Y, A tổng hợp nên.", correctAnswer: false },
        { question: "[Nhận biết] Operon Lac là một cụm gen ở vi khuẩn E. coli.", correctAnswer: true },
        { question: "[Nhận biết] Khi có lactose, protein ức chế sẽ bám vào vùng vận hành O.", correctAnswer: false },
        { question: "[Nhận biết] RNA polymerase bám vào vùng khởi động P để bắt đầu phiên mã.", correctAnswer: true },
        { question: "[Nhận biết] Điều hòa biểu hiện gen giúp tế bào tiết kiệm năng lượng.", correctAnswer: true },
        { question: "[Nhận biết] Gen điều hòa R luôn hoạt động để tổng hợp protein ức chế.", correctAnswer: true },
        { question: "[Nhận biết] Sản phẩm của các gen Z, Y, A là các enzyme phân giải lactose.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Khi môi trường có lactose, gen điều hòa R sẽ ngừng phiên mã.", correctAnswer: false },
        { question: "[Thông hiểu] Một phân tử mRNA của Operon Lac chứa thông tin của cả 3 gen Z, Y, A.", correctAnswer: true },
        { question: "[Thông hiểu] Protein ức chế làm ngăn cản quá trình phiên mã bằng cách bám vào vùng khởi động P.", correctAnswer: false },
        { question: "[Thông hiểu] Lactose làm biến đổi cấu hình không gian của protein ức chế.", correctAnswer: true },
        { question: "[Thông hiểu] Điều hòa biểu hiện gen ở sinh vật nhân thực chỉ diễn ra ở cấp độ phiên mã.", correctAnswer: false },
        { question: "[Thông hiểu] Các gen cấu trúc trong một Operon có số lần phiên mã bằng nhau.", correctAnswer: true },
        { question: "[Thông hiểu] Nếu gen cấu trúc Z bị đột biến, gen điều hòa R cũng sẽ bị đột biến theo.", correctAnswer: false },
        { question: "[Thông hiểu] Vùng vận hành O là nơi RNA polymerase bắt đầu tổng hợp RNA.", correctAnswer: false },
        { question: "[Thông hiểu] Cơ chế điều hòa Operon Lac dựa trên sự tương tác giữa protein ức chế và vùng vận hành.", correctAnswer: true },
        { question: "[Thông hiểu] Tế bào chỉ tổng hợp enzyme phân giải lactose khi môi trường có lactose và thiếu glucose.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Đột biến ở gen Z chắc chắn làm thay đổi cấu trúc của protein ức chế.", correctAnswer: false },
        { question: "[Vận dụng] Nếu vùng O bị mất do đột biến, các gen cấu trúc sẽ luôn được phiên mã bất kể có lactose hay không.", correctAnswer: true },
        { question: "[Vận dụng] Số lần phiên mã của gen R luôn bằng số lần phiên mã của các gen Z, Y, A.", correctAnswer: false },
        { question: "[Vận dụng] Khi lactose liên kết với protein ức chế, liên kết giữa protein này và vùng O bị phá vỡ.", correctAnswer: true },
        { question: "[Vận dụng] Đột biến ở vùng P làm tăng khả năng bám của RNA polymerase sẽ làm tăng lượng enzyme tạo ra.", correctAnswer: true },
        { question: "[Vận dụng] Trong môi trường có lactose, nếu gen R bị đột biến không tạo được protein ức chế thì operon vẫn hoạt động.", correctAnswer: true },
        { question: "[Vận dụng] Một mRNA của Operon Lac có chiều dài bằng tổng chiều dài của 3 gen Z, Y, A (không tính các vùng điều hòa riêng).", correctAnswer: true },
        { question: "[Vận dụng] Nếu protein ức chế bị đột biến không thể liên kết với lactose, operon sẽ luôn đóng.", correctAnswer: true },
        { question: "[Vận dụng] Điều hòa biểu hiện gen ở người diễn ra phức tạp hơn nhiều so với ở vi khuẩn E. coli.", correctAnswer: true },
        { question: "[Vận dụng] Enzyme RNA polymerase di chuyển trên Operon từ vùng P qua O đến các gen cấu trúc.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Viết tắt của vùng khởi động trong Operon là gì?", correctAnswer: "P" },
        { question: "[Nhận biết] Tên loại vi khuẩn thường được dùng để nghiên cứu mô hình Operon Lac là gì?", correctAnswer: "E. coli" },
        { question: "[Nhận biết] Sản phẩm trực tiếp của gen điều hòa R là gì?", correctAnswer: "Protein ức chế" },
        { question: "[Nhận biết] Vùng nào trong Operon là nơi protein ức chế bám vào?", correctAnswer: "Vùng vận hành (O)" },
        { question: "[Nhận biết] Chất nào đóng vai trò là chất cảm ứng trong Operon Lac?", correctAnswer: "Lactose" },
        { question: "[Nhận biết] Có bao nhiêu gen cấu trúc trong mô hình Operon Lac của vi khuẩn E. coli?", correctAnswer: "3" },
        { question: "[Nhận biết] Ai là người đã phát hiện ra mô hình Operon Lac?", correctAnswer: "Jacob và Monod" },
        { question: "[Nhận biết] Vùng nào là nơi bám của enzyme RNA polymerase?", correctAnswer: "Vùng khởi động (P)" },
        { question: "[Nhận biết] Cấp độ điều hòa gen phổ biến nhất ở sinh vật nhân sơ là gì?", correctAnswer: "Phiên mã" },
        { question: "[Nhận biết] Tên gọi chung của cụm các gen cấu trúc có liên quan về chức năng và chung cơ chế điều hòa là gì?", correctAnswer: "Operon" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao protein ức chế không bám được vào vùng O khi có lactose?", correctAnswer: "Do lactose làm biến đổi cấu hình không gian của protein ức chế" },
        { question: "[Thông hiểu] Mục đích chính của điều hòa biểu hiện gen là gì?", correctAnswer: "Tiết kiệm năng lượng và thích nghi với môi trường" },
        { question: "[Thông hiểu] Tại sao các gen Z, Y, A lại có số lần phiên mã như nhau?", correctAnswer: "Vì chúng thuộc cùng một đơn vị phiên mã (Operon)" },
        { question: "[Thông hiểu] Gen điều hòa R có nằm trong cấu trúc Operon không?", correctAnswer: "Không" },
        { question: "[Thông hiểu] Điều gì xảy ra với Operon Lac khi tế bào đã phân giải hết lactose?", correctAnswer: "Protein ức chế lại bám vào vùng O, dừng phiên mã" },
        { question: "[Thông hiểu] Tại sao điều hòa ở sinh vật nhân thực lại phức tạp hơn nhân sơ?", correctAnswer: "Do cấu trúc DNA phức tạp (NST) và có màng nhân" },
        { question: "[Thông hiểu] Vai trò của vùng vận hành O là gì?", correctAnswer: "Kiểm soát việc bám và di chuyển của RNA polymerase" },
        { question: "[Thông hiểu] Enzyme RNA polymerase di chuyển trên mạch khuôn theo chiều nào?", correctAnswer: "3' -> 5'" },
        { question: "[Thông hiểu] Thế nào là điều hòa sau dịch mã?", correctAnswer: "Là việc làm biến đổi hoặc phân hủy protein sau khi đã được tổng hợp" },
        { question: "[Thông hiểu] Nếu gen cấu trúc Z bị đột biến thay thế nucleotide, nó có ảnh hưởng đến gen Y không?", correctAnswer: "Thường là không (trừ khi tạo bộ ba kết thúc sớm)" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu vùng O bị đột biến mất khả năng liên kết với protein ức chế, lượng enzyme tạo ra thay đổi thế nào khi không có lactose?", correctAnswer: "Tăng lên (được tổng hợp liên tục)" },
        { question: "[Vận dụng] Một Operon Lac phiên mã 10 lần, tạo ra bao nhiêu chuỗi polypeptide nếu mỗi mRNA có 1 ribosome trượt qua?", correctAnswer: "30" },
        { question: "[Vận dụng] Nếu gen R bị đột biến không tạo được mRNA, Operon Lac sẽ ở trạng thái nào?", correctAnswer: "Luôn hoạt động" },
        { question: "[Vận dụng] Tính số gen cấu trúc tối thiểu trong một Operon có 1 vùng P, 1 vùng O và tạo ra 5 loại protein khác nhau.", correctAnswer: "5" },
        { question: "[Vận dụng] Nếu nồng độ protein ức chế trong tế bào quá cao, việc mở Operon Lac sẽ khó hay dễ hơn?", correctAnswer: "Khó hơn" },
        { question: "[Vận dụng] Đột biến ở vùng P làm RNA polymerase không bám vào được sẽ dẫn đến hậu quả gì?", correctAnswer: "Operon không bao giờ hoạt động" },
        { question: "[Vận dụng] Một mRNA của Operon Lac có 2400 nucleotide. Nếu 3 gen Z, Y, A có chiều dài bằng nhau, tính số nucleotide mỗi gen (ước tính).", correctAnswer: "800" },
        { question: "[Vận dụng] Tại sao đột biến ở gen điều hòa R thường gây hậu quả rộng hơn đột biến ở gen Z?", correctAnswer: "Vì gen R điều khiển cả cụm gen, còn gen Z chỉ ảnh hưởng đến 1 enzyme" },
        { question: "[Vận dụng] Nếu thay thế vùng O của Operon Lac bằng một vùng O của Operon khác, nó còn đáp ứng với lactose không?", correctAnswer: "Không" },
        { question: "[Vận dụng] Trong môi trường có lactose, nếu ta thêm một lượng lớn protein ức chế từ bên ngoài vào, Operon sẽ thế nào?", correctAnswer: "Có thể bị đóng lại" }
      ],
      essay: [
        { question: "Trình bày cơ chế điều hòa hoạt động của Operon Lac ở vi khuẩn E. coli trong hai trường hợp: có lactose và không có lactose.", suggestedAnswer: "Không có lactose: Gen R tổng hợp protein ức chế bám vào vùng O, ngăn RNA polymerase phiên mã. Có lactose: Lactose bám vào protein ức chế làm nó biến dạng, rời vùng O, RNA polymerase tiến hành phiên mã các gen Z, Y, A." }
      ]
    }
  },
  {
    id: "12-4",
    title: "Bài 4: Đột biến gene",
    description: "Hiểu về những biến đổi trong cấu trúc gene và hệ quả của chúng đối với sinh vật.",
    content: "Đột biến gene là những biến đổi trong cấu trúc của gene, liên quan đến một hoặc một số cặp nucleotide. \n\n1. Các dạng đột biến điểm: \n- Thay thế một cặp nucleotide: Một cặp nu này được thay bằng một cặp nu khác. \n- Thêm hoặc mất một cặp nucleotide: Làm thay đổi khung đọc mã di truyền từ vị trí đột biến (dịch khung), thường gây hậu quả lớn. \n\n2. Nguyên nhân và cơ chế phát sinh: \n- Tác nhân vật lý: Tia UV, tia phóng xạ. \n- Tác nhân hóa học: 5-BU (gây thay thế A-T bằng G-X), EMS... \n- Tác nhân sinh học: Một số loại virus. \n- Sai sót ngẫu nhiên: Do enzyme DNA polymerase lắp ráp nhầm nu trong tái bản. \n\n3. Hậu quả của đột biến gene: \n- Đa số đột biến gene là trung tính hoặc có hại, vì phá vỡ sự hài hòa trong hệ gene. \n- Một số ít có lợi hoặc có ưu thế lai, giúp sinh vật thích nghi tốt hơn. \n\n4. Vai trò: \n- Tạo ra các allele mới, là nguồn nguyên liệu sơ cấp cho quá trình tiến hóa và chọn giống. \n- Là cơ sở để nghiên cứu các chức năng của gene.",
    keyPoints: [
      "Đột biến gene tạo ra các allele mới cho quần thể.",
      "Đột biến điểm là dạng phổ biến nhất.",
      "Tác nhân 5-BU gây thay thế cặp A-T thành G-X.",
      "Đột biến dịch khung thường gây hậu quả nghiêm trọng hơn thay thế."
    ],
    mindMap: { id: "root-12-4", label: "Đột biến gene", children: [{ id: "d1", label: "Dạng đột biến" }, { id: "d2", label: "Hậu quả & Vai trò" }] },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Đột biến gen là gì?", options: ["Biến đổi trong cấu trúc NST", "Biến đổi trong cấu trúc của gen", "Sự thay đổi số lượng NST", "Sự trao đổi đoạn giữa các NST"], correctAnswer: 1 },
        { question: "[Nhận biết] Đột biến điểm là dạng đột biến gen liên quan đến?", options: ["Một cặp nucleotide", "Toàn bộ gen", "Nhiều gen", "Một đoạn NST"], correctAnswer: 0 },
        { question: "[Nhận biết] Dạng đột biến nào sau đây KHÔNG phải là đột biến điểm?", options: ["Thay thế 1 cặp nucleotide", "Mất 1 cặp nucleotide", "Thêm 1 cặp nucleotide", "Đảo đoạn NST"], correctAnswer: 3 },
        { question: "[Nhận biết] Thể đột biến là?", options: ["Cá thể mang gen đột biến", "Cá thể mang gen đột biến đã biểu hiện ra kiểu hình", "Tế bào bị đột biến", "Giao tử mang gen đột biến"], correctAnswer: 1 },
        { question: "[Nhận biết] Tác nhân hóa học 5-Bromuracil (5-BU) thường gây ra dạng đột biến nào?", options: ["Thay thế cặp A-T bằng cặp G-X", "Thay thế cặp G-X bằng cặp A-T", "Mất một cặp nucleotide", "Thêm một cặp nucleotide"], correctAnswer: 0 },
        { question: "[Nhận biết] Tia tử ngoại (UV) thường làm hai base nitơ nào trên cùng một mạch liên kết với nhau?", options: ["Hai Adenine", "Hai Guanine", "Hai Thymine", "Hai Cytosine"], correctAnswer: 2 },
        { question: "[Nhận biết] Đột biến gen thường xảy ra vào thời điểm nào?", options: ["Khi NST đang đóng xoắn", "Trong quá trình nhân đôi DNA", "Trong quá trình phiên mã", "Trong quá trình dịch mã"], correctAnswer: 1 },
        { question: "[Nhận biết] Tần số đột biến gen tự nhiên thường nằm trong khoảng nào?", options: ["10^-2 đến 10^-4", "10^-4 đến 10^-6", "10^-6 đến 10^-8", "10^-8 đến 10^-10"], correctAnswer: 1 },
        { question: "[Nhận biết] Đột biến thay thế một cặp nucleotide làm thay đổi tối đa bao nhiêu axit amin trong chuỗi polypeptide?", options: ["1 axit amin", "2 axit amin", "Toàn bộ chuỗi", "Không thay đổi"], correctAnswer: 0 },
        { question: "[Nhận biết] Tác nhân đột biến nào sau đây là tác nhân sinh học?", options: ["Tia X", "Sốc nhiệt", "Virus viêm gan B", "Chất độc màu da cam"], correctAnswer: 2 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao đột biến gen là nguồn nguyên liệu sơ cấp cho quá trình tiến hóa?", options: ["Vì nó tạo ra các allele mới", "Vì nó xảy ra phổ biến", "Vì nó luôn có lợi", "Vì nó làm thay đổi cấu trúc NST"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao đột biến thay thế một cặp nucleotide thường ít gây hại hơn đột biến mất hoặc thêm một cặp?", options: ["Vì nó không làm thay đổi số lượng nucleotide", "Vì nó chỉ ảnh hưởng đến một bộ ba, không gây dịch khung mã di truyền", "Vì nó dễ bị enzyme sửa sai", "Vì nó luôn tạo ra bộ ba đồng nghĩa"], correctAnswer: 1 },
        { question: "[Thông hiểu] Hậu quả của đột biến gen phụ thuộc vào yếu tố nào?", options: ["Chỉ phụ thuộc vào dạng đột biến", "Phụ thuộc vào tổ hợp gen và điều kiện môi trường", "Chỉ phụ thuộc vào tác nhân đột biến", "Phụ thuộc vào kích thước của gen"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao đa số đột biến gen trong tự nhiên là có hại?", options: ["Vì nó phá vỡ mối quan hệ hài hòa trong kiểu gen và giữa kiểu gen với môi trường", "Vì nó làm gen bị mất chức năng", "Vì nó tiêu tốn năng lượng của tế bào", "Vì nó làm NST bị đứt gãy"], correctAnswer: 0 },
        { question: "[Thông hiểu] Đột biến tiền phôi là loại đột biến xảy ra ở?", options: ["Tế bào sinh dưỡng", "Tế bào sinh dục", "Những lần nguyên phân đầu tiên của hợp tử", "Giai đoạn giảm phân"], correctAnswer: 2 },
        { question: "[Thông hiểu] Một đột biến gen lặn ở trạng thái dị hợp (Aa) sẽ?", options: ["Biểu hiện ngay ra kiểu hình", "Không biểu hiện ra kiểu hình nhưng vẫn tồn tại trong quần thể", "Bị đào thải ngay lập tức", "Biến đổi thành gen trội"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự phát sinh đột biến gen phụ thuộc vào những yếu tố nào?", options: ["Loại tác nhân, liều lượng, cường độ và đặc điểm cấu trúc của gen", "Chỉ phụ thuộc vào môi trường", "Chỉ phụ thuộc vào tuổi thọ sinh vật", "Chỉ phụ thuộc vào loại thức ăn"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao đột biến gen có tính chất ngẫu nhiên và vô hướng?", options: ["Vì nó không phụ thuộc vào ý muốn con người", "Vì cùng một tác nhân có thể gây ra nhiều loại đột biến khác nhau", "Vì nó xảy ra ở mọi loài", "Vì nó luôn tạo ra cái mới"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vai trò của đột biến gen trong chọn giống là gì?", options: ["Tạo ra nguồn biến dị cho quá trình chọn lọc", "Làm tăng sức sống của sinh vật", "Làm sinh vật sinh sản nhanh hơn", "Thay đổi hoàn toàn loài sinh vật"], correctAnswer: 0 },
        { question: "[Thông hiểu] Đột biến gen có thể di truyền cho đời sau qua sinh sản hữu tính nếu nó xảy ra ở?", options: ["Tế bào da", "Tế bào cơ", "Tế bào sinh dục", "Tế bào thần kinh"], correctAnswer: 2 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một gen có 3000 nucleotide, bị đột biến thay thế một cặp A-T bằng một cặp G-X. Số liên kết hydrogen của gen sau đột biến sẽ?", options: ["Tăng 1", "Giảm 1", "Tăng 2", "Không đổi"], correctAnswer: 0 },
        { question: "[Vận dụng] Một gen bị đột biến mất một cặp nucleotide ở vị trí bộ ba thứ 2 trong vùng mã hóa. Hậu quả nghiêm trọng nhất là?", options: ["Thay đổi 1 axit amin", "Làm thay đổi trình tự axit amin từ vị trí đột biến về sau", "Làm gen không thể phiên mã", "Làm gen bị ngắn đi 3,4 Angstrom"], correctAnswer: 1 },
        { question: "[Vận dụng] Một gen có chiều dài 5100 Angstrom, bị đột biến thêm một cặp nucleotide. Chiều dài của gen sau đột biến là?", options: ["5100 A", "5103,4 A", "5096,6 A", "10200 A"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu một bộ ba trên mRNA là 5'UGG3' (mã hóa Trp) bị đột biến thành 5'UGA3' (bộ ba kết thúc) thì chuỗi polypeptide sẽ?", options: ["Dài thêm", "Ngắn đi", "Không thay đổi", "Thay đổi 1 axit amin"], correctAnswer: 1 },
        { question: "[Vận dụng] Một gen nhân đôi 3 lần, trong môi trường có chất 5-BU. Số gen đột biến tối đa có thể tạo ra là?", options: ["1", "2", "3", "4"], correctAnswer: 0 },
        { question: "[Vận dụng] Gen A có 600A và 900G. Gen a đột biến từ gen A có 601A và 899G. Đây là dạng đột biến gì?", options: ["Thay thế 1 cặp A-T bằng 1 cặp G-X", "Thay thế 1 cặp G-X bằng 1 cặp A-T", "Thêm 1 cặp A-T", "Mất 1 cặp G-X"], correctAnswer: 1 },
        { question: "[Vận dụng] Một đột biến điểm làm gen không thay đổi chiều dài nhưng giảm 2 liên kết hydrogen. Đó là dạng đột biến?", options: ["Thay thế 2 cặp G-X bằng 2 cặp A-T", "Thay thế 1 cặp G-X bằng 1 cặp A-T", "Mất 1 cặp A-T", "Đảo vị trí 2 cặp nucleotide"], correctAnswer: 0 },
        { question: "[Vận dụng] Bệnh hồng cầu hình liềm ở người là do đột biến thay thế một cặp nucleotide trong gen mã hóa chuỗi hemoglobin. Đây là ví dụ về?", options: ["Đột biến NST", "Đột biến gen", "Thường biến", "Đột biến đa bội"], correctAnswer: 1 },
        { question: "[Vận dụng] Một gen có 120 chu kỳ xoắn, đột biến mất 3 cặp nucleotide liên tiếp. Số nucleotide của gen sau đột biến là?", options: ["2400", "2394", "2397", "1197"], correctAnswer: 1 },
        { question: "[Vận dụng] Phân tích khả năng biểu hiện của đột biến gen trội (A -> a) và đột biến gen lặn (a -> A) trong quần thể lưỡng bội.", options: ["Đột biến trội biểu hiện ngay, đột biến lặn cần trạng thái đồng hợp", "Cả hai đều biểu hiện ngay", "Cả hai đều cần trạng thái đồng hợp", "Đột biến lặn biểu hiện ngay"], correctAnswer: 0 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Đột biến gen là những biến đổi trong cấu trúc của NST.", correctAnswer: false },
        { question: "[Nhận biết] Đột biến điểm chỉ liên quan đến một cặp nucleotide.", correctAnswer: true },
        { question: "[Nhận biết] Thay thế cặp A-T bằng cặp T-A là một dạng đột biến điểm.", correctAnswer: true },
        { question: "[Nhận biết] Tất cả các đột biến gen đều được biểu hiện ngay ra kiểu hình.", correctAnswer: false },
        { question: "[Nhận biết] Tác nhân 5-BU gây ra đột biến thay thế cặp G-X bằng cặp A-T.", correctAnswer: false },
        { question: "[Nhận biết] Đột biến gen có thể xảy ra ở cả tế bào sinh dưỡng và tế bào sinh dục.", correctAnswer: true },
        { question: "[Nhận biết] Tần số đột biến gen tự nhiên là rất thấp.", correctAnswer: true },
        { question: "[Nhận biết] Đột biến gen là nguồn nguyên liệu sơ cấp của quá trình tiến hóa.", correctAnswer: true },
        { question: "[Nhận biết] Mất một cặp nucleotide là một dạng đột biến dịch khung.", correctAnswer: true },
        { question: "[Nhận biết] Thể đột biến là cá thể mang gen đột biến.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Đột biến thay thế một cặp nucleotide luôn làm thay đổi trình tự axit amin của protein.", correctAnswer: false },
        { question: "[Thông hiểu] Đột biến gen phát sinh do sai sót ngẫu nhiên trong quá trình nhân đôi DNA.", correctAnswer: true },
        { question: "[Thông hiểu] Một gen có thể đột biến thành nhiều allele khác nhau.", correctAnswer: true },
        { question: "[Thông hiểu] Đột biến gen thường gây hại vì nó phá vỡ sự thống nhất trong kiểu gen.", correctAnswer: true },
        { question: "[Thông hiểu] Giá trị thích nghi của đột biến gen có thể thay đổi tùy vào môi trường.", correctAnswer: true },
        { question: "[Thông hiểu] Đột biến xôma (tế bào sinh dưỡng) không thể di truyền qua sinh sản hữu tính.", correctAnswer: true },
        { question: "[Thông hiểu] Đột biến gen cung cấp nguyên liệu cho quá trình chọn giống.", correctAnswer: true },
        { question: "[Thông hiểu] Tác nhân vật lý như tia X có thể gây đứt gãy DNA dẫn đến đột biến.", correctAnswer: true },
        { question: "[Thông hiểu] Đột biến gen lặn chỉ biểu hiện khi ở trạng thái đồng hợp lặn.", correctAnswer: true },
        { question: "[Thông hiểu] Quá trình phiên mã và dịch mã không bao giờ phát sinh đột biến gen.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Thay thế cặp G-X bằng cặp A-T làm giảm 1 liên kết hydrogen.", correctAnswer: true },
        { question: "[Vận dụng] Đột biến mất 3 cặp nucleotide liên tiếp làm chuỗi polypeptide ngắn đi 1 axit amin.", correctAnswer: true },
        { question: "[Vận dụng] Một gen nhân đôi 2 lần trong môi trường có 5-BU sẽ tạo ra ít nhất 1 gen đột biến.", correctAnswer: false },
        { question: "[Vận dụng] Đột biến điểm làm thay đổi chiều dài của gen.", correctAnswer: false },
        { question: "[Vận dụng] Nếu đột biến tạo ra bộ ba kết thúc ở giữa gen, protein sẽ không được tổng hợp.", correctAnswer: false },
        { question: "[Vận dụng] Đột biến thay thế nucleotide ở vị trí thứ 3 của bộ ba thường là đột biến đồng nghĩa.", correctAnswer: true },
        { question: "[Vận dụng] Số liên kết phosphodiester không thay đổi trong đột biến thay thế cặp nucleotide.", correctAnswer: true },
        { question: "[Vận dụng] Đột biến gen trội biểu hiện nhanh hơn đột biến gen lặn trong quần thể.", correctAnswer: true },
        { question: "[Vận dụng] Tác nhân UV gây đột biến bằng cách tạo liên kết giữa hai Thymine kế nhau.", correctAnswer: true },
        { question: "[Vận dụng] Đột biến gen luôn làm thay đổi kiểu hình của sinh vật.", correctAnswer: false }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tên gọi của cá thể mang gen đột biến đã biểu hiện ra kiểu hình là gì?", correctAnswer: "Thể đột biến" },
        { question: "[Nhận biết] Đột biến liên quan đến 1 cặp nucleotide gọi là gì?", correctAnswer: "Đột biến điểm" },
        { question: "[Nhận biết] Tác nhân hóa học 5-BU gây ra dạng đột biến thay thế cặp nào bằng cặp nào?", correctAnswer: "A-T bằng G-X" },
        { question: "[Nhận biết] Dạng đột biến gen nào làm thay đổi toàn bộ khung đọc mã di truyền từ vị trí đột biến?", correctAnswer: "Mất hoặc thêm cặp nucleotide" },
        { question: "[Nhận biết] Tia UV thường gây ra loại đột biến nào?", correctAnswer: "Thay thế cặp nucleotide" },
        { question: "[Nhận biết] Đột biến gen xảy ra ở tế bào sinh dưỡng gọi là gì?", correctAnswer: "Đột biến xôma" },
        { question: "[Nhận biết] Đột biến gen cung cấp nguồn nguyên liệu gì cho tiến hóa?", correctAnswer: "Nguyên liệu sơ cấp" },
        { question: "[Nhận biết] Tần số đột biến gen tự nhiên là cao hay thấp?", correctAnswer: "Thấp" },
        { question: "[Nhận biết] Có bao nhiêu dạng đột biến điểm chính?", correctAnswer: "3" },
        { question: "[Nhận biết] Đột biến gen là những biến đổi trong cấu trúc của phân tử nào?", correctAnswer: "DNA" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao đột biến thay thế thường ít gây hại hơn đột biến mất/thêm?", correctAnswer: "Vì không gây dịch khung mã di truyền" },
        { question: "[Thông hiểu] Nêu một vai trò của đột biến gen trong thực tiễn.", correctAnswer: "Cung cấp nguyên liệu cho chọn giống" },
        { question: "[Thông hiểu] Tại sao đa số đột biến gen là đột biến lặn?", correctAnswer: "Vì các gen trội thường đã qua chọn lọc và ổn định" },
        { question: "[Thông hiểu] Hậu quả của đột biến gen phụ thuộc vào những yếu tố nào?", correctAnswer: "Tổ hợp gen và môi trường" },
        { question: "[Thông hiểu] Giải thích tính vô hướng của đột biến gen.", correctAnswer: "Cùng một tác nhân có thể gây ra nhiều loại đột biến khác nhau" },
        { question: "[Thông hiểu] Thế nào là đột biến đồng nghĩa?", correctAnswer: "Đột biến thay thế nucleotide nhưng không làm thay đổi axit amin" },
        { question: "[Thông hiểu] Tại sao đột biến gen lại tạo ra các allele mới?", correctAnswer: "Vì nó làm thay đổi trình tự nucleotide của gen ban đầu" },
        { question: "[Thông hiểu] Đột biến giao tử có đặc điểm gì về di truyền?", correctAnswer: "Di truyền được cho đời sau qua sinh sản hữu tính" },
        { question: "[Thông hiểu] Tại sao đột biến gen thường xảy ra trong quá trình nhân đôi DNA?", correctAnswer: "Do sự bắt cặp nhầm các nucleotide" },
        { question: "[Thông hiểu] Nêu tác động của đột biến gen đối với sức sống của sinh vật.", correctAnswer: "Có thể có lợi, có hại hoặc trung tính" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một gen có 3000 nu, đột biến thay thế 1 cặp A-T bằng 1 cặp G-X. Tính số liên kết hydrogen thay đổi.", correctAnswer: "Tăng 1" },
        { question: "[Vận dụng] Gen đột biến ngắn hơn gen bình thường 3,4 Angstrom. Đây là dạng đột biến nào?", correctAnswer: "Mất 1 cặp nucleotide" },
        { question: "[Vận dụng] Một gen có 20% A, đột biến thay thế 1 cặp A-T bằng 1 cặp G-X có làm thay đổi tỉ lệ % các loại nu không?", correctAnswer: "Có" },
        { question: "[Vận dụng] Tính số axit amin bị thay đổi tối đa khi mất 1 cặp nucleotide ở giữa vùng mã hóa của gen có 600 nu.", correctAnswer: "100" },
        { question: "[Vận dụng] Một gen nhân đôi 3 lần, có 1 phân tử 5-BU tham gia. Sau 3 lần có bao nhiêu gen đột biến?", correctAnswer: "1" },
        { question: "[Vận dụng] Nếu một codon 5'UAA3' xuất hiện do đột biến ở giữa gen, quá trình nào sẽ bị dừng lại sớm?", correctAnswer: "Dịch mã" },
        { question: "[Vận dụng] Đột biến làm tăng 2 liên kết hydrogen nhưng không thay đổi chiều dài gen là dạng nào?", correctAnswer: "Thay thế 2 cặp A-T bằng 2 cặp G-X" },
        { question: "[Vận dụng] Một gen có 150 chu kỳ xoắn, đột biến thêm 1 cặp nucleotide. Tính số nucleotide của gen đột biến.", correctAnswer: "3002" },
        { question: "[Vận dụng] Tại sao đột biến gen ở vi khuẩn biểu hiện nhanh hơn ở sinh vật lưỡng bội?", correctAnswer: "Vì vi khuẩn có bộ gen đơn bội" },
        { question: "[Vận dụng] Một gen bị mất 3 cặp nucleotide liên tiếp. Số liên kết phosphodiester giảm đi bao nhiêu?", correctAnswer: "6" }
      ],
      essay: [
        { question: "Tại sao đột biến gen thường có hại nhưng lại là nguyên liệu quan trọng cho quá trình tiến hóa và chọn giống?", suggestedAnswer: "Có hại vì phá vỡ sự hài hòa kiểu gen đã qua chọn lọc lâu đời. Là nguyên liệu vì tạo ra các allele mới, làm phong phú vốn gen. Qua quá trình giao phối, các đột biến lặn có thể tổ hợp lại tạo ra các kiểu gen mới có lợi trong môi trường mới." }
      ]
    }
  },
  {
    id: "12-5",
    title: "Bài 5: Công nghệ gene",
    description: "Các kỹ thuật biến đổi và chuyển gene để tạo ra các sinh vật có đặc điểm mong muốn.",
    content: "Công nghệ gene là quy trình tạo ra những tế bào hoặc sinh vật có gene bị biến đổi hoặc thêm gene mới. \n\n1. Các bước trong kỹ thuật chuyển gene: \n- Bước 1: Tạo DNA tái tổ hợp: Dùng enzyme cắt (restriction enzyme) và enzyme nối (ligase) để gắn gene cần chuyển vào vector (plasmid hoặc virus). \n- Bước 2: Đưa DNA tái tổ hợp vào tế bào nhận (vi khuẩn, thực vật hoặc động vật). \n- Bước 3: Phân lập dòng tế bào chứa DNA tái tổ hợp và nhân bản chúng. \n\n2. Ứng dụng của công nghệ gene: \n- Tạo sinh vật biến đổi gene (GMO): Cây trồng kháng sâu bệnh (ngô BT), sinh vật sản xuất thuốc (cừu sản xuất protein người). \n- Sản xuất các chế phẩm sinh học: Insulin để chữa bệnh tiểu đường, hormone tăng trưởng, các loại vaccine thế hệ mới. \n- Liệu pháp gene: Thay thế các gene bị lỗi trong cơ thể người để chữa bệnh di truyền. \n\n3. An toàn sinh học: Cần kiểm soát chặt chẽ việc sử dụng sinh vật biến đổi gene để tránh ảnh hưởng tiêu cực đến hệ sinh thái và sức khỏe con người.",
    keyPoints: [
      "Kỹ thuật chuyển gene là trung tâm của công nghệ gene.",
      "Enzyme cắt giới hạn và ligase là những công cụ quan trọng.",
      "Công nghệ gene giúp sản xuất thuốc và giống cây trồng năng suất cao.",
      "GMO cần được đánh giá an toàn sinh học kỹ lưỡng."
    ],
    mindMap: { id: "root-12-5", label: "Công nghệ gene", children: [{ id: "cn1", label: "Kỹ thuật chuyển gene" }, { id: "cn2", label: "Ứng dụng GMO" }] },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Đơn vị cơ bản cấu tạo nên NST ở sinh vật nhân thực là?", options: ["Nucleotide", "Nucleosome", "Axit amin", "Sợi cơ bản"], correctAnswer: 1 },
        { question: "[Nhận biết] Thành phần hóa học chính của NST bao gồm?", options: ["DNA và RNA", "DNA và protein histone", "RNA và protein", "Lipid và polysaccharide"], correctAnswer: 1 },
        { question: "[Nhận biết] Một nucleosome gồm bao nhiêu cặp nucleotide quấn quanh khối protein histone?", options: ["146", "156", "166", "176"], correctAnswer: 0 },
        { question: "[Nhận biết] Mức xoắn 1 của NST (sợi cơ bản) có đường kính là?", options: ["11 nm", "30 nm", "300 nm", "700 nm"], correctAnswer: 0 },
        { question: "[Nhận biết] Dạng đột biến cấu trúc NST làm giảm số lượng gen trên NST là?", options: ["Lặp đoạn", "Mất đoạn", "Đảo đoạn", "Chuyển đoạn tương hỗ"], correctAnswer: 1 },
        { question: "[Nhận biết] Dạng đột biến cấu trúc NST làm tăng số lượng gen trên một NST là?", options: ["Mất đoạn", "Lặp đoạn", "Đảo đoạn", "Chuyển đoạn"], correctAnswer: 1 },
        { question: "[Nhận biết] Đột biến làm thay đổi trình tự phân bố gen nhưng không làm thay đổi số lượng gen trên NST là?", options: ["Mất đoạn", "Lặp đoạn", "Đảo đoạn", "Chuyển đoạn không tương hỗ"], correctAnswer: 2 },
        { question: "[Nhận biết] Thể lệch bội (2n+1) được gọi là?", options: ["Thể một", "Thể ba", "Thể tam bội", "Thể tứ bội"], correctAnswer: 1 },
        { question: "[Nhận biết] Thể đột biến có bộ NST là 3n được gọi là?", options: ["Thể lệch bội", "Thể tam bội", "Thể tứ bội", "Thể song nhị bội"], correctAnswer: 1 },
        { question: "[Nhận biết] Hội chứng Down ở người là do đột biến số lượng NST ở cặp số mấy?", options: ["13", "18", "21", "23"], correctAnswer: 2 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao đột biến mất đoạn thường gây hại nghiêm trọng cho sinh vật?", options: ["Làm thay đổi trình tự nucleotide", "Làm mất cân bằng hệ gen do thiếu hụt gen", "Làm NST không thể nhân đôi", "Làm tế bào không phân chia được"], correctAnswer: 1 },
        { question: "[Thông hiểu] Ý nghĩa của đột biến lặp đoạn trong quá trình tiến hóa là gì?", options: ["Tạo ra các gen mới từ các bản sao dư thừa", "Làm sinh vật khỏe mạnh hơn", "Giúp NST đóng xoắn tốt hơn", "Ngăn cản các đột biến khác"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao đột biến đảo đoạn thường ít gây hại đến sức sống của cá thể?", options: ["Vì nó làm tăng số lượng gen", "Vì nó không làm thay đổi số lượng và cấu trúc của các gen", "Vì nó làm gen hoạt động mạnh hơn", "Vì nó dễ được sửa chữa"], correctAnswer: 1 },
        { question: "[Thông hiểu] Cơ chế chính phát sinh thể lệch bội là do?", options: ["Sự không phân li của một hoặc một vài cặp NST trong phân bào", "Sự đứt gãy NST", "Sự nhân đôi NST quá nhiều lần", "Tác động của tia UV"], correctAnswer: 0 },
        { question: "[Thông hiểu] Đặc điểm thường thấy ở các thể đa bội thực vật là?", options: ["Cơ quan sinh dưỡng to, sinh trưởng mạnh, sức chống chịu tốt", "Kích thước nhỏ bé, dễ chết", "Không có khả năng quang hợp", "Chỉ sinh sản hữu tính"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao các thể đa bội lẻ (3n, 5n) thường không có khả năng sinh sản hữu tính?", options: ["Do chúng không có cơ quan sinh dục", "Do gây khó khăn cho quá trình giảm phân tạo giao tử bình thường", "Do chúng lớn quá nhanh", "Do thiếu năng lượng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự khác biệt giữa tự đa bội và dị đa bội là gì?", options: ["Tự đa bội là tăng bộ NST của cùng một loài, dị đa bội là từ hai loài khác nhau", "Tự đa bội chỉ có ở động vật", "Dị đa bội không di truyền được", "Không có sự khác biệt"], correctAnswer: 0 },
        { question: "[Thông hiểu] Vai trò của tâm động trên nhiễm sắc thể là gì?", options: ["Nơi tổng hợp protein", "Nơi đính sợi phân bào và kiểm soát sự di chuyển của NST", "Bảo vệ đầu mút NST", "Chứa thông tin di truyền chính"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao NST phải đóng xoắn cực đại ở kỳ giữa của quá trình phân bào?", options: ["Để dễ dàng nhân đôi", "Để thuận tiện cho việc phân li về hai cực tế bào mà không bị rối", "Để bảo vệ các gen", "Để tiết kiệm năng lượng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Đột biến cấu trúc NST nào có thể làm thay đổi nhóm gen liên kết?", options: ["Mất đoạn", "Lặp đoạn", "Đảo đoạn", "Chuyển đoạn giữa các NST không tương đồng"], correctAnswer: 3 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một tế bào sinh dưỡng của loài có 2n=24, bị đột biến thể một. Số lượng NST trong tế bào đó là?", options: ["23", "25", "12", "48"], correctAnswer: 0 },
        { question: "[Vận dụng] Một loài thực vật có bộ NST đơn bội n=12. Số loại thể ba (2n+1) tối đa có thể có của loài này là?", options: ["12", "24", "13", "11"], correctAnswer: 0 },
        { question: "[Vận dụng] Dạng đột biến cấu trúc NST làm cho một đoạn NST chuyển sang một NST khác không tương đồng gọi là?", options: ["Đảo đoạn", "Lặp đoạn", "Chuyển đoạn", "Mất đoạn"], correctAnswer: 2 },
        { question: "[Vận dụng] Một người có bộ NST gồm 44 NST thường và cặp giới tính XXY. Người này mắc hội chứng gì?", options: ["Down", "Turner", "Klinefelter", "Siêu nữ"], correctAnswer: 2 },
        { question: "[Vận dụng] Để tạo ra các thể đa bội ở thực vật, người ta thường sử dụng hóa chất nào để ức chế thoi phân bào?", options: ["5-BU", "Colchicine", "EMS", "NMƯ"], correctAnswer: 1 },
        { question: "[Vận dụng] Một loài thực vật có 2n=14. Số lượng NST trong tế bào sinh dưỡng của thể tam bội là?", options: ["15", "21", "28", "7"], correctAnswer: 1 },
        { question: "[Vận dụng] Dạng đột biến nào được ứng dụng để loại bỏ những gen không mong muốn ra khỏi NST?", options: ["Mất đoạn nhỏ", "Lặp đoạn lớn", "Đảo đoạn", "Chuyển đoạn tương hỗ"], correctAnswer: 0 },
        { question: "[Vận dụng] Một NST có trình tự các gen là ABCDEFG bị đột biến thành trình tự ABCDEDEFG. Đây là dạng đột biến?", options: ["Mất đoạn", "Lặp đoạn", "Đảo đoạn", "Chuyển đoạn"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu một cặp NST không phân li trong giảm phân I, các giao tử được tạo ra sẽ có bộ NST là?", options: ["n và n", "n+1 và n-1", "2n và 0", "n+1 và n"], correctAnswer: 1 },
        { question: "[Vận dụng] Phân tích hậu quả của đột biến chuyển đoạn lớn giữa các NST không tương đồng.", options: ["Thường gây chết hoặc mất khả năng sinh sản ở sinh vật", "Làm sinh vật biến đổi hoàn toàn", "Luôn có lợi cho tiến hóa", "Không gây ảnh hưởng gì"], correctAnswer: 0 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Nhiễm sắc thể chỉ có thể quan sát rõ nhất dưới kính hiển vi ở kỳ giữa của quá trình phân bào.", correctAnswer: true },
        { question: "[Nhận biết] Protein histone là thành phần cấu tạo nên nhiễm sắc thể ở sinh vật nhân thực.", correctAnswer: true },
        { question: "[Nhận biết] Đột biến cấu trúc nhiễm sắc thể gồm 4 dạng chính: mất, lặp, đảo và chuyển đoạn.", correctAnswer: true },
        { question: "[Nhận biết] Thể lệch bội là sự thay đổi số lượng NST ở tất cả các cặp trong bộ NST.", correctAnswer: false },
        { question: "[Nhận biết] Các thể đa bội lẻ thường không có hạt (như dưa hấu 3n).", correctAnswer: true },
        { question: "[Nhận biết] Mất đoạn ở đầu mút NST số 21 ở người gây hội chứng ung thư máu ác tính.", correctAnswer: true },
        { question: "[Nhận biết] Đột biến đảo đoạn làm thay đổi nhóm gen liên kết trên NST.", correctAnswer: false },
        { question: "[Nhận biết] Tâm động là vị trí nằm ở đầu mút của tất cả các nhiễm sắc thể.", correctAnswer: false },
        { question: "[Nhận biết] Mỗi nucleosome gồm 8 phân tử protein histone được quấn quanh bởi một đoạn DNA.", correctAnswer: true },
        { question: "[Nhận biết] Đột biến số lượng nhiễm sắc thể bao gồm đột biến lệch bội và đột biến đa bội.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Đột biến lặp đoạn có thể làm tăng cường hoặc giảm bớt sự biểu hiện của một tính trạng nào đó.", correctAnswer: true },
        { question: "[Thông hiểu] Đột biến cấu trúc NST phát sinh do sự đứt gãy NST hoặc sự trao đổi đoạn không cân giữa các chromatid.", correctAnswer: true },
        { question: "[Thông hiểu] Thể tự đa bội lẻ (3n, 5n) có khả năng sinh sản hữu tính bình thường như thể lưỡng bội.", correctAnswer: false },
        { question: "[Thông hiểu] Hội chứng Turner (cặp giới tính chỉ có 1 NST X) là một dạng đột biến lệch bội thể một.", correctAnswer: true },
        { question: "[Thông hiểu] Đột biến đa bội phổ biến ở động vật hơn là ở thực vật.", correctAnswer: false },
        { question: "[Thông hiểu] Chuyển đoạn không tương hỗ làm thay đổi chiều dài của cả hai nhiễm sắc thể tham gia.", correctAnswer: true },
        { question: "[Thông hiểu] Đột biến lệch bội chỉ xảy ra ở các cặp NST thường, không xảy ra ở cặp NST giới tính.", correctAnswer: false },
        { question: "[Thông hiểu] Colchicine gây đột biến đa bội bằng cách ức chế sự hình thành thoi phân bào.", correctAnswer: true },
        { question: "[Thông hiểu] Đột biến đảo đoạn góp phần tạo nên sự đa dạng giữa các quần thể trong cùng một loài.", correctAnswer: true },
        { question: "[Thông hiểu] Cấu trúc siêu hiển vi của NST giúp xếp gọn lượng DNA khổng lồ vào trong nhân tế bào nhỏ bé.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một loài có 2n=20, thể bốn (2n+2) của loài này sẽ có 22 nhiễm sắc thể.", correctAnswer: true },
        { question: "[Vận dụng] Nếu trình tự gen trên NST là ABCDE bị biến đổi thành ADCBE thì đó là đột biến đảo đoạn.", correctAnswer: true },
        { question: "[Vận dụng] Lai xa kèm theo đa bội hóa là con đường hình thành thể song nhị bội.", correctAnswer: true },
        { question: "[Vận dụng] Thể khảm đa bội phát sinh do sự không phân li của toàn bộ bộ NST trong nguyên phân của tế bào sinh dưỡng.", correctAnswer: true },
        { question: "[Vận dụng] Đột biến mất đoạn nhỏ có thể được sử dụng để xác định vị trí của gen trên NST (lập bản đồ gen).", correctAnswer: true },
        { question: "[Vận dụng] Một người có 47 nhiễm sắc thể trong tế bào chắc chắn mắc hội chứng Down.", correctAnswer: false },
        { question: "[Vận dụng] Chuyển đoạn giữa hai nhiễm sắc thể tương đồng thực chất là hiện tượng trao đổi chéo không cân.", correctAnswer: true },
        { question: "[Vận dụng] Thể đa bội có thể hình thành loài mới một cách nhanh chóng mà không cần cách li địa lí.", correctAnswer: true },
        { question: "[Vận dụng] Đột biến số lượng nhiễm sắc thể luôn làm tăng hàm lượng DNA trong tế bào.", correctAnswer: false },
        { question: "[Vận dụng] Nhiễm sắc thể giới tính chỉ chứa các gen quy định các tính trạng giới tính của cơ thể.", correctAnswer: false }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tên loại protein liên kết chặt chẽ với DNA để tạo nên cấu trúc NST là gì?", correctAnswer: "Histone" },
        { question: "[Nhận biết] Đường kính của sợi cơ bản trong cấu trúc siêu hiển vi của NST là bao nhiêu nm?", correctAnswer: "11" },
        { question: "[Nhận biết] Dạng đột biến cấu trúc nào làm tăng số lượng bản sao của một gen trên NST?", correctAnswer: "Lặp đoạn" },
        { question: "[Nhận biết] Người mắc hội chứng Down có tổng cộng bao nhiêu nhiễm sắc thể trong mỗi tế bào sinh dưỡng?", correctAnswer: "47" },
        { question: "[Nhận biết] Tên hóa chất thường dùng để gây đột biến đa bội hóa ở thực vật là gì?", correctAnswer: "Colchicine" },
        { question: "[Nhận biết] Đơn vị cấu trúc gồm 146 cặp nucleotide quấn quanh 8 phân tử histone gọi là gì?", correctAnswer: "Nucleosome" },
        { question: "[Nhận biết] Dạng đột biến cấu trúc làm mất đi một đoạn ở đầu mút hoặc giữa cánh NST gọi là gì?", correctAnswer: "Mất đoạn" },
        { question: "[Nhận biết] Thể đột biến có bộ NST thiếu đi 1 chiếc ở một cặp nào đó (2n-1) gọi là gì?", correctAnswer: "Thể một" },
        { question: "[Nhận biết] Mức xoắn có đường kính 700nm trong cấu trúc NST gọi là gì?", correctAnswer: "Chromatid" },
        { question: "[Nhận biết] Hiện tượng bộ NST tăng lên một số nguyên lần bộ đơn bội và lớn hơn 2n gọi là gì?", correctAnswer: "Đa bội" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao đột biến đảo đoạn không làm thay đổi số lượng gen trên NST?", correctAnswer: "Vì đoạn NST chỉ quay 180 độ rồi gắn lại vào vị trí cũ" },
        { question: "[Thông hiểu] Nêu hậu quả phổ biến của đột biến mất đoạn lớn đối với sinh vật.", correctAnswer: "Gây chết hoặc giảm sức sống nghiêm trọng" },
        { question: "[Thông hiểu] Cơ chế hình thành thể tự tam bội (3n) từ các giao tử là gì?", correctAnswer: "Giao tử 2n kết hợp với giao tử n" },
        { question: "[Thông hiểu] Tại sao đa bội hóa thường đi kèm với lai xa trong chọn giống?", correctAnswer: "Để tạo ra con lai có bộ NST tương đồng, giúp chúng có khả năng sinh sản" },
        { question: "[Thông hiểu] Vùng đầu mút của nhiễm sắc thể có chức năng gì?", correctAnswer: "Bảo vệ NST và ngăn các NST dính vào nhau" },
        { question: "[Thông hiểu] Giải thích tại sao lặp đoạn thường dẫn đến sự dư thừa sản phẩm của gen.", correctAnswer: "Do tăng số lượng bản sao của gen đó trên NST" },
        { question: "[Thông hiểu] Tại sao lệch bội ở NST giới tính thường ít gây hậu quả nghiêm trọng hơn ở NST thường?", correctAnswer: "Do cơ chế bất hoạt NST X hoặc NST Y chứa ít gen" },
        { question: "[Thông hiểu] Nêu ý nghĩa của đột biến cấu trúc NST đối với quá trình tiến hóa.", correctAnswer: "Góp phần cấu trúc lại hệ gen và tạo nguồn biến dị" },
        { question: "[Thông hiểu] Tại sao NST phải nhân đôi trước khi tế bào bước vào quá trình phân chia?", correctAnswer: "Để đảm bảo mỗi tế bào con nhận được bộ NST giống hệt tế bào mẹ" },
        { question: "[Thông hiểu] Thế nào là chuyển đoạn tương hỗ giữa hai nhiễm sắc thể?", correctAnswer: "Hai NST không tương đồng cùng trao đổi đoạn cho nhau" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một loài có 2n=10. Số lượng NST của thể một kép (2n-1-1) là bao nhiêu?", correctAnswer: "8" },
        { question: "[Vận dụng] Trình tự gen ABCDEFG biến đổi thành ABEDCFG. Đây là dạng đột biến nào?", correctAnswer: "Đảo đoạn" },
        { question: "[Vận dụng] Một tế bào sinh dưỡng 2n nhân đôi bộ NST nhưng không phân chia tế bào chất sẽ tạo thành tế bào gì?", correctAnswer: "Tứ bội (4n)" },
        { question: "[Vận dụng] Tính số loại thể ba kép (2n+1+1) tối đa có thể có ở một loài có 2n=8.", correctAnswer: "6" },
        { question: "[Vận dụng] Nếu gen A nằm trên đoạn bị mất của một NST, cá thể đó sẽ biểu hiện kiểu hình của gen nào trên NST tương đồng còn lại?", correctAnswer: "Gen lặn" },
        { question: "[Vận dụng] Một người có 45 NST, trong đó cặp giới tính chỉ có 1 chiếc X. Tên hội chứng này là gì?", correctAnswer: "Turner" },
        { question: "[Vận dụng] Một NST ban đầu có 10 gen, sau đột biến chỉ còn lại 8 gen. Đây là dạng đột biến gì?", correctAnswer: "Mất đoạn" },
        { question: "[Vận dụng] Lai loài A (2n=10) với loài B (2n=12). Con lai F1 có bao nhiêu nhiễm sắc thể?", correctAnswer: "11" },
        { question: "[Vận dụng] Nếu con lai F1 ở câu trên được đa bội hóa thành công, bộ NST của nó sẽ là bao nhiêu?", correctAnswer: "22" },
        { question: "[Vận dụng] Một đoạn NST chứa 3 gen bị lặp lại 2 lần. Tổng số gen trên nhiễm sắc thể đó tăng thêm bao nhiêu?", correctAnswer: "3" }
      ],
      essay: [
        { question: "Trình bày các dạng đột biến cấu trúc nhiễm sắc thể và nêu ý nghĩa của chúng trong chọn giống và tiến hóa.", suggestedAnswer: "Các dạng: Mất đoạn (loại gen xấu), lặp đoạn (tạo gen mới), đảo đoạn (tạo đa dạng), chuyển đoạn (thay đổi nhóm liên kết). Ý nghĩa: Cung cấp nguyên liệu cho tiến hóa và là công cụ trong chọn giống thực vật." }
      ]
    }
  },
  {
    id: "12-6",
    title: "Bài 6: Thực hành: Quan sát đột biến số lượng nhiễm sắc thể",
    description: "Kỹ thuật quan sát NST dưới kính hiển vi.",
    content: "Thực hành quan sát các dạng đột biến lệch bội (thể một, thể ba) và đa bội trên tiêu bản cố định hoặc tạm thời. \n\n1. Chuẩn bị: Kính hiển vi quang học, tiêu bản NST, dầu soi kính. \n\n2. Các bước tiến hành: \n- Bước 1: Quan sát dưới vật kính x10 để tìm tế bào. \n- Bước 2: Quan sát dưới vật kính x40 để nhìn rõ bộ NST. \n- Bước 3: Đếm số lượng NST và xác định dạng đột biến. \n\n3. Thu hoạch: Vẽ hình quan sát được và báo cáo kết quả.",
    keyPoints: [
      "Sử dụng vật kính x100 (vật kính dầu) để quan sát rõ nhất.",
      "Xác định dạng đột biến dựa trên số lượng NST đếm được.",
      "Kỹ năng điều chỉnh kính hiển vi là quan trọng nhất."
    ],
    mindMap: {
      id: "root-12-6",
      label: "Thực hành quan sát NST",
      children: [
        { id: "th1", label: "Chuẩn bị", children: [{ id: "th1-1", label: "Dụng cụ" }, { id: "th1-2", label: "Mẫu vật" }] },
        { id: "th2", label: "Quy trình", children: [{ id: "th2-1", label: "Tìm tế bào" }, { id: "th2-2", label: "Đếm NST" }] },
        { id: "th3", label: "Kết quả" }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Thiết bị quan trọng nhất để quan sát đột biến số lượng NST là?", options: ["Kính lúp", "Kính hiển vi quang học", "Kính thiên văn", "Thước kẹp"], correctAnswer: 1 },
        { question: "[Nhận biết] Khi bắt đầu quan sát tiêu bản, ta nên sử dụng vật kính có độ phóng đại bao nhiêu?", options: ["x10", "x40", "x100", "x1000"], correctAnswer: 0 },
        { question: "[Nhận biết] Để quan sát rõ hình thái NST, ta thường quan sát ở kỳ nào của quá trình phân bào?", options: ["Kỳ đầu", "Kỳ giữa", "Kỳ sau", "Kỳ cuối"], correctAnswer: 1 },
        { question: "[Nhận biết] Loại hóa chất nào thường được dùng để nhuộm màu NST?", options: ["Cồn 70 độ", "Phẩm nhuộm axeto-cacmin", "Nước cất", "Dầu soi"], correctAnswer: 1 },
        { question: "[Nhận biết] Khi sử dụng vật kính x100, ta cần dùng thêm chất gì để tăng độ phân giải?", options: ["Nước", "Rượu", "Dầu soi kính", "Axit"], correctAnswer: 2 },
        { question: "[Nhận biết] Mục đích của việc sử dụng ốc sơ cấp (ốc to) trên kính hiển vi là?", options: ["Điều chỉnh độ sáng", "Tìm tiêu điểm (lấy nét nhanh)", "Lấy nét tinh tế", "Thay đổi vật kính"], correctAnswer: 1 },
        { question: "[Nhận biết] Tiêu bản cố định là tiêu bản?", options: ["Đã được làm sẵn và bảo quản lâu dài", "Vừa mới làm xong, dùng ngay", "Làm từ tế bào sống", "Làm từ mô thực vật"], correctAnswer: 0 },
        { question: "[Nhận biết] Đột biến lệch bội thể ba ở cặp NST số 21 gây ra hội chứng nào?", options: ["Hội chứng Down", "Hội chứng Turner", "Hội chứng Klinefelter", "Hội chứng Edwards"], correctAnswer: 0 },
        { question: "[Nhận biết] Trong thực hành, ta thường quan sát NST ở tế bào nào của hành ta?", options: ["Tế bào lá", "Tế bào rễ (đỉnh rễ)", "Tế bào thân", "Tế bào hoa"], correctAnswer: 1 },
        { question: "[Nhận biết] Khi vẽ hình quan sát được, ta cần chú thích rõ điều gì?", options: ["Màu sắc tế bào", "Số lượng và hình dạng NST", "Tên người làm tiêu bản", "Thời gian quan sát"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao phải quan sát ở vật kính x10 trước khi chuyển sang x40?", options: ["Để bảo vệ vật kính", "Để tìm vùng có nhiều tế bào đang phân chia", "Để làm nóng kính", "Để mắt quen với ánh sáng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao đỉnh rễ hành lại là mẫu vật tốt để quan sát NST?", options: ["Vì nó dễ kiếm", "Vì có nhiều tế bào đang thực hiện quá trình nguyên phân", "Vì tế bào rễ hành rất to", "Vì rễ hành không có màu"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vai trò của việc nhuộm màu trong thực hành quan sát NST là?", options: ["Làm tế bào đẹp hơn", "Giúp NST bắt màu đậm, dễ phân biệt với các thành phần khác", "Để bảo quản tiêu bản", "Để tiêu diệt vi khuẩn"], correctAnswer: 1 },
        { question: "[Thông hiểu] Nếu đếm được trong tế bào sinh dưỡng của hành ta có 17 NST (bình thường 2n=16), ta kết luận đây là thể gì?", options: ["Thể một", "Thể ba", "Thể tam bội", "Thể tứ bội"], correctAnswer: 1 },
        { question: "[Thông hiểu] Khi quan sát dưới vật kính x40 mà hình ảnh bị mờ, ta nên điều chỉnh bộ phận nào?", options: ["Ốc sơ cấp", "Ốc vi cấp (ốc nhỏ)", "Gương phản chiếu", "Tụ quang"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao khó quan sát đột biến số lượng NST ở kỳ trung gian?", options: ["Vì NST chưa nhân đôi", "Vì NST ở dạng sợi mảnh, chưa đóng xoắn", "Vì nhân tế bào quá tối", "Vì NST đã biến mất"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự khác biệt khi quan sát thể lệch bội và thể đa bội dưới kính hiển vi là gì?", options: ["Thể lệch bội chỉ thay đổi ở 1 cặp, thể đa bội thay đổi ở tất cả các cặp", "Thể đa bội có tế bào nhỏ hơn", "Thể lệch bội không có NST", "Không thể phân biệt được"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao cần phải đậy lamen nghiêng một góc 45 độ khi làm tiêu bản tạm thời?", options: ["Để lamen không bị vỡ", "Để tránh bọt khí lọt vào tiêu bản", "Để thuốc nhuộm ngấm đều", "Để dễ quan sát"], correctAnswer: 1 },
        { question: "[Thông hiểu] Nếu nhìn thấy các NST đang phân li về hai cực tế bào, tế bào đó đang ở kỳ nào?", options: ["Kỳ đầu", "Kỳ giữa", "Kỳ sau", "Kỳ cuối"], correctAnswer: 2 },
        { question: "[Thông hiểu] Việc sử dụng dầu soi kính có tác dụng gì đối với tia sáng?", options: ["Làm lệch tia sáng", "Tăng chỉ số chiết suất, giúp ánh sáng tập trung vào vật kính x100", "Làm giảm độ sáng", "Làm mát tiêu bản"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một học sinh quan sát thấy một tế bào có 3 chiếc NST ở cặp số 21. Học sinh này đang quan sát tiêu bản của?", options: ["Người bình thường", "Người mắc hội chứng Down", "Người mắc hội chứng Turner", "Người mắc hội chứng Klinefelter"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu thị kính có độ phóng đại x10 và vật kính là x40, tổng độ phóng đại của kính hiển vi là?", options: ["x40", "x50", "x400", "x100"], correctAnswer: 2 },
        { question: "[Vận dụng] Trong quá trình soi kính, nếu hình ảnh bị lệch sang trái, muốn đưa hình ảnh vào giữa ta phải di chuyển tiêu bản sang phía nào?", options: ["Sang trái", "Sang phải", "Lên trên", "Xuống dưới"], correctAnswer: 0 },
        { question: "[Vận dụng] Khi quan sát tiêu bản rễ hành, nếu thấy tế bào có 32 NST (bình thường 2n=16), đây là thể gì?", options: ["Thể ba", "Thể tứ bội", "Thể tam bội", "Thể một"], correctAnswer: 1 },
        { question: "[Vận dụng] Một tiêu bản có ghi '2n-1'. Khi quan sát, ta mong đợi tìm thấy điều gì?", options: ["Mỗi cặp đều có 2 chiếc", "Một cặp chỉ có 1 chiếc", "Một cặp có 3 chiếc", "Tất cả các cặp đều có 3 chiếc"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu ánh sáng quá chói làm khó quan sát, ta nên xử lý như thế nào?", options: ["Thay vật kính", "Điều chỉnh chắn sáng (màn chắn) hoặc hạ tụ quang", "Tắt kính hiển vi", "Lau tiêu bản"], correctAnswer: 1 },
        { question: "[Vận dụng] Khi làm tiêu bản tạm thời, nếu cho quá nhiều thuốc nhuộm sẽ dẫn đến?", options: ["NST đẹp hơn", "Tiêu bản quá đậm, khó quan sát các chi tiết bên trong", "Tế bào bị nổ", "Kính hiển vi bị hỏng"], correctAnswer: 1 },
        { question: "[Vận dụng] Để phân biệt thể tam bội (3n) và thể ba (2n+1) trên tiêu bản, ta cần làm gì?", options: ["Chỉ cần nhìn kích thước tế bào", "Đếm số lượng NST ở tất cả các cặp", "Nhìn màu sắc NST", "Không cần làm gì"], correctAnswer: 1 },
        { question: "[Vận dụng] Một tế bào đang ở kỳ sau của nguyên phân có 32 chromatid. Bộ NST lưỡng bội của loài này là?", options: ["2n=32", "2n=16", "2n=8", "2n=64"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao khi quan sát tiêu bản cố định, ta không cần thực hiện bước nhuộm màu?", options: ["Vì tiêu bản đã được nhuộm màu sẵn trong quá trình chế tạo", "Vì tiêu bản cố định không cần màu", "Vì màu sẽ làm hỏng tiêu bản", "Vì tiêu bản cố định làm từ tế bào chết"], correctAnswer: 0 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Kính hiển vi quang học có thể giúp ta quan sát được cấu trúc siêu hiển vi (nucleosome) của NST.", correctAnswer: false },
        { question: "[Nhận biết] Vật kính x100 thường được gọi là vật kính dầu.", correctAnswer: true },
        { question: "[Nhận biết] Phẩm nhuộm axeto-cacmin làm NST có màu đỏ hoặc hồng.", correctAnswer: true },
        { question: "[Nhận biết] Đỉnh rễ hành là mẫu vật phù hợp để quan sát quá trình giảm phân.", correctAnswer: false },
        { question: "[Nhận biết] Ốc vi cấp được dùng để điều chỉnh tiêu điểm một cách tinh tế.", correctAnswer: true },
        { question: "[Nhận biết] Khi đếm NST, ta nên chọn những tế bào mà NST đang phân tán đều, không chồng lấp.", correctAnswer: true },
        { question: "[Nhận biết] Thể đa bội thường có kích thước tế bào lớn hơn thể lưỡng bội.", correctAnswer: true },
        { question: "[Nhận biết] Gương phản chiếu dùng để tập trung ánh sáng vào tiêu bản.", correctAnswer: true },
        { question: "[Nhận biết] Tiêu bản tạm thời có thể bảo quản và sử dụng trong nhiều năm.", correctAnswer: false },
        { question: "[Nhận biết] Việc quan sát NST giúp chẩn đoán một số bệnh di truyền ở người.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Khi chuyển từ vật kính x10 sang x40, trường nhìn của kính hiển vi sẽ rộng hơn.", correctAnswer: false },
        { question: "[Thông hiểu] Độ phân giải của kính hiển vi tăng lên khi ta sử dụng dầu soi với vật kính x100.", correctAnswer: true },
        { question: "[Thông hiểu] Các tế bào ở đỉnh rễ hành đều đang ở cùng một kỳ của quá trình nguyên phân.", correctAnswer: false },
        { question: "[Thông hiểu] Đột biến lệch bội thể một (2n-1) có số lượng NST lẻ nếu bộ NST lưỡng bội là số chẵn.", correctAnswer: true },
        { question: "[Thông hiểu] Ta có thể quan sát thấy thoi phân bào rõ nét dưới kính hiển vi quang học thông thường mà không cần nhuộm.", correctAnswer: false },
        { question: "[Thông hiểu] Việc ép nhẹ lên lamen khi làm tiêu bản giúp các tế bào dàn mỏng, dễ quan sát.", correctAnswer: true },
        { question: "[Thông hiểu] Thể tam bội (3n) có số lượng NST gấp 1,5 lần so với thể lưỡng bội (2n).", correctAnswer: true },
        { question: "[Thông hiểu] Kính hiển vi điện tử có độ phóng đại lớn hơn nhiều so với kính hiển vi quang học.", correctAnswer: true },
        { question: "[Thông hiểu] Khi quan sát tiêu bản, nếu thấy nhân tế bào còn nguyên vẹn thì tế bào đó đang ở kỳ trung gian.", correctAnswer: true },
        { question: "[Thông hiểu] Đột biến cấu trúc NST (như mất đoạn nhỏ) rất dễ quan sát dưới kính hiển vi quang học.", correctAnswer: false },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu một loài có 2n=14, thể ba của loài này sẽ có 15 nhiễm sắc thể.", correctAnswer: true },
        { question: "[Vận dụng] Để quan sát đột biến đa bội ở thực vật, ta có thể xử lý mẫu vật bằng Colchicine trước khi làm tiêu bản.", correctAnswer: true },
        { question: "[Vận dụng] Khi soi kính, nếu thấy một vật lạ màu đen, to, tròn và có viền đậm thì đó thường là bọt khí.", correctAnswer: true },
        { question: "[Vận dụng] Tổng độ phóng đại x1000 là đủ để nhìn thấy từng gen riêng lẻ trên NST.", correctAnswer: false },
        { question: "[Vận dụng] Nếu tiêu bản bị bẩn, ta nên dùng giấy nhám để lau sạch vật kính.", correctAnswer: false },
        { question: "[Vận dụng] Việc hạ tụ quang giúp tăng độ tương phản khi quan sát các mẫu vật trong suốt.", correctAnswer: true },
        { question: "[Vận dụng] Một tế bào có 4n NST đang ở kỳ sau nguyên phân sẽ có 8n chromatid.", correctAnswer: false },
        { question: "[Vận dụng] Quan sát tiêu bản tế bào máu ngoại vi là cách phổ biến để lập bộ nhiễm sắc thể (Karyotype) ở người.", correctAnswer: true },
        { question: "[Vận dụng] Đột biến lệch bội chỉ có thể phát hiện được nếu ta đếm chính xác số lượng NST.", correctAnswer: true },
        { question: "[Vận dụng] Kỹ năng sử dụng kính hiển vi thành thạo là yêu cầu bắt buộc đối với các nhà di truyền học.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tên bộ phận dùng để đặt tiêu bản lên khi quan sát là gì?", correctAnswer: "Bàn kính" },
        { question: "[Nhận biết] Vật kính có độ phóng đại lớn nhất trên kính hiển vi quang học thông thường là bao nhiêu?", correctAnswer: "x100" },
        { question: "[Nhận biết] Tên loại thuốc nhuộm phổ biến nhất để nhuộm NST là gì?", correctAnswer: "Axeto-cacmin" },
        { question: "[Nhận biết] Bộ phận nào của kính hiển vi dùng để điều chỉnh lượng ánh sáng đi qua tiêu bản?", correctAnswer: "Màn chắn (hoặc Tụ quang)" },
        { question: "[Nhận biết] Kỳ nào của nguyên phân là tốt nhất để đếm số lượng NST?", correctAnswer: "Kỳ giữa" },
        { question: "[Nhận biết] Tên gọi của tấm kính mỏng dùng để đậy lên mẫu vật trên tiêu bản là gì?", correctAnswer: "Lamen" },
        { question: "[Nhận biết] Khi dùng vật kính x100, ta phải nhỏ một giọt gì lên tiêu bản?", correctAnswer: "Dầu soi" },
        { question: "[Nhận biết] Đột biến số lượng NST ở cặp 21 gây ra hội chứng gì?", correctAnswer: "Down" },
        { question: "[Nhận biết] Tên gọi của tấm kính dày dùng để chứa mẫu vật là gì?", correctAnswer: "Lam kính" },
        { question: "[Nhận biết] Bộ phận nào dùng để lấy nét tinh tế sau khi đã tìm thấy hình ảnh?", correctAnswer: "Ốc vi cấp" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao cần phải dùng dầu soi khi sử dụng vật kính x100?", correctAnswer: "Để tránh khúc xạ ánh sáng, tăng độ phân giải" },
        { question: "[Thông hiểu] Nêu ý nghĩa của việc quan sát NST ở kỳ giữa.", correctAnswer: "Vì lúc này NST đóng xoắn cực đại, có hình dạng đặc trưng nhất" },
        { question: "[Thông hiểu] Tại sao phải ép nhẹ lamen khi làm tiêu bản rễ hành?", correctAnswer: "Để các tế bào tách rời và dàn mỏng thành một lớp" },
        { question: "[Thông hiểu] Làm thế nào để phân biệt bọt khí và tế bào trên tiêu bản?", correctAnswer: "Bọt khí thường tròn, có viền đen đậm và không có cấu trúc bên trong" },
        { question: "[Thông hiểu] Tại sao phải bắt đầu quan sát từ vật kính nhỏ nhất?", correctAnswer: "Để dễ dàng tìm thấy vùng mẫu vật và định vị tế bào" },
        { question: "[Thông hiểu] Vai trò của gương phản chiếu (hoặc đèn) trên kính hiển vi là gì?", correctAnswer: "Cung cấp nguồn sáng để quan sát mẫu vật" },
        { question: "[Thông hiểu] Tại sao tiêu bản cố định lại dễ quan sát hơn tiêu bản tự làm?", correctAnswer: "Vì đã được xử lý chuyên nghiệp, nhuộm màu chuẩn và lát cắt mỏng" },
        { question: "[Thông hiểu] Nêu cách bảo quản kính hiển vi sau khi sử dụng vật kính dầu.", correctAnswer: "Lau sạch dầu trên vật kính bằng giấy lau kính chuyên dụng và cồn" },
        { question: "[Thông hiểu] Tại sao đột biến đa bội thường làm tế bào to hơn?", correctAnswer: "Do hàm lượng DNA tăng lên, kéo theo sự tăng kích thước nhân và tế bào" },
        { question: "[Thông hiểu] Làm thế nào để xác định một tế bào đang ở kỳ sau của nguyên phân?", correctAnswer: "Thấy các chromatid tách nhau ra và di chuyển về hai cực" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu thị kính x15 và vật kính x40, tổng độ phóng đại là bao nhiêu?", correctAnswer: "600" },
        { question: "[Vận dụng] Một loài có 2n=24. Thể ba của loài này có bao nhiêu NST?", correctAnswer: "25" },
        { question: "[Vận dụng] Khi soi kính, nếu muốn di chuyển hình ảnh sang phải, ta phải đẩy tiêu bản sang phía nào?", correctAnswer: "Sang trái" },
        { question: "[Vận dụng] Nếu quan sát thấy 24 NST ở tế bào rễ hành (2n=16), đây là thể đột biến gì?", correctAnswer: "Tam bội (3n)" },
        { question: "[Vận dụng] Một học sinh quên nhỏ dầu soi khi dùng vật kính x100. Hình ảnh sẽ như thế nào?", correctAnswer: "Mờ, không rõ nét" },
        { question: "[Vận dụng] Tính số lượng NST trong tế bào sinh dưỡng của người mắc hội chứng Klinefelter (XXY).", correctAnswer: "47" },
        { question: "[Vận dụng] Nếu một tế bào có 4 cặp NST, thể một của nó có bao nhiêu chiếc NST?", correctAnswer: "7" },
        { question: "[Vận dụng] Tại sao khi quan sát tiêu bản rễ hành, ta thấy các tế bào có hình dạng khác nhau?", correctAnswer: "Do chúng đang ở các kỳ khác nhau của chu kỳ tế bào" },
        { question: "[Vận dụng] Nếu vật kính bị dính bẩn, ta nên dùng gì để lau?", correctAnswer: "Giấy lau kính chuyên dụng" },
        { question: "[Vận dụng] Một tế bào có 2n=8, đang ở kỳ giữa nguyên phân. Có bao nhiêu chromatid?", correctAnswer: "16" }
      ],
      essay: [
        { question: "Mô tả các bước tiến hành và những lưu ý quan trọng khi quan sát tiêu bản đột biến số lượng nhiễm sắc thể dưới kính hiển vi quang học.", suggestedAnswer: "Các bước: Đặt tiêu bản -> Soi x10 tìm vùng mẫu -> Soi x40 quan sát chi tiết -> Soi x100 (dùng dầu) nếu cần. Lưu ý: Điều chỉnh ánh sáng phù hợp, sử dụng ốc vi cấp để lấy nét, không để vật kính chạm vào tiêu bản." }
      ]
    }
  },
  {
    id: "12-7",
    title: "Bài 7: Cấu trúc và chức năng của nhiễm sắc thể",
    description: "Khám phá hình thái và cấu tạo siêu hiển vi của vật chất di truyền ở cấp độ tế bào.",
    content: "Nhiễm sắc thể (NST) là cấu trúc mang gene của tế bào, được cấu tạo từ DNA và protein. \n\n1. Hình thái nhiễm sắc thể: \n- Mỗi loài có bộ NST đặc trưng về số lượng, hình dạng và kích thước. \n- Trạng thái: NST đơn (1 chromatid) và NST kép (2 chromatid dính nhau ở tâm động). \n\n2. Cấu trúc siêu hiển vi của NST nhân thực: \n- Đơn vị cơ bản là Nucleosome: Gồm 8 phân tử protein histone được quấn quanh bởi 146 cặp nucleotide DNA (xoắn 1,75 vòng). \n- Các cấp độ xoắn: \n  + Sợi cơ bản (đường kính 11nm). \n  + Sợi chất nhiễm sắc (đường kính 30nm). \n  + Sợi siêu xoắn (đường kính 300nm). \n  + Chromatid (đường kính 700nm). \n- Ý nghĩa của cấu trúc xoắn: Thu gọn chiều dài DNA khổng lồ vào nhân tế bào và giúp bảo vệ, phân li chính xác vật chất di truyền. \n\n3. Phân loại NST: \n- NST thường: Tồn tại thành từng cặp tương đồng giống nhau ở cả hai giới. \n- NST giới tính: Khác nhau ở hai giới (Vd: XX ở nữ, XY ở nam), mang gene quy định giới tính và các tính trạng thường. \n\n4. Chức năng: Lưu trữ, bảo quản và truyền đạt thông tin di truyền.",
    keyPoints: [
      "Nucleosome là đơn vị cấu trúc nhỏ nhất của nhiễm sắc thể.",
      "Cấu trúc xoắn nhiều cấp giúp DNA thu nhỏ hàng nghìn lần chiều dài.",
      "Tâm động là vị trí liên kết với thoi phân bào trong quá trình phân chia.",
      "NST là cơ sở tế bào học của các quy luật di truyền."
    ],
    mindMap: {
      id: "root-12-7",
      label: "Nhiễm sắc thể",
      children: [
        { id: "cs1", label: "Cấu tạo hóa học", children: [{ id: "cs1-1", label: "DNA" }, { id: "cs1-2", label: "Protein Histone" }] },
        { id: "cs2", label: "Cấp độ xoắn", children: [{ id: "cs2-1", label: "Nucleosome" }, { id: "cs2-2", label: "Sợi cơ bản/siêu xoắn" }] },
        { id: "cs3", label: "Chức năng" }
      ]
    },
    quizzes: {
      multipleChoice: [
        { question: "[Nhận biết] Đơn vị cơ bản cấu tạo nên nhiễm sắc thể ở sinh vật nhân thực là gì?", options: ["Nucleotide", "Nucleosome", "Axit amin", "Gene"], correctAnswer: 1 },
        { question: "[Nhận biết] Một nucleosome được cấu tạo từ bao nhiêu phân tử protein histone?", options: ["4", "6", "8", "10"], correctAnswer: 2 },
        { question: "[Nhận biết] Đường kính của sợi cơ bản là bao nhiêu?", options: ["11nm", "30nm", "300nm", "700nm"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao DNA phải đóng xoắn tạo thành nhiễm sắc thể?", options: ["Để nhân đôi nhanh hơn", "Để dễ dàng di chuyển và phân li trong phân bào", "Để tiết kiệm protein", "Để thay đổi thông tin di truyền"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu một nucleosome có 146 cặp base quấn quanh, thì 10 nucleosome sẽ chứa khoảng bao nhiêu nucleotide?", options: ["1460", "2920", "730", "5840"], correctAnswer: 1 }
      ],
      trueFalse: [
        { question: "[Nhận biết] Nhiễm sắc thể chỉ có ở sinh vật nhân sơ.", correctAnswer: false },
        { question: "[Thông hiểu] Tâm động là nơi duy nhất trên NST không chứa DNA.", correctAnswer: false }
      ],
      shortAnswer: [
        { question: "Nêu tên thành phần protein chính cấu tạo nên NST.", correctAnswer: "Histone" }
      ],
      essay: [
        { question: "Trình bày các cấp độ cấu trúc siêu hiển vi của nhiễm sắc thể và ý nghĩa của việc đóng xoắn NST.", suggestedAnswer: "Các cấp độ: Nucleosome -> Sợi cơ bản (11nm) -> Sợi chất nhiễm sắc (30nm) -> Siêu xoắn (300nm) -> Chromatid (700nm). Ý nghĩa: Thu gọn DNA vào nhân, bảo vệ DNA và giúp phân li đồng đều qua các thế hệ tế bào." }
      ]
    }
  },
  {
    id: "12-8",
    title: "Bài 8: Quy luật phân li độc lập của Mendel",
    description: "Sự di truyền của nhiều cặp tính trạng.",
    content: "Mendel mở rộng nghiên cứu sang việc lai các dòng đậu Hà Lan khác nhau về hai hoặc nhiều cặp tính trạng tương phản. \n\n1. Thí nghiệm: Lai hai dòng thuần chủng khác nhau về hai cặp tính trạng: Hạt vàng, trơn x Hạt xanh, nhăn. F1 thu được 100% hạt vàng, trơn. F2 phân li theo tỉ lệ 9 vàng, trơn : 3 vàng, nhăn : 3 xanh, trơn : 1 xanh, nhăn. \n\n2. Nội dung quy luật: Các cặp nhân tố di truyền (allele) phân li độc lập với nhau trong quá trình hình thành giao tử. \n\n3. Cơ sở tế bào học: Sự phân li độc lập và tổ hợp tự do của các cặp nhiễm sắc thể tương đồng trong giảm phân dẫn đến sự phân li độc lập và tổ hợp tự do của các cặp allele. \n\n4. Ý nghĩa: Giải thích sự xuất hiện của biến dị tổ hợp, làm phong phú thêm sự đa dạng của sinh giới.",
    keyPoints: [
      "Tỉ lệ kiểu hình F2 là (3:1)^n (với n là số cặp tính trạng).",
      "Biến dị tổ hợp là sự tổ hợp lại các tính trạng của bố mẹ.",
      "Điều kiện: Các cặp gene phải nằm trên các cặp NST tương đồng khác nhau."
    ],
    mindMap: {
      id: "root-12-8",
      label: "Phân li độc lập",
      children: [
        { id: "pldl1", label: "Thí nghiệm", children: [{ id: "pldl1-1", label: "Lai 2 cặp tính trạng" }, { id: "pldl1-2", label: "Tỉ lệ 9:3:3:1" }] },
        { id: "pldl2", label: "Nội dung", children: [{ id: "pldl2-1", label: "Phân li độc lập allele" }, { id: "pldl2-2", label: "Tổ hợp tự do giao tử" }] },
        { id: "pldl3", label: "Biến dị tổ hợp" }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Phép lai hai cặp tính trạng của Mendel ở F2 thu được tỉ lệ kiểu hình là?", options: ["3:1", "1:2:1", "9:3:3:1", "1:1:1:1"], correctAnswer: 2 },
        { question: "[Nhận biết] Theo quy luật phân li độc lập, cơ thể có kiểu gen AaBb sẽ tạo ra bao nhiêu loại giao tử?", options: ["1", "2", "3", "4"], correctAnswer: 3 },
        { question: "[Nhận biết] Biến dị tổ hợp là gì?", options: ["Sự thay đổi cấu trúc gene", "Sự tổ hợp lại các tính trạng của bố mẹ ở đời con", "Sự thay đổi số lượng NST", "Sự xuất hiện tính trạng mới chưa có ở bố mẹ"], correctAnswer: 1 },
        { question: "[Nhận biết] Điều kiện quan trọng nhất để các gene phân li độc lập là?", options: ["Gene trội phải trội hoàn toàn", "Các cặp gene nằm trên các cặp NST khác nhau", "Số lượng cá thể lai phải lớn", "Quá trình giảm phân không có đột biến"], correctAnswer: 1 },
        { question: "[Nhận biết] Công thức tính số loại kiểu hình ở F2 (trội hoàn toàn) là?", options: ["2^n", "3^n", "4^n", "2n"], correctAnswer: 0 },
        { question: "[Nhận biết] Công thức tính số loại kiểu gen ở F2 là?", options: ["2^n", "3^n", "4^n", "2n"], correctAnswer: 1 },
        { question: "[Nhận biết] Tỉ lệ kiểu hình của phép lai phân tích cá thể dị hợp hai cặp gene (AaBb x aabb) là?", options: ["1:1:1:1", "9:3:3:1", "3:1", "1:2:1"], correctAnswer: 0 },
        { question: "[Nhận biết] Trong quy luật phân li độc lập, tỉ lệ mỗi loại giao tử của cơ thể AaBb là?", options: ["50% : 50%", "25% : 25% : 25% : 25%", "75% : 25%", "100%"], correctAnswer: 1 },
        { question: "[Nhận biết] Mendel phát hiện ra quy luật phân li độc lập dựa trên thí nghiệm ở?", options: ["Một cặp tính trạng", "Hai cặp tính trạng trở lên", "Lai phân tích", "Tự thụ phấn"], correctAnswer: 1 },
        { question: "[Nhận biết] Sự phân li độc lập của các NST diễn ra ở kỳ nào của giảm phân?", options: ["Kỳ đầu I", "Kỳ giữa I", "Kỳ sau I", "Kỳ cuối II"], correctAnswer: 2 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao tỉ lệ 9:3:3:1 lại bằng (3:1) x (3:1)?", options: ["Vì các cặp tính trạng di truyền độc lập", "Vì các gene tương tác với nhau", "Vì gene trội lấn át hoàn toàn gene lặn", "Do sự kết hợp ngẫu nhiên của các giao tử"], correctAnswer: 0 },
        { question: "[Thông hiểu] Cơ sở tế bào học của quy luật phân li độc lập là?", options: ["Sự nhân đôi của NST", "Sự phân li độc lập và tổ hợp tự do của các cặp NST tương đồng", "Sự trao đổi chéo giữa các NST", "Sự tiếp hợp của các NST"], correctAnswer: 1 },
        { question: "[Thông hiểu] Ý nghĩa thực tiễn của quy luật phân li độc lập là gì?", options: ["Tạo ra dòng thuần chủng nhanh chóng", "Giải thích nguồn gốc của biến dị tổ hợp trong tự nhiên và chọn giống", "Dự đoán chính xác 100% kiểu hình đời con", "Hạn chế sự xuất hiện của các tính trạng xấu"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao biến dị tổ hợp lại phong phú ở các loài sinh sản hữu tính?", options: ["Do đột biến gene xảy ra nhiều", "Do sự phân li độc lập và tổ hợp tự do của các gene trong giảm phân và thụ tinh", "Do tác động của môi trường", "Do quá trình nguyên phân"], correctAnswer: 1 },
        { question: "[Thông hiểu] Một cơ thể dị hợp n cặp gene nằm trên n cặp NST khác nhau sẽ tạo ra bao nhiêu loại giao tử?", options: ["2n", "n^2", "2^n", "3^n"], correctAnswer: 2 },
        { question: "[Thông hiểu] Nếu các gene nằm trên cùng một cặp NST thì chúng có phân li độc lập không?", options: ["Có", "Không", "Chỉ khi có hoán vị gene", "Tùy vào môi trường"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tỉ lệ kiểu hình 9:3:3:1 cho thấy điều gì về mối quan hệ giữa các gene?", options: ["Chúng nằm trên cùng một NST", "Chúng không ảnh hưởng đến sự phân li của nhau", "Chúng tương tác bổ sung", "Chúng ức chế lẫn nhau"], correctAnswer: 1 },
        { question: "[Thông hiểu] Trong phép lai AaBb x AaBb, tỉ lệ cá thể có kiểu gen đồng hợp lặn về cả hai cặp gene là?", options: ["1/4", "1/8", "1/16", "9/16"], correctAnswer: 2 },
        { question: "[Thông hiểu] Biến dị tổ hợp có ý nghĩa gì đối với tiến hóa?", options: ["Làm giảm sự đa dạng", "Cung cấp nguyên liệu thứ cấp cho quá trình chọn lọc tự nhiên", "Làm thay đổi tần số allele", "Gây ra các bệnh di truyền"], correctAnswer: 1 },
        { question: "[Thông hiểu] Phép lai nào sau đây tạo ra nhiều biến dị tổ hợp nhất?", options: ["AA x aa", "Aa x Aa", "AaBb x AaBb", "AaBb x aabb"], correctAnswer: 2 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Cho phép lai AaBb x AaBb. Xác suất thu được kiểu gen AABB ở đời con là?", options: ["1/4", "1/16", "9/16", "1/8"], correctAnswer: 1 },
        { question: "[Vận dụng] Một cơ thể có kiểu gen AaBbCcDd giảm phân bình thường sẽ tạo ra bao nhiêu loại giao tử?", options: ["4", "8", "16", "32"], correctAnswer: 2 },
        { question: "[Vận dụng] Cho phép lai AaBb x Aabb. Tỉ lệ kiểu hình mang cả hai tính trạng trội ở đời con là?", options: ["9/16", "3/8", "1/4", "1/2"], correctAnswer: 1 },
        { question: "[Vận dụng] Trong phép lai AaBb x AaBb, tỉ lệ kiểu hình mang ít nhất một tính trạng lặn là?", options: ["1/16", "7/16", "9/16", "3/16"], correctAnswer: 1 },
        { question: "[Vận dụng] Cho phép lai AaBbCc x AaBbCc. Tỉ lệ kiểu gen aabbcc ở đời con là?", options: ["1/16", "1/32", "1/64", "1/8"], correctAnswer: 2 },
        { question: "[Vận dụng] Một phép lai giữa hai cá thể thu được tỉ lệ kiểu hình 3:3:1:1. Kiểu gen của bố mẹ có thể là?", options: ["AaBb x AaBb", "AaBb x Aabb", "AaBb x aabb", "Aabb x aaBb"], correctAnswer: 1 },
        { question: "[Vận dụng] Ở một loài thực vật, A-cao, a-thấp; B-đỏ, b-trắng. Cho cây AaBb tự thụ phấn, tỉ lệ cây cao, hoa trắng ở F1 là?", options: ["18.75%", "56.25%", "6.25%", "25%"], correctAnswer: 0 },
        { question: "[Vận dụng] Xác suất thu được cá thể có kiểu gen AaBb từ phép lai AaBb x AaBb là?", options: ["1/4", "1/8", "1/16", "1/2"], correctAnswer: 0 },
        { question: "[Vận dụng] Cho phép lai AaBbCc x aabbcc. Số loại kiểu hình tối đa thu được ở đời con là?", options: ["4", "6", "8", "16"], correctAnswer: 2 },
        { question: "[Vận dụng] Một quần thể có tỉ lệ kiểu hình 9:3:3:1. Nếu lấy ngẫu nhiên một cá thể mang hai tính trạng trội, xác suất nó có kiểu gen đồng hợp là?", options: ["1/16", "1/9", "1/4", "1/3"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Quy luật phân li độc lập chỉ áp dụng cho các gene nằm trên các cặp NST khác nhau.", correctAnswer: true },
        { question: "[Nhận biết] Cơ thể AaBb tạo ra 4 loại giao tử với tỉ lệ bằng nhau (25%).", correctAnswer: true },
        { question: "[Nhận biết] Tỉ lệ kiểu hình 9:3:3:1 là đặc trưng của phép lai một cặp tính trạng.", correctAnswer: false },
        { question: "[Nhận biết] Biến dị tổ hợp là sự kết hợp lại các tính trạng vốn có của bố mẹ.", correctAnswer: true },
        { question: "[Nhận biết] Mendel đã sử dụng phương pháp phân tích các thế hệ lai để tìm ra quy luật.", correctAnswer: true },
        { question: "[Nhận biết] Số loại giao tử của một cơ thể được tính bằng công thức 3^n.", correctAnswer: false },
        { question: "[Nhận biết] Trong giảm phân, các cặp NST tương đồng phân li độc lập với nhau.", correctAnswer: true },
        { question: "[Nhận biết] Phép lai phân tích AaBb x aabb cho tỉ lệ 1:1:1:1.", correctAnswer: true },
        { question: "[Nhận biết] Quy luật phân li độc lập làm giảm sự đa dạng của sinh giới.", correctAnswer: false },
        { question: "[Nhận biết] Mỗi giao tử chỉ chứa một allele của mỗi cặp gene.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tỉ lệ (3:1)^n chỉ đúng khi các cặp gene di truyền độc lập và trội hoàn toàn.", correctAnswer: true },
        { question: "[Thông hiểu] Sự phân li độc lập của các gene xảy ra trong quá trình thụ tinh.", correctAnswer: false },
        { question: "[Thông hiểu] Biến dị tổ hợp là nguồn nguyên liệu quan trọng cho chọn giống và tiến hóa.", correctAnswer: true },
        { question: "[Thông hiểu] Các gene nằm trên cùng một NST luôn phân li độc lập với nhau.", correctAnswer: false },
        { question: "[Thông hiểu] Quy luật phân li độc lập giải thích tại sao con cái lại có những đặc điểm khác bố mẹ.", correctAnswer: true },
        { question: "[Thông hiểu] Tỉ lệ 9:3:3:1 thực chất là tích của hai tỉ lệ (3:1) và (3:1).", correctAnswer: true },
        { question: "[Thông hiểu] Mendel là người đầu tiên đưa toán xác suất vào nghiên cứu sinh học.", correctAnswer: true },
        { question: "[Thông hiểu] Nếu không có sự phân li độc lập của NST thì sẽ không có quy luật của Mendel.", correctAnswer: true },
        { question: "[Thông hiểu] Kiểu gen AaBbCc sẽ tạo ra 6 loại giao tử.", correctAnswer: false },
        { question: "[Thông hiểu] Biến dị tổ hợp chỉ xuất hiện ở các loài sinh sản vô tính.", correctAnswer: false },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Xác suất thu được kiểu gen aabb từ phép lai AaBb x AaBb là 6.25%.", correctAnswer: true },
        { question: "[Vận dụng] Phép lai AaBb x Aabb sẽ cho 6 loại kiểu gen ở đời con.", correctAnswer: true },
        { question: "[Vận dụng] Tỉ lệ kiểu hình trội về cả hai tính trạng từ phép lai AaBb x Aabb là 3/8.", correctAnswer: true },
        { question: "[Vận dụng] Trong phép lai 3 cặp tính trạng AaBbCc x AaBbCc, số loại kiểu hình ở F2 là 8.", correctAnswer: true },
        { question: "[Vận dụng] Phép lai AaBb x AaBb cho tỉ lệ kiểu gen đồng hợp về cả hai cặp là 1/4.", correctAnswer: true },
        { question: "[Vận dụng] Biến dị tổ hợp ở F2 chiếm tỉ lệ 6/16 trong phép lai hai cặp tính trạng của Mendel.", correctAnswer: true },
        { question: "[Vận dụng] Một cơ thể dị hợp 4 cặp gene phân li độc lập sẽ tạo ra 16 loại giao tử.", correctAnswer: true },
        { question: "[Vận dụng] Phép lai AaBb x aabb được gọi là phép lai phân tích hai cặp tính trạng.", correctAnswer: true },
        { question: "[Vận dụng] Tỉ lệ kiểu hình 1:1:1:1 ở đời con chứng tỏ bố mẹ có kiểu gen AaBb x aabb.", correctAnswer: true },
        { question: "[Vận dụng] Quy luật phân li độc lập không còn đúng nếu các gene nằm quá gần nhau trên cùng một NST.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tỉ lệ kiểu hình F2 trong phép lai hai cặp tính trạng của Mendel là gì?", correctAnswer: "9:3:3:1" },
        { question: "[Nhận biết] Cơ thể có kiểu gen AaBb tạo ra bao nhiêu loại giao tử?", correctAnswer: "4" },
        { question: "[Nhận biết] Tên quy luật di truyền áp dụng cho nhiều cặp tính trạng nằm trên các NST khác nhau là gì?", correctAnswer: "Phân li độc lập" },
        { question: "[Nhận biết] Công thức tính số loại giao tử của cơ thể dị hợp n cặp gene là gì?", correctAnswer: "2^n" },
        { question: "[Nhận biết] Hiện tượng tổ hợp lại các tính trạng của bố mẹ ở đời con gọi là gì?", correctAnswer: "Biến dị tổ hợp" },
        { question: "[Nhận biết] Tỉ lệ kiểu hình của phép lai phân tích AaBb x aabb là gì?", correctAnswer: "1:1:1:1" },
        { question: "[Nhận biết] Có bao nhiêu loại kiểu gen ở F2 trong phép lai hai cặp tính trạng?", correctAnswer: "9" },
        { question: "[Nhận biết] Có bao nhiêu loại kiểu hình ở F2 trong phép lai hai cặp tính trạng (trội hoàn toàn)?", correctAnswer: "4" },
        { question: "[Nhận biết] Kỳ nào của giảm phân diễn ra sự phân li độc lập của các cặp NST?", correctAnswer: "Kỳ sau I" },
        { question: "[Nhận biết] Mendel đã sử dụng đối tượng nào để tìm ra quy luật phân li độc lập?", correctAnswer: "Đậu Hà Lan" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Điều kiện cơ bản để các gene phân li độc lập là gì?", correctAnswer: "Nằm trên các cặp NST khác nhau" },
        { question: "[Thông hiểu] Tại sao F1 trong thí nghiệm của Mendel lại đồng tính?", correctAnswer: "Do bố mẹ thuần chủng và tính trội hoàn toàn" },
        { question: "[Thông hiểu] Tỉ lệ 9:3:3:1 là tích của hai tỉ lệ nào?", correctAnswer: "(3:1) và (3:1)" },
        { question: "[Thông hiểu] Mỗi giao tử chứa bao nhiêu allele của một cặp gene?", correctAnswer: "1" },
        { question: "[Thông hiểu] Ý nghĩa lớn nhất của quy luật phân li độc lập là gì?", correctAnswer: "Tạo ra nguồn biến dị tổ hợp phong phú" },
        { question: "[Thông hiểu] Thế nào là biến dị tổ hợp?", correctAnswer: "Sự tổ hợp lại các tính trạng của bố mẹ" },
        { question: "[Thông hiểu] Tại sao quy luật phân li độc lập lại làm tăng tính đa dạng?", correctAnswer: "Do tạo ra nhiều tổ hợp gene mới" },
        { question: "[Thông hiểu] Cơ sở tế bào học của quy luật này dựa trên quá trình nào?", correctAnswer: "Giảm phân" },
        { question: "[Thông hiểu] Một cơ thể dị hợp về 2 cặp gene gọi là gì?", correctAnswer: "Dị hợp tử kép" },
        { question: "[Thông hiểu] Sự kết hợp ngẫu nhiên của các giao tử trong thụ tinh có vai trò gì?", correctAnswer: "Tạo ra các kiểu gen và kiểu hình ở đời con" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Xác suất thu được kiểu gen AABB từ phép lai AaBb x AaBb là bao nhiêu?", correctAnswer: "1/16" },
        { question: "[Vận dụng] Cơ thể AaBbCcDd tạo ra bao nhiêu loại giao tử?", correctAnswer: "16" },
        { question: "[Vận dụng] Tỉ lệ kiểu hình trội về cả hai tính trạng của phép lai AaBb x Aabb là bao nhiêu?", correctAnswer: "3/8" },
        { question: "[Vận dụng] Xác suất thu được kiểu gen aabbcc từ phép lai AaBbCc x AaBbCc là bao nhiêu?", correctAnswer: "1/64" },
        { question: "[Vận dụng] Có bao nhiêu loại kiểu gen thu được từ phép lai AaBb x Aabb?", correctAnswer: "6" },
        { question: "[Vận dụng] Tỉ lệ kiểu hình mang ít nhất một tính trạng lặn ở F2 (9:3:3:1) là bao nhiêu?", correctAnswer: "7/16" },
        { question: "[Vận dụng] Nếu F2 thu được tỉ lệ 9:3:3:1, kiểu gen của P thuần chủng là gì?", correctAnswer: "AABB x aabb" },
        { question: "[Vận dụng] Phép lai AaBbCc x aabbcc cho bao nhiêu loại kiểu hình?", correctAnswer: "8" },
        { question: "[Vận dụng] Tỉ lệ kiểu gen AaBb thu được từ phép lai AaBb x AaBb là bao nhiêu?", correctAnswer: "4/16 (hoặc 1/4)" },
        { question: "[Vận dụng] Một loài có 2n=4, số loại giao tử tối đa tạo ra do phân li độc lập là bao nhiêu?", correctAnswer: "4" }
      ],
      essay: [
        { question: "Trình bày nội dung và ý nghĩa của quy luật phân li độc lập của Mendel. Tại sao quy luật này lại quan trọng đối với sự tiến hóa của sinh giới?", suggestedAnswer: "Nội dung: Các cặp allele phân li độc lập trong giảm phân. Ý nghĩa: Tạo ra biến dị tổ hợp phong phú, là nguồn nguyên liệu cho tiến hóa và chọn giống. Nó giúp sinh giới thích nghi tốt hơn với môi trường thay đổi nhờ sự đa dạng về kiểu gen và kiểu hình." }
      ]
    }
  },
  {
    id: "12-9",
    title: "Bài 9: Tương tác gen và tác động đa hiệu của gen",
    description: "Sự phức tạp trong biểu hiện tính trạng.",
    content: "Trong thực tế, một tính trạng có thể do nhiều gene quy định hoặc một gene có thể chi phối nhiều tính trạng khác nhau. \n\n1. Tương tác gene: Là sự tác động qua lại giữa các sản phẩm của các gene (protein/enzyme) thuộc các locus khác nhau để cùng quy định một tính trạng. \n- Tương tác bổ sung: Hai hay nhiều gene không allele cùng hiện diện làm xuất hiện tính trạng mới (Tỉ lệ 9:7, 9:6:1). \n- Tương tác cộng gộp: Mỗi allele trội đóng góp một phần ngang nhau vào sự biểu hiện của tính trạng (Tỉ lệ 15:1, thường gặp ở tính trạng số lượng). \n\n2. Tác động đa hiệu của gene: Hiện tượng một gene duy nhất có khả năng chi phối sự biểu hiện của nhiều tính trạng khác nhau (Ví dụ: Gene gây bệnh hồng cầu hình liềm ở người). \n\n3. Ý nghĩa: Giải thích sự đa dạng và phức tạp của các tính trạng trong sinh giới.",
    keyPoints: [
      "Tương tác gene thực chất là tương tác giữa các sản phẩm của gene.",
      "Tỉ lệ 9:7 và 9:6:1 là các biến thái của tỉ lệ 9:3:3:1.",
      "Gene đa hiệu giải thích tại sao một đột biến đơn lẻ có thể gây ra nhiều triệu chứng bệnh lý."
    ],
    mindMap: {
      id: "root-12-9",
      label: "Tương tác & Đa hiệu",
      children: [
        { id: "ttg1", label: "Tương tác gene", children: [{ id: "ttg1-1", label: "Bổ sung (9:7, 9:6:1)" }, { id: "ttg1-2", label: "Cộng gộp (15:1)" }] },
        { id: "ttg2", label: "Gene đa hiệu", children: [{ id: "ttg2-1", label: "1 gene -> nhiều tính trạng" }] },
        { id: "ttg3", label: "Ý nghĩa di truyền" }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Hiện tượng nhiều gene không allele cùng quy định một tính trạng gọi là?", options: ["Tương tác gene", "Tác động đa hiệu", "Liên kết gene", "Hoán vị gene"], correctAnswer: 0 },
        { question: "[Nhận biết] Tỉ lệ kiểu hình 9:7 ở F2 là kết quả của dạng tương tác nào?", options: ["Tương tác bổ sung", "Tương tác cộng gộp", "Át chế trội", "Át chế lặn"], correctAnswer: 0 },
        { question: "[Nhận biết] Hiện tượng một gene chi phối nhiều tính trạng được gọi là?", options: ["Tương tác gene", "Tác động đa hiệu của gene", "Gene nhảy", "Gene điều hòa"], correctAnswer: 1 },
        { question: "[Nhận biết] Trong tương tác cộng gộp, tính trạng thường là?", options: ["Tính trạng chất lượng", "Tính trạng số lượng", "Tính trạng giới tính", "Tính trạng gây chết"], correctAnswer: 1 },
        { question: "[Nhận biết] Tỉ lệ 15:1 ở F2 thường gặp trong dạng tương tác nào?", options: ["Tương tác bổ sung", "Tương tác cộng gộp", "Át chế", "Đa hiệu"], correctAnswer: 1 },
        { question: "[Nhận biết] Ví dụ điển hình về gene đa hiệu ở người là?", options: ["Bệnh mù màu", "Bệnh máu khó đông", "Bệnh hồng cầu hình liềm", "Hội chứng Down"], correctAnswer: 2 },
        { question: "[Nhận biết] Tỉ lệ 9:6:1 là biến thái của tỉ lệ nào sau đây?", options: ["3:1", "1:1", "9:3:3:1", "1:2:1"], correctAnswer: 2 },
        { question: "[Nhận biết] Gene không allele là các gene nằm ở?", options: ["Cùng một locus", "Các locus khác nhau", "Cùng một chromatid", "Cùng một phân tử RNA"], correctAnswer: 1 },
        { question: "[Nhận biết] Tương tác gene thực chất là sự tương tác giữa?", options: ["Các phân tử DNA", "Các phân tử RNA", "Sản phẩm của các gene (protein/enzyme)", "Các nhiễm sắc thể"], correctAnswer: 2 },
        { question: "[Nhận biết] Loại tương tác nào làm xuất hiện tính trạng mới không có ở bố mẹ thuần chủng?", options: ["Tương tác bổ sung", "Liên kết gene", "Phân li độc lập", "Tự thụ phấn"], correctAnswer: 0 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao tương tác gene lại làm thay đổi tỉ lệ phân li kiểu hình 9:3:3:1?", options: ["Vì các gene không phân li độc lập", "Vì các tổ hợp gene khác nhau biểu hiện thành cùng một kiểu hình", "Vì có sự trao đổi chéo", "Vì gene bị đột biến"], correctAnswer: 1 },
        { question: "[Thông hiểu] Đặc điểm của tính trạng số lượng trong tương tác cộng gộp là?", options: ["Biểu hiện gián đoạn", "Phụ thuộc ít vào môi trường", "Biểu hiện liên tục và phụ thuộc nhiều vào môi trường", "Do một gene duy nhất quy định"], correctAnswer: 2 },
        { question: "[Thông hiểu] Sự khác biệt cơ bản giữa tương tác bổ sung và tương tác cộng gộp là?", options: ["Số lượng gene tham gia", "Cách thức các allele trội tác động lên kiểu hình", "Vị trí của gene trên NST", "Sự phân li của các allele"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao bệnh hồng cầu hình liềm lại được coi là ví dụ về gene đa hiệu?", options: ["Vì nó do nhiều gene quy định", "Vì một đột biến gene gây ra nhiều thay đổi ở các cơ quan khác nhau", "Vì nó di truyền liên kết giới tính", "Vì nó chỉ xuất hiện ở người trưởng thành"], correctAnswer: 1 },
        { question: "[Thông hiểu] Trong tương tác bổ sung kiểu 9:7, kiểu hình mới xuất hiện khi nào?", options: ["Khi có mặt cả hai loại gene trội", "Khi chỉ có một loại gene trội", "Khi không có gene trội nào", "Khi có mặt gene lặn"], correctAnswer: 0 },
        { question: "[Thông hiểu] Ý nghĩa của tương tác cộng gộp trong chọn giống là gì?", options: ["Tạo ra các tính trạng chất lượng", "Giải thích sự di truyền của các tính trạng năng suất (thịt, trứng, sữa)", "Hạn chế biến dị", "Dễ dàng xác định kiểu gen"], correctAnswer: 1 },
        { question: "[Thông hiểu] Nếu kết quả phép lai AaBb x AaBb cho tỉ lệ 9:6:1, điều này chứng tỏ?", options: ["Hai gene tương tác bổ sung", "Hai gene tương tác cộng gộp", "Hai gene liên kết hoàn toàn", "Một gene đa hiệu"], correctAnswer: 0 },
        { question: "[Thông hiểu] Bản chất của tương tác gene là gì?", options: ["Các gene trực tiếp tiếp xúc với nhau", "Sản phẩm của các gene tham gia vào cùng một chuỗi phản ứng sinh hóa", "Các gene nằm sát nhau trên NST", "Sự hòa nhập của các allele"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao các tính trạng số lượng thường có mức phản ứng rộng?", options: ["Vì do nhiều gene quy định và chịu ảnh hưởng lớn từ môi trường", "Vì chúng không quan trọng", "Vì gene quy định chúng rất bền vững", "Vì chúng di truyền ngoài nhân"], correctAnswer: 0 },
        { question: "[Thông hiểu] Điều kiện để tỉ lệ 9:3:3:1 biến đổi thành 9:7 là?", options: ["Các gene trội bổ trợ cho nhau để tạo kiểu hình trội", "Các gene lặn át chế gene trội", "Có sự hoán vị gene", "Bố mẹ không thuần chủng"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Cho phép lai AaBb x AaBb, nếu tỉ lệ kiểu hình là 9:7 thì tỉ lệ kiểu hình lặn là?", options: ["1/16", "7/16", "9/16", "3/16"], correctAnswer: 1 },
        { question: "[Vận dụng] Ở một loài thực vật, màu hoa do 2 gene phân li độc lập tương tác cộng gộp quy định. Càng nhiều allele trội hoa càng đỏ. Có bao nhiêu kiểu hình về màu hoa?", options: ["3", "4", "5", "9"], correctAnswer: 2 },
        { question: "[Vận dụng] Phép lai AaBb x aabb trong tương tác bổ sung 9:7 sẽ cho tỉ lệ kiểu hình là?", options: ["1:1:1:1", "1:3", "3:1", "9:7"], correctAnswer: 1 },
        { question: "[Vận dụng] Một tính trạng do 3 cặp gene phân li độc lập tương tác cộng gộp quy định. Số loại kiểu gen tối đa là?", options: ["8", "16", "27", "64"], correctAnswer: 2 },
        { question: "[Vận dụng] Trong tương tác 9:6:1, phép lai AaBb x Aabb cho tỉ lệ kiểu hình là?", options: ["3:4:1", "1:2:1", "3:3:2", "9:6:1"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu một gene đa hiệu bị đột biến, hậu quả sẽ là?", options: ["Chỉ một tính trạng bị thay đổi", "Nhiều tính trạng cùng bị thay đổi", "Không có thay đổi nào", "Gene sẽ biến mất"], correctAnswer: 1 },
        { question: "[Vận dụng] Cho phép lai AaBb x AaBb, nếu tỉ lệ kiểu hình là 15:1 thì tỉ lệ kiểu hình trội là?", options: ["1/16", "15/16", "9/16", "3/16"], correctAnswer: 1 },
        { question: "[Vận dụng] Một loài có kiểu tương tác 9:7. Để đời con có 100% kiểu hình trội, kiểu gen của bố mẹ phải là?", options: ["AaBb x AaBb", "AABB x aabb", "AAbb x aaBB", "Cả B và C"], correctAnswer: 3 },
        { question: "[Vận dụng] Trong tương tác cộng gộp, kiểu gen nào sau đây cho kiểu hình giống với AaBb?", options: ["AABb", "Aabb", "AAbb", "aaBB"], correctAnswer: 2 },
        { question: "[Vận dụng] Nếu F2 thu được tỉ lệ 13:3, đây là dạng tương tác nào?", options: ["Bổ sung", "Cộng gộp", "Át chế", "Đa hiệu"], correctAnswer: 2 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tương tác gene là sự tác động qua lại giữa các gene allele.", correctAnswer: false },
        { question: "[Nhận biết] Tỉ lệ 9:7 là một dạng của tương tác bổ sung.", correctAnswer: true },
        { question: "[Nhận biết] Gene đa hiệu là gene quy định nhiều tính trạng.", correctAnswer: true },
        { question: "[Nhận biết] Tính trạng số lượng thường do nhiều gene tương tác cộng gộp quy định.", correctAnswer: true },
        { question: "[Nhận biết] Tương tác gene chỉ xảy ra ở thực vật.", correctAnswer: false },
        { question: "[Nhận biết] Tỉ lệ 15:1 đặc trưng cho tương tác cộng gộp của 2 cặp gene.", correctAnswer: true },
        { question: "[Nhận biết] Trong tương tác gene, các gene vẫn phân li độc lập về các giao tử.", correctAnswer: true },
        { question: "[Nhận biết] Bệnh hồng cầu hình liềm là do đột biến gene đa hiệu.", correctAnswer: true },
        { question: "[Nhận biết] Tỉ lệ 9:6:1 có 3 loại kiểu hình.", correctAnswer: true },
        { question: "[Nhận biết] Gene không allele là các gene nằm ở các vị trí khác nhau trên NST.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tương tác gene làm phong phú thêm các kiểu hình trong sinh giới.", correctAnswer: true },
        { question: "[Thông hiểu] Trong tương tác bổ sung 9:7, chỉ cần một gene trội là tính trạng trội đã biểu hiện.", correctAnswer: false },
        { question: "[Thông hiểu] Tác động đa hiệu của gene giúp giải thích mối liên quan giữa các cơ quan trong cơ thể.", correctAnswer: true },
        { question: "[Thông hiểu] Các tính trạng số lượng thường có mức phản ứng hẹp.", correctAnswer: false },
        { question: "[Thông hiểu] Tỉ lệ 9:3:3:1 biến đổi thành các tỉ lệ khác do sự tổ hợp các kiểu hình giống nhau.", correctAnswer: true },
        { question: "[Thông hiểu] Tương tác cộng gộp cho thấy vai trò của từng allele trội là như nhau.", correctAnswer: true },
        { question: "[Thông hiểu] Một gene có thể vừa tương tác với gene khác, vừa có tác động đa hiệu.", correctAnswer: true },
        { question: "[Thông hiểu] Tương tác gene thực chất là tương tác giữa các sản phẩm protein.", correctAnswer: true },
        { question: "[Thông hiểu] Gene đa hiệu là nguyên nhân dẫn đến các hội chứng bệnh lý phức tạp.", correctAnswer: true },
        { question: "[Thông hiểu] Tương tác gene phủ nhận quy luật phân li độc lập của Mendel.", correctAnswer: false },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Phép lai AaBb x AaBb cho tỉ lệ 9:7 thì có 9 kiểu gen quy định kiểu hình lặn.", correctAnswer: false },
        { question: "[Vận dụng] Trong tương tác cộng gộp 15:1, kiểu gen aabb chiếm tỉ lệ 6.25%.", correctAnswer: true },
        { question: "[Vận dụng] Phép lai AaBb x aabb trong tương tác 9:6:1 cho tỉ lệ kiểu hình 1:2:1.", correctAnswer: true },
        { question: "[Vận dụng] Nếu một tính trạng do 2 cặp gene quy định, tỉ lệ F2 luôn là 9:3:3:1.", correctAnswer: false },
        { question: "[Vận dụng] Đột biến ở gene đa hiệu thường gây ra những biến đổi đồng loạt ở nhiều cơ quan.", correctAnswer: true },
        { question: "[Vận dụng] Trong tương tác 9:7, kiểu gen Aabb và aaBb có kiểu hình giống nhau.", correctAnswer: true },
        { question: "[Vận dụng] Tỉ lệ 1:4:6:4:1 là kết quả của tương tác cộng gộp 2 cặp gene.", correctAnswer: true },
        { question: "[Vận dụng] Phép lai AaBb x AaBb cho tỉ lệ 9:7 thì tỉ lệ hoa trắng là 43.75%.", correctAnswer: true },
        { question: "[Vận dụng] Gene đa hiệu giúp sinh vật thích nghi tốt hơn trong mọi điều kiện.", correctAnswer: false },
        { question: "[Vận dụng] Tương tác gene giải thích được các tỉ lệ kiểu hình 'lạ' trong thực nghiệm di truyền.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tỉ lệ kiểu hình đặc trưng của tương tác bổ sung kiểu 2 gene trội cùng có mặt mới biểu hiện tính trạng trội là gì?", correctAnswer: "9:7" },
        { question: "[Nhận biết] Hiện tượng một gene chi phối nhiều tính trạng gọi là gì?", correctAnswer: "Tác động đa hiệu" },
        { question: "[Nhận biết] Dạng tương tác mà mỗi allele trội đóng góp phần ngang nhau vào kiểu hình gọi là gì?", correctAnswer: "Tương tác cộng gộp" },
        { question: "[Nhận biết] Tỉ lệ phân li kiểu hình của tương tác cộng gộp 2 cặp gene là gì?", correctAnswer: "15:1" },
        { question: "[Nhận biết] Tỉ lệ 9:6:1 là của dạng tương tác nào?", correctAnswer: "Tương tác bổ sung" },
        { question: "[Nhận biết] Tương tác gene xảy ra giữa các gene allele hay không allele?", correctAnswer: "Không allele" },
        { question: "[Nhận biết] Tên bệnh di truyền ở người là ví dụ cho gene đa hiệu?", correctAnswer: "Hồng cầu hình liềm" },
        { question: "[Nhận biết] Các tính trạng như năng suất lúa, sản lượng sữa thường do loại tương tác nào quy định?", correctAnswer: "Tương tác cộng gộp" },
        { question: "[Nhận biết] Tương tác gene thực chất là tương tác giữa các sản phẩm của gene, đó là gì?", correctAnswer: "Protein (hoặc Enzyme)" },
        { question: "[Nhận biết] Có bao nhiêu loại tương tác gene chính thường được học?", correctAnswer: "2 (Bổ sung và Cộng gộp)" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao tương tác gene lại làm xuất hiện các tỉ lệ biến thái của 9:3:3:1?", correctAnswer: "Do các kiểu gen khác nhau có cùng kiểu hình" },
        { question: "[Thông hiểu] Nêu ý nghĩa của tương tác cộng gộp đối với các tính trạng số lượng.", correctAnswer: "Giải thích sự di truyền các tính trạng năng suất" },
        { question: "[Thông hiểu] Tại sao đột biến ở gene đa hiệu lại nguy hiểm?", correctAnswer: "Vì nó làm thay đổi nhiều tính trạng cùng lúc" },
        { question: "[Thông hiểu] Trong tương tác 9:7, kiểu gen nào biểu hiện tính trạng trội?", correctAnswer: "A-B-" },
        { question: "[Thông hiểu] Sự khác biệt giữa gene đa hiệu và tương tác gene là gì?", correctAnswer: "Đa hiệu là 1 gene -> nhiều tính trạng; Tương tác là nhiều gene -> 1 tính trạng" },
        { question: "[Thông hiểu] Tại sao tính trạng số lượng lại khó dự đoán kiểu hình chính xác?", correctAnswer: "Do chịu ảnh hưởng mạnh từ môi trường" },
        { question: "[Thông hiểu] Bản chất của tương tác bổ sung là gì?", correctAnswer: "Các sản phẩm gene hỗ trợ nhau tạo tính trạng" },
        { question: "[Thông hiểu] Tại sao tỉ lệ 9:7 lại có ít kiểu hình hơn 9:3:3:1?", correctAnswer: "Vì các nhóm kiểu hình 3, 3, 1 gộp lại thành 1 nhóm" },
        { question: "[Thông hiểu] Gene đa hiệu có vai trò gì trong tiến hóa?", correctAnswer: "Tạo ra sự biến đổi đồng loạt, tăng tính thích nghi hoặc gây hại" },
        { question: "[Thông hiểu] Điều kiện để có tương tác gene là gì?", correctAnswer: "Các gene phải cùng tác động lên một tính trạng" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Phép lai AaBb x AaBb cho tỉ lệ 9:7. Tỉ lệ kiểu hình trội là bao nhiêu %?", correctAnswer: "56.25" },
        { question: "[Vận dụng] Một tính trạng do 2 cặp gene tương tác cộng gộp, có bao nhiêu mức độ biểu hiện kiểu hình?", correctAnswer: "5" },
        { question: "[Vận dụng] Tỉ lệ kiểu hình lặn của phép lai AaBb x aabb trong tương tác 9:7 là bao nhiêu %?", correctAnswer: "75" },
        { question: "[Vận dụng] Trong tương tác 9:6:1, kiểu gen Aabb và aaBb có kiểu hình giống nhau không?", correctAnswer: "Có" },
        { question: "[Vận dụng] Nếu F2 thu được tỉ lệ 15:1, kiểu gen của P thuần chủng là gì?", correctAnswer: "AABB x aabb" },
        { question: "[Vận dụng] Một gene đa hiệu quy định 3 tính trạng. Nếu gene này bị đột biến, tối đa bao nhiêu tính trạng bị ảnh hưởng?", correctAnswer: "3" },
        { question: "[Vận dụng] Tỉ lệ kiểu hình trội của phép lai AaBb x aabb trong tương tác 15:1 là bao nhiêu %?", correctAnswer: "75" },
        { question: "[Vận dụng] Trong tương tác 9:7, có bao nhiêu kiểu gen quy định kiểu hình trội?", correctAnswer: "4" },
        { question: "[Vận dụng] Nếu một tính trạng do 3 cặp gene tương tác cộng gộp, tỉ lệ kiểu hình lặn nhất (aabbcc) ở F2 là bao nhiêu?", correctAnswer: "1/64" },
        { question: "[Vận dụng] Phép lai AaBb x AaBb cho tỉ lệ 9:6:1. Tỉ lệ kiểu hình trung gian là bao nhiêu %?", correctAnswer: "37.5" }
      ],
      essay: [
        { question: "Phân biệt tương tác gene và tác động đa hiệu của gene. Nêu ý nghĩa của các hiện tượng này trong thực tiễn chọn giống và y học.", suggestedAnswer: "Phân biệt: Tương tác gene là nhiều gene cùng quy định 1 tính trạng; Đa hiệu là 1 gene quy định nhiều tính trạng. Ý nghĩa: Trong chọn giống, giúp hiểu về di truyền tính trạng năng suất (cộng gộp). Trong y học, giải thích các hội chứng bệnh lý do 1 đột biến gây ra (đa hiệu)." }
      ]
    }
  },
  {
    id: "12-10",
    title: "Bài 10: Di truyền liên kết và hoán vị gen",
    description: "Sự di truyền của các gen trên cùng một NST.",
    content: "Thomas Hunt Morgan đã sử dụng ruồi giấm để chứng minh rằng nhiều gene có thể cùng nằm trên một nhiễm sắc thể và di truyền cùng nhau. \n\n1. Di truyền liên kết: Các gene nằm trên cùng một NST tạo thành một nhóm gene liên kết và có xu hướng di truyền cùng nhau. Số nhóm gene liên kết ở mỗi loài thường bằng số NST trong bộ đơn bội (n). \n\n2. Hoán vị gene: Trong quá trình giảm phân, các NST tương đồng có thể trao đổi các đoạn tương ứng cho nhau (trao đổi chéo), dẫn đến sự tổ hợp lại các gene không allele. \n- Tần số hoán vị gene (f): Tỉ lệ phần trăm số cá thể có tái tổ hợp gene. f không vượt quá 50%. \n- Khoảng cách giữa các gene: Tỉ lệ thuận với tần số hoán vị gene. Đơn vị đo là centiMorgan (cM). \n\n3. Ý nghĩa: Liên kết gene duy trì sự ổn định của loài; hoán vị gene tạo ra biến dị tổ hợp, cung cấp nguyên liệu cho tiến hóa và chọn giống. Bản đồ di truyền giúp dự đoán trước tần số tái tổ hợp.",
    keyPoints: [
      "Liên kết gene làm hạn chế sự xuất hiện của biến dị tổ hợp.",
      "Hoán vị gene xảy ra do sự trao đổi chéo giữa các chromatid khác nguồn gốc ở kỳ đầu I giảm phân.",
      "Tần số hoán vị gene (f) tỉ lệ thuận với khoảng cách giữa các gene trên NST."
    ],
    mindMap: {
      id: "root-12-10",
      label: "Liên kết & Hoán vị",
      children: [
        { id: "lkhv1", label: "Liên kết gene", children: [{ id: "lkhv1-1", label: "Morgan & Ruồi giấm" }, { id: "lkhv1-2", label: "Nhóm gene liên kết" }] },
        { id: "lkhv2", label: "Hoán vị gene", children: [{ id: "lkhv2-1", label: "Trao đổi chéo" }, { id: "lkhv2-2", label: "Tần số f <= 50%" }] },
        { id: "lkhv3", label: "Bản đồ di truyền" }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Nhà bác học nào đã phát hiện ra quy luật liên kết gene và hoán vị gene?", options: ["Mendel", "Morgan", "Darwin", "Watson"], correctAnswer: 1 },
        { question: "[Nhận biết] Đối tượng nghiên cứu chính của Morgan trong các thí nghiệm di truyền là?", options: ["Đậu Hà Lan", "Ruồi giấm", "Chuột bạch", "Cây ngô"], correctAnswer: 1 },
        { question: "[Nhận biết] Các gene nằm trên cùng một nhiễm sắc thể tạo thành?", options: ["Một cặp allele", "Một nhóm gene liên kết", "Một locus", "Một bộ gene"], correctAnswer: 1 },
        { question: "[Nhận biết] Số nhóm gene liên kết ở mỗi loài thường bằng?", options: ["Số NST lưỡng bội (2n)", "Số NST đơn bội (n)", "Số lượng gene của loài", "Số lượng tính trạng"], correctAnswer: 1 },
        { question: "[Nhận biết] Hoán vị gene xảy ra do hiện tượng nào sau đây?", options: ["Đột biến cấu trúc NST", "Trao đổi chéo giữa các chromatid khác nguồn gốc", "Sự phân li độc lập của NST", "Sự thụ tinh ngẫu nhiên"], correctAnswer: 1 },
        { question: "[Nhận biết] Tần số hoán vị gene (f) có giá trị tối đa là?", options: ["25%", "50%", "75%", "100%"], correctAnswer: 1 },
        { question: "[Nhận biết] Đơn vị dùng để đo khoảng cách giữa các gene trên bản đồ di truyền là?", options: ["Nanomet (nm)", "centiMorgan (cM)", "Micromet (μm)", "Angstrom (Å)"], correctAnswer: 1 },
        { question: "[Nhận biết] Hoán vị gene xảy ra ở kỳ nào của quá trình giảm phân?", options: ["Kỳ đầu I", "Kỳ giữa I", "Kỳ sau I", "Kỳ cuối II"], correctAnswer: 0 },
        { question: "[Nhận biết] Hiện tượng liên kết gene có tác dụng?", options: ["Làm tăng biến dị tổ hợp", "Duy trì sự ổn định của các nhóm tính trạng", "Gây ra các đột biến gene", "Làm thay đổi cấu trúc NST"], correctAnswer: 1 },
        { question: "[Nhận biết] Bản đồ di truyền là sơ đồ phân bố các gene trên?", options: ["Phân tử RNA", "Nhiễm sắc thể", "Màng tế bào", "Tế bào chất"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao Morgan lại chọn ruồi giấm làm đối tượng nghiên cứu?", options: ["Vì chúng dễ nuôi, vòng đời ngắn và có nhiều biến dị rõ rệt", "Vì chúng có bộ NST khổng lồ", "Vì chúng chỉ sinh sản vô tính", "Vì chúng không có hoán vị gene"], correctAnswer: 0 },
        { question: "[Thông hiểu] Bản chất của hiện tượng liên kết gene là gì?", options: ["Các gene nằm gần nhau nên luôn đi cùng nhau", "Các gene cùng nằm trên một NST và di truyền cùng nhau", "Các gene tương tác bổ sung cho nhau", "Các gene ức chế sự phân li của nhau"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao tần số hoán vị gene không vượt quá 50%?", options: ["Vì chỉ có 2 trong 4 chromatid tham gia trao đổi chéo", "Vì các gene nằm quá gần nhau", "Vì lực liên kết giữa các gene quá mạnh", "Vì NST không thể đứt đoạn quá nhiều"], correctAnswer: 0 },
        { question: "[Thông hiểu] Ý nghĩa của hoán vị gene đối với tiến hóa là gì?", options: ["Làm giảm sự đa dạng di truyền", "Tạo ra các tổ hợp gene mới, cung cấp nguyên liệu cho chọn lọc tự nhiên", "Giúp duy trì các đặc điểm của bố mẹ", "Ngăn chặn các đột biến có hại"], correctAnswer: 1 },
        { question: "[Thông hiểu] Khoảng cách giữa hai gene trên NST tỉ lệ thuận với?", options: ["Kích thước của gene", "Tần số hoán vị gene giữa chúng", "Số lượng allele của gene", "Độ tuổi của cá thể"], correctAnswer: 1 },
        { question: "[Thông hiểu] Phép lai nào dùng để phát hiện hiện tượng hoán vị gene?", options: ["Tự thụ phấn", "Lai phân tích cá thể dị hợp", "Lai khác dòng thuần chủng", "Lai thuận nghịch"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự khác biệt cơ bản giữa liên kết gene và phân li độc lập là?", options: ["Số lượng NST tham gia", "Các gene nằm trên cùng một NST hay các NST khác nhau", "Số lượng giao tử tạo ra", "Tỉ lệ kiểu hình ở F1"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao ở ruồi giấm, hoán vị gene thường chỉ xảy ra ở ruồi cái?", options: ["Do ruồi đực không có giảm phân", "Do đặc điểm sinh học riêng biệt của loài", "Do ruồi đực có bộ NST giới tính XY", "Do ruồi cái có nhiều gene hơn"], correctAnswer: 1 },
        { question: "[Thông hiểu] Ý nghĩa của bản đồ di truyền trong chọn giống là gì?", options: ["Giúp xác định chính xác trình tự nucleotide", "Giúp dự đoán trước tần số tái tổ hợp gene, rút ngắn thời gian chọn giống", "Giúp tạo ra các đột biến mới", "Giúp thay đổi kiểu hình của sinh vật"], correctAnswer: 1 },
        { question: "[Thông hiểu] Nếu hai gene nằm rất xa nhau trên cùng một NST thì chúng sẽ di truyền như thế nào?", options: ["Luôn liên kết hoàn toàn", "Phân li độc lập (tần số hoán vị xấp xỉ 50%)", "Không di truyền được", "Luôn gây chết"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một cơ thể có kiểu gen AB/ab giảm phân có hoán vị gene với tần số f=20%. Tỉ lệ giao tử AB là?", options: ["10%", "20%", "40%", "50%"], correctAnswer: 2 },
        { question: "[Vận dụng] Cho phép lai AB/ab x ab/ab. Nếu f=40%, tỉ lệ kiểu hình mang cả hai tính trạng lặn ở đời con là?", options: ["20%", "30%", "40%", "10%"], correctAnswer: 1 },
        { question: "[Vận dụng] Khoảng cách giữa gene A và gene B là 15 cM. Tần số hoán vị gene giữa chúng là?", options: ["7.5%", "15%", "30%", "45%"], correctAnswer: 1 },
        { question: "[Vận dụng] Một cơ thể dị hợp tử kép AB/ab giảm phân tạo ra giao tử Ab chiếm 5%. Tần số hoán vị gene là?", options: ["5%", "10%", "20%", "40%"], correctAnswer: 1 },
        { question: "[Vận dụng] Trên một NST, gene A cách B 10 cM, B cách C 20 cM. Khoảng cách giữa A và C có thể là?", options: ["10 cM hoặc 30 cM", "15 cM", "25 cM", "40 cM"], correctAnswer: 0 },
        { question: "[Vận dụng] Phép lai AB/ab x AB/ab (liên kết hoàn toàn) cho tỉ lệ kiểu hình ở đời con là?", options: ["9:3:3:1", "3:1", "1:2:1", "1:1:1:1"], correctAnswer: 1 },
        { question: "[Vận dụng] Ở ruồi giấm, lai ruồi cái thân xám, cánh dài (dị hợp) với ruồi đực thân đen, cánh cụt thu được F1 có 41% xám, dài; 41% đen, cụt; 9% xám, cụt; 9% đen, dài. Tần số hoán vị gene là?", options: ["9%", "18%", "41%", "82%"], correctAnswer: 1 },
        { question: "[Vận dụng] Một cơ thể có kiểu gen Ab/aB giảm phân có hoán vị gene với f=30%. Tỉ lệ giao tử AB là?", options: ["15%", "35%", "70%", "30%"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu kết quả phép lai phân tích thu được 4 loại kiểu hình với tỉ lệ không bằng nhau, ta kết luận?", options: ["Các gene phân li độc lập", "Các gene liên kết hoàn toàn", "Các gene liên kết không hoàn toàn (có hoán vị)", "Có đột biến xảy ra"], correctAnswer: 2 },
        { question: "[Vận dụng] Cho 3 gene A, B, C nằm trên cùng một NST. Tần số hoán vị giữa A-B là 10%, B-C là 15%, A-C là 5%. Trình tự các gene là?", options: ["ABC", "ACB", "BAC", "BCA"], correctAnswer: 2 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Morgan là người đầu tiên chứng minh gene nằm trên nhiễm sắc thể.", correctAnswer: true },
        { question: "[Nhận biết] Nhóm gene liên kết là tập hợp các gene nằm trên các NST khác nhau.", correctAnswer: false },
        { question: "[Nhận biết] Tần số hoán vị gene không bao giờ vượt quá 50%.", correctAnswer: true },
        { question: "[Nhận biết] Hoán vị gene xảy ra ở kỳ giữa của giảm phân I.", correctAnswer: false },
        { question: "[Nhận biết] Đơn vị đo khoảng cách trên bản đồ di truyền là centiMorgan.", correctAnswer: true },
        { question: "[Nhận biết] Liên kết gene làm tăng sự xuất hiện của biến dị tổ hợp.", correctAnswer: false },
        { question: "[Nhận biết] Số nhóm gene liên kết của loài người là 23.", correctAnswer: true },
        { question: "[Nhận biết] Hoán vị gene chỉ xảy ra ở các cá thể có kiểu gen đồng hợp.", correctAnswer: false },
        { question: "[Nhận biết] Morgan đã sử dụng ruồi giấm vì chúng có bộ NST đơn giản (2n=8).", correctAnswer: true },
        { question: "[Nhận biết] Bản đồ di truyền giúp xác định vị trí tương đối của các gene trên NST.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Liên kết gene đảm bảo sự di truyền bền vững của từng nhóm tính trạng.", correctAnswer: true },
        { question: "[Thông hiểu] Tần số hoán vị gene tỉ lệ nghịch với khoảng cách giữa các gene.", correctAnswer: false },
        { question: "[Thông hiểu] Hoán vị gene xảy ra do sự trao đổi đoạn giữa 2 chromatid cùng nguồn gốc.", correctAnswer: false },
        { question: "[Thông hiểu] Hiện tượng liên kết gene phổ biến hơn hiện tượng phân li độc lập.", correctAnswer: true },
        { question: "[Thông hiểu] Tần số hoán vị gene 1% tương ứng với khoảng cách 1 cM.", correctAnswer: true },
        { question: "[Thông hiểu] Hoán vị gene chỉ có ý nghĩa khi cơ thể dị hợp về ít nhất 2 cặp gene.", correctAnswer: true },
        { question: "[Thông hiểu] Ở ruồi giấm, hoán vị gene xảy ra ở cả hai giới đực và cái.", correctAnswer: false },
        { question: "[Thông hiểu] Bản đồ di truyền được lập dựa trên tần số hoán vị gene.", correctAnswer: true },
        { question: "[Thông hiểu] Liên kết gene hoàn toàn làm tỉ lệ kiểu hình giống với phép lai một cặp tính trạng.", correctAnswer: true },
        { question: "[Thông hiểu] Hoán vị gene làm thay đổi trình tự các gene trên nhiễm sắc thể.", correctAnswer: false },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một cơ thể AB/ab giảm phân cho giao tử AB = 40% thì tần số hoán vị gene là 20%.", correctAnswer: true },
        { question: "[Vận dụng] Khoảng cách giữa 2 gene càng lớn thì tần số hoán vị gene càng cao (nhưng không quá 50%).", correctAnswer: true },
        { question: "[Vận dụng] Phép lai AB/ab x ab/ab với f=20% sẽ cho 4 loại kiểu hình với tỉ lệ 4:4:1:1.", correctAnswer: true },
        { question: "[Vận dụng] Nếu f=50% thì kết quả phép lai giống hệt với quy luật phân li độc lập.", correctAnswer: true },
        { question: "[Vận dụng] Cơ thể dị hợp tử chéo Ab/aB khi có hoán vị gene sẽ tạo ra giao tử AB là giao tử hoán vị.", correctAnswer: true },
        { question: "[Vận dụng] Tần số hoán vị gene giữa A và B là 10%, giữa B và C là 20% thì khoảng cách A-C luôn là 30 cM.", correctAnswer: false },
        { question: "[Vận dụng] Trong phép lai hoán vị gene, các kiểu hình chiếm tỉ lệ thấp là các kiểu hình tái tổ hợp.", correctAnswer: true },
        { question: "[Vận dụng] Liên kết gene hoàn toàn không tạo ra biến dị tổ hợp.", correctAnswer: true },
        { question: "[Vận dụng] Bản đồ di truyền giúp nhà chọn giống không phải mất công lai thử nghiệm nhiều lần.", correctAnswer: true },
        { question: "[Vận dụng] Tần số hoán vị gene phụ thuộc vào khoảng cách giữa các gene và cấu trúc của NST.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Ai là người phát hiện ra hiện tượng liên kết gene?", correctAnswer: "Morgan" },
        { question: "[Nhận biết] Đối tượng thí nghiệm của Morgan là loài nào?", correctAnswer: "Ruồi giấm" },
        { question: "[Nhận biết] Tập hợp các gene cùng nằm trên một NST gọi là gì?", correctAnswer: "Nhóm gene liên kết" },
        { question: "[Nhận biết] Hiện tượng các NST tương đồng trao đổi đoạn cho nhau gọi là gì?", correctAnswer: "Trao đổi chéo" },
        { question: "[Nhận biết] Tần số hoán vị gene tối đa là bao nhiêu %?", correctAnswer: "50" },
        { question: "[Nhận biết] Đơn vị đo khoảng cách trên bản đồ di truyền là gì?", correctAnswer: "centiMorgan (cM)" },
        { question: "[Nhận biết] Số nhóm gene liên kết của một loài bằng số lượng NST nào?", correctAnswer: "Đơn bội (n)" },
        { question: "[Nhận biết] Hoán vị gene xảy ra ở kỳ nào của giảm phân I?", correctAnswer: "Kỳ đầu" },
        { question: "[Nhận biết] Hiện tượng nào làm hạn chế biến dị tổ hợp?", correctAnswer: "Liên kết gene" },
        { question: "[Nhận biết] Sơ đồ biểu thị vị trí các gene trên NST gọi là gì?", correctAnswer: "Bản đồ di truyền" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao các gene trên cùng một NST lại di truyền cùng nhau?", correctAnswer: "Do chúng liên kết với nhau" },
        { question: "[Thông hiểu] Tần số hoán vị gene phản ánh điều gì giữa hai gene?", correctAnswer: "Khoảng cách" },
        { question: "[Thông hiểu] Tại sao hoán vị gene lại tạo ra biến dị tổ hợp?", correctAnswer: "Do sự tổ hợp lại các gene không allele" },
        { question: "[Thông hiểu] Ở loài nào hoán vị gene chỉ xảy ra ở giới cái?", correctAnswer: "Ruồi giấm" },
        { question: "[Thông hiểu] Tại sao tần số f không vượt quá 50%?", correctAnswer: "Do chỉ có 2 chromatid trao đổi đoạn" },
        { question: "[Thông hiểu] Ý nghĩa của liên kết gene hoàn toàn là gì?", correctAnswer: "Duy trì sự ổn định của nhóm tính trạng" },
        { question: "[Thông hiểu] Làm thế nào để xác định tần số hoán vị gene?", correctAnswer: "Sử dụng phép lai phân tích" },
        { question: "[Thông hiểu] Khoảng cách 10 cM tương ứng với tần số hoán vị bao nhiêu %?", correctAnswer: "10" },
        { question: "[Thông hiểu] Tại sao gene nằm càng xa nhau thì càng dễ hoán vị?", correctAnswer: "Vì xác suất đứt đoạn giữa chúng cao hơn" },
        { question: "[Thông hiểu] Bản đồ di truyền dựa trên đơn vị đo nào?", correctAnswer: "Tần số hoán vị gene" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một cơ thể AB/ab có f=20%. Tỉ lệ giao tử hoán vị là bao nhiêu %?", correctAnswer: "10" },
        { question: "[Vận dụng] Tỉ lệ kiểu hình lặn (ab/ab) từ phép lai AB/ab x ab/ab với f=40% là bao nhiêu %?", correctAnswer: "30" },
        { question: "[Vận dụng] Nếu giao tử Ab chiếm 15% ở cơ thể AB/ab, tần số hoán vị gene là bao nhiêu %?", correctAnswer: "30" },
        { question: "[Vận dụng] Khoảng cách A-B là 12 cM, B-C là 7 cM. Nếu B nằm giữa A và C, khoảng cách A-C là bao nhiêu cM?", correctAnswer: "19" },
        { question: "[Vận dụng] Tỉ lệ kiểu hình trội-trội ở đời con phép lai AB/ab x AB/ab (liên kết hoàn toàn) là bao nhiêu %?", correctAnswer: "75" },
        { question: "[Vận dụng] Một cơ thể dị hợp tử chéo Ab/aB có f=10%. Tỉ lệ giao tử AB là bao nhiêu %?", correctAnswer: "5" },
        { question: "[Vận dụng] Nếu F2 thu được 4 loại kiểu hình tỉ lệ 41:41:9:9, tần số hoán vị là bao nhiêu %?", correctAnswer: "18" },
        { question: "[Vận dụng] Có bao nhiêu nhóm gene liên kết ở người nam (22 cặp NST thường + XY)?", correctAnswer: "24" },
        { question: "[Vận dụng] Tỉ lệ giao tử liên kết của cơ thể AB/ab với f=16% là bao nhiêu %?", correctAnswer: "42" },
        { question: "[Vận dụng] Nếu A-B=10 cM, A-C=15 cM, B-C=5 cM. Gene nào nằm giữa?", correctAnswer: "B" }
      ],
      essay: [
        { question: "So sánh quy luật phân li độc lập của Mendel và quy luật liên kết gene của Morgan. Nêu ý nghĩa của hoán vị gene trong tiến hóa và chọn giống.", suggestedAnswer: "So sánh: Phân li độc lập xảy ra khi các gene nằm trên các NST khác nhau, tạo ra nhiều biến dị tổ hợp. Liên kết gene xảy ra khi các gene nằm trên cùng một NST, hạn chế biến dị tổ hợp. Ý nghĩa hoán vị gene: Tạo ra các tổ hợp gene mới, tăng tính đa dạng di truyền, giúp lập bản đồ di truyền để phục vụ chọn giống." }
      ]
    }
  },
  {
    id: "12-11",
    title: "Bài 11: Di truyền liên kết với giới tính và di truyền ngoài nhân",
    description: "Các trường hợp di truyền đặc biệt.",
    content: "Di truyền không chỉ tuân theo các quy luật trên NST thường mà còn có những trường hợp đặc biệt liên quan đến giới tính hoặc nằm ngoài nhân tế bào. \n\n1. Di truyền liên kết với giới tính: \n- Gene trên NST X: Di truyền chéo (ông ngoại -> mẹ -> cháu trai). Tính trạng thường biểu hiện không đều ở hai giới. \n- Gene trên NST Y: Di truyền thẳng (cha -> con trai). \n\n2. Di truyền ngoài nhân (Di truyền tế bào chất): \n- Gene nằm trong ti thể hoặc lục lạp. \n- Đặc điểm: Di truyền theo dòng mẹ (đời con luôn có kiểu hình giống mẹ). \n\n3. Ý nghĩa: Giúp hiểu rõ cơ chế di truyền của các bệnh hiểm nghèo ở người (máu khó đông, mù màu) và ứng dụng trong chọn giống cây trồng.",
    keyPoints: [
      "NST giới tính không chỉ quy định giới tính mà còn mang gene quy định tính trạng thường.",
      "Di truyền tế bào chất do gene trong ti thể và lục lạp quy định.",
      "Kết quả phép lai thuận nghịch khác nhau là dấu hiệu của di truyền liên kết giới tính hoặc di truyền ngoài nhân."
    ],
    mindMap: {
      id: "root-12-11",
      label: "Di truyền đặc biệt",
      children: [
        { id: "dtdb1", label: "Liên kết giới tính", children: [{ id: "dtdb1-1", label: "Gene trên X (Chéo)" }, { id: "dtdb1-2", label: "Gene trên Y (Thẳng)" }] },
        { id: "dtdb2", label: "Di truyền ngoài nhân", children: [{ id: "dtdb2-1", label: "Ti thể & Lục lạp" }, { id: "dtdb2-2", label: "Dòng mẹ" }] },
        { id: "dtdb3", label: "Lai thuận nghịch" }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Cặp NST giới tính ở người nữ là?", options: ["XY", "XX", "XO", "XXY"], correctAnswer: 1 },
        { question: "[Nhận biết] Hiện tượng di truyền chéo thường liên quan đến gene nằm trên?", options: ["NST thường", "NST X", "NST Y", "Tế bào chất"], correctAnswer: 1 },
        { question: "[Nhận biết] Hiện tượng di truyền thẳng (cha truyền cho 100% con trai) là do gene nằm trên?", options: ["NST X", "NST Y", "NST thường", "Lục lạp"], correctAnswer: 1 },
        { question: "[Nhận biết] Di truyền ngoài nhân còn được gọi là?", options: ["Di truyền liên kết", "Di truyền tế bào chất", "Di truyền đa gene", "Di truyền tương tác"], correctAnswer: 1 },
        { question: "[Nhận biết] Gene ngoài nhân nằm ở những bào quan nào?", options: ["Nhân và ti thể", "Ti thể và lục lạp", "Ribosome và nhân", "Lưới nội chất"], correctAnswer: 1 },
        { question: "[Nhận biết] Đặc điểm nổi bật của di truyền tế bào chất là?", options: ["Di truyền chéo", "Di truyền theo dòng mẹ", "Phân li theo tỉ lệ 3:1", "Di truyền thẳng"], correctAnswer: 1 },
        { question: "[Nhận biết] Bệnh mù màu ở người do gene lặn nằm trên NST nào quy định?", options: ["NST thường", "NST X", "NST Y", "NST số 21"], correctAnswer: 1 },
        { question: "[Nhận biết] Ở chim, bướm, cặp NST giới tính của con cái là?", options: ["XX", "XY", "ZW", "ZZ"], correctAnswer: 2 },
        { question: "[Nhận biết] Ai là người đầu tiên phát hiện ra hiện tượng di truyền ngoài nhân?", options: ["Mendel", "Morgan", "Correns", "Darwin"], correctAnswer: 2 },
        { question: "[Nhận biết] NST giới tính là loại NST?", options: ["Chỉ có ở tế bào sinh dục", "Chứa gene quy định giới tính và có thể chứa gene quy định tính trạng thường", "Luôn tồn tại thành cặp tương đồng", "Không bao giờ bị đột biến"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao các bệnh do gene lặn trên NST X thường xuất hiện ở nam giới nhiều hơn nữ giới?", options: ["Vì nam giới chỉ cần 1 gene lặn là biểu hiện bệnh", "Vì nam giới có sức đề kháng kém hơn", "Vì gene này chỉ có ở nam giới", "Vì nữ giới không bao giờ bị bệnh"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao đời con trong di truyền ngoài nhân lại luôn giống mẹ?", options: ["Vì gene của bố bị tiêu hủy", "Vì hợp tử nhận hầu hết tế bào chất từ trứng của mẹ", "Vì gene của mẹ là gene trội", "Vì tinh trùng không mang gene"], correctAnswer: 1 },
        { question: "[Thông hiểu] Điểm khác biệt cơ bản giữa gene trên NST X và gene trên NST Y là?", options: ["Gene trên X luôn trội", "Gene trên X có vùng tương đồng và không tương đồng, gene trên Y chỉ truyền cho con trai", "Gene trên Y di truyền chéo", "Gene trên X không bao giờ đột biến"], correctAnswer: 1 },
        { question: "[Thông hiểu] Nếu kết quả phép lai thuận nghịch cho tỉ lệ kiểu hình khác nhau ở hai giới, ta kết luận gene nằm trên?", options: ["NST thường", "NST giới tính", "Tế bào chất", "Cả B và C đều có thể"], correctAnswer: 3 },
        { question: "[Thông hiểu] Ý nghĩa của việc hiểu biết di truyền liên kết giới tính trong y học là?", options: ["Dự đoán xác suất xuất hiện các bệnh di truyền để tư vấn di truyền", "Thay đổi giới tính thai nhi", "Chữa khỏi hoàn toàn các bệnh di truyền", "Tạo ra các siêu nhân"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao gene trong ti thể và lục lạp lại không phân li đều về các tế bào con?", options: ["Vì chúng không có tâm động", "Vì sự phân chia tế bào chất diễn ra ngẫu nhiên", "Vì chúng quá nhỏ", "Vì chúng luôn dính vào nhau"], correctAnswer: 1 },
        { question: "[Thông hiểu] Ở người, nếu bố bị bệnh do gene trên NST Y quy định thì?", options: ["Tất cả con gái đều bị bệnh", "Tất cả con trai đều bị bệnh", "50% con trai bị bệnh", "Không con nào bị bệnh"], correctAnswer: 1 },
        { question: "[Thông hiểu] Cơ chế xác định giới tính bằng NST giới tính giúp?", options: ["Duy trì tỉ lệ đực : cái xấp xỉ 1 : 1", "Tạo ra nhiều biến dị", "Ngăn chặn đột biến", "Tăng cường sức sống"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao phép lai thuận nghịch lại được dùng để phát hiện di truyền ngoài nhân?", options: ["Vì nó giúp loại bỏ ảnh hưởng của môi trường", "Vì nếu kết quả luôn giống mẹ thì đó là di truyền ngoài nhân", "Vì nó làm tăng tần số hoán vị", "Vì nó dễ thực hiện"], correctAnswer: 1 },
        { question: "[Thông hiểu] Một người nam bị bệnh mù màu lấy vợ bình thường (không mang gene bệnh) thì?", options: ["Tất cả con trai đều bị mù màu", "Tất cả con gái đều mang gene bệnh nhưng không biểu hiện", "Tất cả con gái đều bị mù màu", "50% con trai bị mù màu"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một cặp vợ chồng bình thường sinh con trai bị bệnh máu khó đông. Kiểu gen của người mẹ là?", options: ["XHXH", "XHXh", "XhXh", "XHY"], correctAnswer: 1 },
        { question: "[Vận dụng] Ở ruồi giấm, gene quy định màu mắt nằm trên NST X. Mắt đỏ (A) trội hoàn toàn so với mắt trắng (a). Phép lai XAXa x XAY cho tỉ lệ kiểu hình ở đời con là?", options: ["3 đỏ : 1 trắng", "1 cái đỏ : 1 cái trắng : 1 đực đỏ : 1 đực trắng", "2 cái đỏ : 1 đực đỏ : 1 đực trắng", "100% mắt đỏ"], correctAnswer: 2 },
        { question: "[Vận dụng] Nếu một tính trạng luôn di truyền theo dòng mẹ qua nhiều thế hệ, tính trạng đó do?", options: ["Gene trội trên NST thường", "Gene lặn trên NST X", "Gene trong tế bào chất", "Gene trên NST Y"], correctAnswer: 2 },
        { question: "[Vận dụng] Ở một loài thực vật, lấy hạt phấn của cây lá xanh thụ phấn cho cây lá đốm thu được 100% lá đốm. Nếu lấy hạt phấn của cây lá đốm thụ phấn cho cây lá xanh thì đời con sẽ?", options: ["100% lá xanh", "100% lá đốm", "50% xanh : 50% đốm", "3 xanh : 1 đốm"], correctAnswer: 0 },
        { question: "[Vận dụng] Một người phụ nữ mang gene bệnh mù màu (XAXa) lấy chồng bình thường (XAY). Xác suất họ sinh con trai bị bệnh là?", options: ["12.5%", "25%", "50%", "100%"], correctAnswer: 1 },
        { question: "[Vận dụng] Ở tằm, gene quy định màu trứng nằm trên NST Z. Trứng trắng (a) lặn so với trứng màu (A). Để phân biệt giới tính tằm ngay từ giai đoạn trứng, người ta dùng phép lai?", options: ["ZaZa x ZAW", "ZAZa x ZaW", "ZAZA x ZaW", "ZaZa x ZaW"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu kết quả lai thuận nghịch khác nhau, trong đó tính trạng biểu hiện không đều ở 2 giới thì gene nằm ở?", options: ["NST thường", "NST giới tính X", "NST giới tính Y", "Tế bào chất"], correctAnswer: 1 },
        { question: "[Vận dụng] Một bệnh di truyền ở người chỉ xuất hiện ở nam giới, có cha bị bệnh thì tất cả con trai đều bị bệnh. Bệnh này do?", options: ["Gene trên NST X", "Gene trên NST Y", "Gene trong ti thể", "Đột biến NST số 21"], correctAnswer: 1 },
        { question: "[Vận dụng] Cho phép lai P: XAXa x XaY. Tỉ lệ kiểu hình ở đời con là?", options: ["1 cái đỏ : 1 cái trắng : 1 đực đỏ : 1 đực trắng", "3 đỏ : 1 trắng", "1 cái đỏ : 3 đực trắng", "100% mắt trắng"], correctAnswer: 0 },
        { question: "[Vận dụng] Tại sao việc sử dụng thuốc kháng sinh liều cao có thể gây hại cho ti thể?", options: ["Vì ti thể có DNA giống vi khuẩn", "Vì ti thể nằm trong tế bào chất", "Vì ti thể không có màng bao bọc", "Vì ti thể tự nhân đôi"], correctAnswer: 0 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Ở người, cặp NST giới tính XY có ở nam giới.", correctAnswer: true },
        { question: "[Nhận biết] Gene trên NST Y di truyền theo quy luật di truyền chéo.", correctAnswer: false },
        { question: "[Nhận biết] Di truyền ngoài nhân do các gene nằm trong ti thể hoặc lục lạp quy định.", correctAnswer: true },
        { question: "[Nhận biết] Bệnh máu khó đông do gene trội trên NST X quy định.", correctAnswer: false },
        { question: "[Nhận biết] Trong di truyền tế bào chất, vai trò của bố và mẹ là ngang nhau.", correctAnswer: false },
        { question: "[Nhận biết] Mọi sinh vật đều có cặp NST giới tính XX và XY.", correctAnswer: false },
        { question: "[Nhận biết] NST giới tính chỉ chứa các gene quy định giới tính.", correctAnswer: false },
        { question: "[Nhận biết] Di truyền theo dòng mẹ là đặc điểm của di truyền ngoài nhân.", correctAnswer: true },
        { question: "[Nhận biết] Ở chim, con đực có cặp NST giới tính là ZZ.", correctAnswer: true },
        { question: "[Nhận biết] Lai thuận nghịch là phép lai thay đổi vai trò của bố và mẹ.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Gene trên vùng không tương đồng của NST X di truyền chéo.", correctAnswer: true },
        { question: "[Thông hiểu] Di truyền ngoài nhân không tuân theo các quy luật chặt chẽ như di truyền trong nhân.", correctAnswer: true },
        { question: "[Thông hiểu] Tất cả các gene trên NST giới tính đều quy định tính trạng sinh dục.", correctAnswer: false },
        { question: "[Thông hiểu] Kết quả lai thuận nghịch khác nhau luôn chứng tỏ gene nằm trên NST giới tính.", correctAnswer: false },
        { question: "[Thông hiểu] Tế bào chất của hợp tử chủ yếu do giao tử cái cung cấp.", correctAnswer: true },
        { question: "[Thông hiểu] Gene trên NST Y chỉ truyền cho con trai ở các loài có cặp XY là đực.", correctAnswer: true },
        { question: "[Thông hiểu] Di truyền liên kết giới tính giúp giải thích tại sao một số bệnh chỉ gặp ở một giới.", correctAnswer: true },
        { question: "[Thông hiểu] Gene trong ti thể có khả năng tự nhân đôi độc lập với DNA trong nhân.", correctAnswer: true },
        { question: "[Thông hiểu] Ở người, mẹ bị mù màu thì chắc chắn tất cả con trai đều bị mù màu.", correctAnswer: true },
        { question: "[Thông hiểu] Di truyền ngoài nhân làm tăng sự đa dạng di truyền của quần thể.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một người nam bình thường lấy vợ bị mù màu sẽ sinh ra 100% con gái bình thường (mang gene).", correctAnswer: true },
        { question: "[Vận dụng] Nếu gene nằm trong lục lạp, cây con sẽ luôn có màu lá giống cây mẹ.", correctAnswer: true },
        { question: "[Vận dụng] Phép lai XAXa x XaY cho 50% số con bị bệnh.", correctAnswer: true },
        { question: "[Vận dụng] Gene trên NST Y không có allele tương ứng trên X thì di truyền thẳng.", correctAnswer: true },
        { question: "[Vận dụng] Đột biến gene trong ti thể có thể gây ra các bệnh về chuyển hóa năng lượng.", correctAnswer: true },
        { question: "[Vận dụng] Ở ruồi giấm, con đực mắt trắng lai với con cái mắt đỏ thuần chủng cho 100% mắt đỏ.", correctAnswer: true },
        { question: "[Vận dụng] Di truyền tế bào chất không tạo ra tỉ lệ phân li kiểu hình 3:1 ở F2.", correctAnswer: true },
        { question: "[Vận dụng] Một người cha bị bệnh do gene trên Y thì con trai của ông ta cũng sẽ bị bệnh.", correctAnswer: true },
        { question: "[Vận dụng] Phép lai thuận nghịch giúp phân biệt gene trên NST thường và gene trên NST giới tính.", correctAnswer: true },
        { question: "[Vận dụng] Gene ngoài nhân thường có tốc độ đột biến cao hơn gene trong nhân.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Cặp NST giới tính của người nam là gì?", correctAnswer: "XY" },
        { question: "[Nhận biết] Hiện tượng gene trên X truyền từ ông ngoại sang cháu trai gọi là gì?", correctAnswer: "Di truyền chéo" },
        { question: "[Nhận biết] Gene nằm trong bào quan nào của tế bào động vật gây ra di truyền ngoài nhân?", correctAnswer: "Ti thể" },
        { question: "[Nhận biết] Hiện tượng đời con luôn giống mẹ về một tính trạng nào đó gọi là gì?", correctAnswer: "Di truyền theo dòng mẹ" },
        { question: "[Nhận biết] Tên một bệnh di truyền liên kết với NST X ở người?", correctAnswer: "Máu khó đông (hoặc Mù màu)" },
        { question: "[Nhận biết] Ở châu chấu, con đực có cặp NST giới tính là gì?", correctAnswer: "XO" },
        { question: "[Nhận biết] Gene trên NST Y di truyền theo quy luật nào?", correctAnswer: "Di truyền thẳng" },
        { question: "[Nhận biết] Bào quan nào ở thực vật chứa gene gây di truyền ngoài nhân?", correctAnswer: "Lục lạp" },
        { question: "[Nhận biết] Cặp NST giới tính của con cái ở loài chim là gì?", correctAnswer: "ZW" },
        { question: "[Nhận biết] Phép lai nào dùng để xác định gene nằm trong nhân hay ngoài nhân?", correctAnswer: "Lai thuận nghịch" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao gene ngoài nhân lại di truyền theo dòng mẹ?", correctAnswer: "Do hợp tử nhận tế bào chất từ trứng" },
        { question: "[Thông hiểu] Tại sao nam giới dễ mắc bệnh mù màu hơn nữ giới?", correctAnswer: "Do chỉ có 1 NST X" },
        { question: "[Thông hiểu] Nêu đặc điểm của gene nằm trên vùng không tương đồng của NST Y.", correctAnswer: "Chỉ truyền cho giới dị giao tử (thường là đực)" },
        { question: "[Thông hiểu] Tại sao kết quả lai thuận nghịch trong di truyền ngoài nhân lại giống mẹ?", correctAnswer: "Do gene nằm trong tế bào chất của trứng" },
        { question: "[Thông hiểu] Ý nghĩa của di truyền liên kết giới tính trong chăn nuôi là gì?", correctAnswer: "Phân biệt sớm giới tính vật nuôi" },
        { question: "[Thông hiểu] Tại sao gene ti thể lại quan trọng đối với sức khỏe?", correctAnswer: "Liên quan đến cung cấp năng lượng" },
        { question: "[Thông hiểu] Sự khác biệt giữa di truyền chéo và di truyền thẳng là gì?", correctAnswer: "Chéo qua trung gian giới khác; Thẳng trực tiếp cùng giới" },
        { question: "[Thông hiểu] Tại sao tỉ lệ đực : cái thường là 1 : 1?", correctAnswer: "Do sự phân li của cặp NST giới tính khi giảm phân" },
        { question: "[Thông hiểu] Gene ngoài nhân có tuân theo quy luật Mendel không?", correctAnswer: "Không" },
        { question: "[Thông hiểu] Tại sao bệnh ti thể thường ảnh hưởng đến cơ và não?", correctAnswer: "Vì đây là những cơ quan cần nhiều năng lượng" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Mẹ mang gene bệnh mù màu, bố bình thường. Xác suất con gái bị bệnh là bao nhiêu %?", correctAnswer: "0" },
        { question: "[Vận dụng] Một cây lá đốm làm mẹ lai với cây lá xanh làm bố. Tỉ lệ cây lá xanh ở đời con là bao nhiêu %?", correctAnswer: "0" },
        { question: "[Vận dụng] Bố bị bệnh dính ngón tay (gene trên Y). Xác suất con trai bị bệnh là bao nhiêu %?", correctAnswer: "100" },
        { question: "[Vận dụng] Phép lai XAXa x XAY cho tỉ lệ kiểu hình mắt trắng là bao nhiêu %?", correctAnswer: "25" },
        { question: "[Vận dụng] Ở tằm, để 100% con đực có trứng màu, ta lai mẹ trứng trắng (ZaW) với bố trứng màu thuần chủng (ZAZA). Đúng hay sai?", correctAnswer: "Đúng" },
        { question: "[Vận dụng] Nếu con trai bị mù màu, cậu ta nhận gene bệnh từ ai?", correctAnswer: "Mẹ" },
        { question: "[Vận dụng] Một gia đình có 4 con trai đều bị bệnh ti thể. Người nào trong gia đình chắc chắn bị bệnh?", correctAnswer: "Mẹ" },
        { question: "[Vận dụng] Phép lai XaXa x XAY cho tỉ lệ con đực mắt đỏ là bao nhiêu %?", correctAnswer: "0" },
        { question: "[Vận dụng] Có bao nhiêu loại giao tử giới tính được tạo ra từ người nam?", correctAnswer: "2 (X và Y)" },
        { question: "[Vận dụng] Nếu kết quả lai thuận nghịch khác nhau và con luôn giống mẹ, gene nằm ở đâu?", correctAnswer: "Tế bào chất" }
      ],
      essay: [
        { question: "Trình bày các đặc điểm của di truyền liên kết với giới tính (trường hợp gene trên X và gene trên Y) và di truyền ngoài nhân. Tại sao việc nghiên cứu các quy luật này lại có ý nghĩa quan trọng trong y học và chọn giống?", suggestedAnswer: "Đặc điểm: Gene trên X di truyền chéo, biểu hiện không đều ở 2 giới. Gene trên Y di truyền thẳng. Di truyền ngoài nhân di truyền theo dòng mẹ. Ý nghĩa: Trong y học, giúp tư vấn di truyền các bệnh hiểm nghèo. Trong chọn giống, giúp phân biệt giới tính sớm và tận dụng ưu thế lai từ gene tế bào chất." }
      ]
    }
  },
  {
    id: "12-12",
    title: "Bài 12: Ảnh hưởng của môi trường đến sự biểu hiện của gen",
    description: "Mối quan hệ giữa kiểu gen, môi trường và kiểu hình.",
    content: "Sự biểu hiện của gene thành kiểu hình chịu ảnh hưởng phức tạp của môi trường. \n\n1. Mối quan hệ giữa kiểu gene, môi trường và kiểu hình: \n- Kiểu hình là kết quả của sự tương tác giữa kiểu gene và môi trường. \n- Kiểu gene quy định khả năng phản ứng của cơ thể trước môi trường. \n- Môi trường xác định kiểu hình cụ thể trong giới hạn của kiểu gene. \n\n2. Thường biến (Mềm dẻo kiểu hình): \n- Là những biến đổi ở kiểu hình của cùng một kiểu gene, phát sinh trong đời cá thể dưới ảnh hưởng trực tiếp của môi trường. \n- Đặc điểm: Biến đổi đồng loạt, định hướng, không di truyền. \n\n3. Mức phản ứng: \n- Tập hợp các kiểu hình của cùng một kiểu gene tương ứng với các môi trường khác nhau. \n- Mức phản ứng do kiểu gene quy định, nên di truyền được. \n- Tính trạng số lượng thường có mức phản ứng rộng; tính trạng chất lượng thường có mức phản ứng hẹp.",
    keyPoints: [
      "Kiểu hình = Kiểu gene + Môi trường.",
      "Thường biến giúp sinh vật thích nghi kịp thời với môi trường nhưng không di truyền.",
      "Mức phản ứng là giới hạn năng suất của một giống vật nuôi hay cây trồng."
    ],
    mindMap: {
      id: "root-12-12",
      label: "Gen & Môi trường",
      children: [
        { id: "gmt1", label: "Mối quan hệ", children: [{ id: "gmt1-1", label: "KG + MT -> KH" }] },
        { id: "gmt2", label: "Thường biến", children: [{ id: "gmt2-1", label: "Không di truyền" }, { id: "gmt2-2", label: "Thích nghi" }] },
        { id: "gmt3", label: "Mức phản ứng", children: [{ id: "gmt3-1", label: "Do KG quy định" }, { id: "gmt3-2", label: "Rộng/Hẹp" }] }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Theo quan niệm hiện đại, kiểu hình của cơ thể là kết quả của?", options: ["Sự tác động của môi trường", "Sự tương tác giữa kiểu gene và môi trường", "Quá trình đột biến", "Sự phân li độc lập"], correctAnswer: 1 },
        { question: "[Nhận biết] Những biến đổi ở kiểu hình của cùng một kiểu gene phát sinh dưới ảnh hưởng của môi trường gọi là?", options: ["Đột biến", "Thường biến", "Biến dị tổ hợp", "Mức phản ứng"], correctAnswer: 1 },
        { question: "[Nhận biết] Đặc điểm nào sau đây KHÔNG phải của thường biến?", options: ["Biến đổi đồng loạt", "Biến đổi định hướng", "Di truyền cho đời sau", "Giúp sinh vật thích nghi"], correctAnswer: 2 },
        { question: "[Nhận biết] Tập hợp các kiểu hình của cùng một kiểu gene tương ứng với các môi trường khác nhau gọi là?", options: ["Thường biến", "Mức phản ứng", "Kiểu hình", "Kiểu gene"], correctAnswer: 1 },
        { question: "[Nhận biết] Mức phản ứng của một kiểu gene do yếu tố nào quy định?", options: ["Môi trường", "Kiểu gene", "Điều kiện chăm sóc", "Thức ăn"], correctAnswer: 1 },
        { question: "[Nhận biết] Loại tính trạng nào thường có mức phản ứng rộng?", options: ["Tính trạng chất lượng", "Tính trạng số lượng", "Tính trạng màu sắc", "Tính trạng giới tính"], correctAnswer: 1 },
        { question: "[Nhận biết] Hiện tượng một kiểu gene có thể thay đổi kiểu hình trước các điều kiện môi trường khác nhau gọi là?", options: ["Sự mềm dẻo kiểu hình", "Sự đột biến gene", "Sự liên kết gene", "Sự đa hiệu của gene"], correctAnswer: 0 },
        { question: "[Nhận biết] Ví dụ nào sau đây là thường biến?", options: ["Lợn con có 5 chân", "Cây rau mác có lá khác nhau khi mọc ở các môi trường nước khác nhau", "Người bị bệnh mù màu", "Bò có 2 đầu"], correctAnswer: 1 },
        { question: "[Nhận biết] Mức phản ứng có di truyền được không?", options: ["Có", "Không", "Tùy loài", "Chỉ di truyền ở thực vật"], correctAnswer: 0 },
        { question: "[Nhận biết] Thường biến có ý nghĩa gì đối với sinh vật?", options: ["Tạo ra loài mới", "Giúp sinh vật thích nghi với sự thay đổi của môi trường", "Làm thay đổi kiểu gene", "Gây hại cho sinh vật"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao thường biến không di truyền được?", options: ["Vì nó là những biến đổi ở kiểu gene", "Vì nó chỉ là những biến đổi ở kiểu hình, không liên quan đến kiểu gene", "Vì nó xảy ra quá nhanh", "Vì nó chỉ xảy ra ở tế bào sinh dưỡng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự mềm dẻo kiểu hình có lợi cho sinh vật vì?", options: ["Nó làm tăng số lượng NST", "Nó giúp sinh vật phản ứng kịp thời trước những thay đổi của môi trường", "Nó tạo ra nhiều đột biến", "Nó giúp sinh vật sinh sản nhanh hơn"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao các giống lúa năng suất cao lại cần chế độ chăm sóc tốt?", options: ["Để thay đổi kiểu gene của chúng", "Để chúng biểu hiện tối đa tiềm năng năng suất trong giới hạn mức phản ứng", "Để tạo ra thường biến có lợi", "Để ngăn chặn đột biến"], correctAnswer: 1 },
        { question: "[Thông hiểu] Mức phản ứng rộng giúp sinh vật?", options: ["Dễ bị tuyệt chủng", "Dễ dàng thích nghi với môi trường có điều kiện thay đổi", "Luôn giữ nguyên kiểu hình", "Chỉ sống được ở một nơi"], correctAnswer: 1 },
        { question: "[Thông hiểu] Mối quan hệ giữa kiểu gene, môi trường và kiểu hình được thể hiện như thế nào?", options: ["Kiểu gene quy định kiểu hình", "Môi trường quy định kiểu hình", "Kiểu gene quy định khả năng phản ứng, môi trường xác định kiểu hình cụ thể", "Kiểu hình quy định kiểu gene"], correctAnswer: 2 },
        { question: "[Thông hiểu] Tại sao tính trạng chất lượng (như màu lông, nhóm máu) lại có mức phản ứng hẹp?", options: ["Vì chúng không quan trọng", "Vì chúng phụ thuộc chủ yếu vào kiểu gene, ít chịu ảnh hưởng của môi trường", "Vì chúng dễ bị đột biến", "Vì chúng di truyền ngoài nhân"], correctAnswer: 1 },
        { question: "[Thông hiểu] Để xác định mức phản ứng của một kiểu gene, người ta cần?", options: ["Tạo ra các cá thể có kiểu gene giống hệt nhau và nuôi trong các môi trường khác nhau", "Lai các cá thể khác nhau", "Gây đột biến", "Quan sát trong tự nhiên"], correctAnswer: 0 },
        { question: "[Thông hiểu] Thường biến và đột biến khác nhau cơ bản ở điểm nào?", options: ["Thường biến di truyền, đột biến không di truyền", "Thường biến không di truyền, đột biến di truyền", "Thường biến có hại, đột biến có lợi", "Thường biến xảy ra ở nhân, đột biến ở tế bào chất"], correctAnswer: 1 },
        { question: "[Thông hiểu] Một giống tốt nếu không được chăm sóc tốt thì?", options: ["Sẽ biến thành giống xấu", "Sẽ không đạt được năng suất tối đa", "Sẽ bị đột biến", "Sẽ chết ngay lập tức"], correctAnswer: 1 },
        { question: "[Thông hiểu] Ý nghĩa của việc nghiên cứu mức phản ứng trong sản xuất nông nghiệp là gì?", options: ["Để thay đổi kiểu gene cây trồng", "Để xác định giới hạn năng suất và đề ra biện pháp kỹ thuật phù hợp", "Để tạo ra nhiều thường biến", "Để giảm chi phí phân bón"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Ở thỏ Himalaya, màu lông ở các đầu mút cơ thể (tai, chân, đuôi) có màu đen khi ở nhiệt độ thấp. Đây là ví dụ về?", options: ["Đột biến", "Thường biến", "Liên kết gene", "Tương tác gene"], correctAnswer: 1 },
        { question: "[Vận dụng] Một giống lúa có mức phản ứng về năng suất từ 5 tấn đến 8 tấn/ha. Để đạt 8 tấn/ha, nông dân cần làm gì?", options: ["Thay đổi kiểu gene của giống lúa", "Cải thiện kỹ thuật canh tác và điều kiện môi trường", "Chờ đợi đột biến xảy ra", "Sử dụng nhiều thuốc trừ sâu"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu nuôi các con gà có cùng kiểu gene trong các điều kiện thức ăn khác nhau, chúng có khối lượng khác nhau. Khối lượng gà là tính trạng?", options: ["Có mức phản ứng hẹp", "Có mức phản ứng rộng", "Không có mức phản ứng", "Chỉ do môi trường quyết định"], correctAnswer: 1 },
        { question: "[Vận dụng] Hiện tượng 'tỉa cành tự nhiên' ở rừng cây là kết quả của?", options: ["Thường biến", "Đột biến", "Sự cạnh tranh và ảnh hưởng của ánh sáng", "Di truyền liên kết"], correctAnswer: 2 },
        { question: "[Vận dụng] Tại sao người ta thường nói 'Nhất nước, nhì phân, tam cần, tứ giống' trong nông nghiệp?", options: ["Vì giống không quan trọng", "Vì môi trường (nước, phân, cần) quyết định sự biểu hiện của giống", "Vì môi trường làm thay đổi giống", "Vì giống chỉ chiếm 25% năng suất"], correctAnswer: 1 },
        { question: "[Vận dụng] Một người bị sạm da sau khi đi tắm biển. Đây là hiện tượng?", options: ["Đột biến gene", "Thường biến", "Biến dị tổ hợp", "Di truyền ngoài nhân"], correctAnswer: 1 },
        { question: "[Vận dụng] Để tăng năng suất cây trồng, con người có thể tác động vào?", options: ["Kiểu gene (chọn giống)", "Môi trường (kỹ thuật canh tác)", "Cả kiểu gene và môi trường", "Không thể tác động"], correctAnswer: 2 },
        { question: "[Vận dụng] Tại sao các cây hoa cẩm tú cầu có cùng kiểu gene nhưng lại có màu hoa khác nhau (lam, tím, hồng) tùy vào độ pH của đất?", options: ["Do đột biến gene", "Do sự biểu hiện của gene phụ thuộc vào môi trường (độ pH)", "Do lai giống", "Do gene nhảy"], correctAnswer: 1 },
        { question: "[Vận dụng] Trong chăn nuôi, nếu muốn tăng sản lượng trứng, người ta nên chọn giống có?", options: ["Mức phản ứng hẹp về sản lượng trứng", "Mức phản ứng rộng về sản lượng trứng", "Không quan tâm đến mức phản ứng", "Chỉ quan tâm đến màu lông"], correctAnswer: 1 },
        { question: "[Vận dụng] Thường biến giúp sinh vật thích nghi nhưng tại sao nó không phải là nguyên liệu cho tiến hóa?", options: ["Vì nó có hại", "Vì nó không di truyền nên không làm thay đổi vốn gene của quần thể", "Vì nó xảy ra quá chậm", "Vì nó chỉ có ở cá thể già"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Kiểu hình là kết quả của sự tương tác giữa kiểu gene và môi trường.", correctAnswer: true },
        { question: "[Nhận biết] Thường biến là những biến đổi di truyền được.", correctAnswer: false },
        { question: "[Nhận biết] Mức phản ứng là tập hợp các kiểu hình của cùng một kiểu gene.", correctAnswer: true },
        { question: "[Nhận biết] Tính trạng số lượng thường có mức phản ứng hẹp.", correctAnswer: false },
        { question: "[Nhận biết] Thường biến giúp sinh vật thích nghi với môi trường.", correctAnswer: true },
        { question: "[Nhận biết] Mức phản ứng do kiểu gene quy định.", correctAnswer: true },
        { question: "[Nhận biết] Thường biến xảy ra đồng loạt và định hướng.", correctAnswer: true },
        { question: "[Nhận biết] Kiểu gene quy định giới hạn năng suất của sinh vật.", correctAnswer: true },
        { question: "[Nhận biết] Sự mềm dẻo kiểu hình là hiện tượng một kiểu gene cho nhiều kiểu hình.", correctAnswer: true },
        { question: "[Nhận biết] Thường biến làm thay đổi cấu trúc của gene.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Thường biến không là nguyên liệu cho quá trình tiến hóa.", correctAnswer: true },
        { question: "[Thông hiểu] Mức phản ứng rộng giúp sinh vật có phạm vi phân bố rộng.", correctAnswer: true },
        { question: "[Thông hiểu] Các tính trạng chất lượng ít chịu ảnh hưởng của môi trường hơn tính trạng số lượng.", correctAnswer: true },
        { question: "[Thông hiểu] Để đạt năng suất cao, cần có cả giống tốt và kỹ thuật chăm sóc phù hợp.", correctAnswer: true },
        { question: "[Thông hiểu] Thường biến là những biến đổi đột ngột và vô hướng.", correctAnswer: false },
        { question: "[Thông hiểu] Mức phản ứng có thể thay đổi được bằng cách cải thiện môi trường.", correctAnswer: false },
        { question: "[Thông hiểu] Sự mềm dẻo kiểu hình giúp sinh vật tồn tại trong môi trường biến động.", correctAnswer: true },
        { question: "[Thông hiểu] Kiểu hình của một cá thể có thể thay đổi trong suốt đời sống của nó.", correctAnswer: true },
        { question: "[Thông hiểu] Thường biến là kết quả của sự tự điều chỉnh của cơ thể.", correctAnswer: true },
        { question: "[Thông hiểu] Mức phản ứng hẹp thường gặp ở các tính trạng năng suất.", correctAnswer: false },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Màu lông thỏ Himalaya thay đổi theo nhiệt độ là một thường biến.", correctAnswer: true },
        { question: "[Vận dụng] Kỹ thuật canh tác chỉ có tác dụng khi giống lúa có tiềm năng năng suất cao.", correctAnswer: true },
        { question: "[Vận dụng] Việc rèn luyện thân thể giúp cơ bắp phát triển là một ví dụ về thường biến.", correctAnswer: true },
        { question: "[Vận dụng] Nếu hai cây có kiểu gene khác nhau trồng trong cùng một môi trường thì kiểu hình chắc chắn giống nhau.", correctAnswer: false },
        { question: "[Vận dụng] Mức phản ứng quy định giới hạn tối đa của năng suất.", correctAnswer: true },
        { question: "[Vận dụng] Thường biến không làm thay đổi tần số allele của quần thể.", correctAnswer: true },
        { question: "[Vận dụng] Tính trạng nhóm máu ở người có mức phản ứng rất hẹp.", correctAnswer: true },
        { question: "[Vận dụng] Sự thay đổi màu sắc da người theo cường độ ánh sáng mặt trời là thường biến.", correctAnswer: true },
        { question: "[Vận dụng] Trong chọn giống, người ta ưu tiên những giống có mức phản ứng rộng đối với các tính trạng mong muốn.", correctAnswer: true },
        { question: "[Vận dụng] Thường biến giúp sinh vật vượt qua những điều kiện khắc nghiệt tạm thời.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Kiểu hình được tạo nên bởi sự tương tác giữa kiểu gene và yếu tố nào?", correctAnswer: "Môi trường" },
        { question: "[Nhận biết] Những biến đổi kiểu hình không di truyền được gọi là gì?", correctAnswer: "Thường biến" },
        { question: "[Nhận biết] Tập hợp các kiểu hình của một kiểu gene trong các môi trường khác nhau gọi là gì?", correctAnswer: "Mức phản ứng" },
        { question: "[Nhận biết] Tính trạng nào thường có mức phản ứng rộng: số lượng hay chất lượng?", correctAnswer: "Số lượng" },
        { question: "[Nhận biết] Thường biến có di truyền được không?", correctAnswer: "Không" },
        { question: "[Nhận biết] Mức phản ứng do yếu tố nào quy định?", correctAnswer: "Kiểu gene" },
        { question: "[Nhận biết] Hiện tượng một kiểu gene có thể thay đổi kiểu hình linh hoạt gọi là gì?", correctAnswer: "Mềm dẻo kiểu hình" },
        { question: "[Nhận biết] Thường biến có tính chất đồng loạt hay riêng lẻ?", correctAnswer: "Đồng loạt" },
        { question: "[Nhận biết] Mức phản ứng có di truyền được không?", correctAnswer: "Có" },
        { question: "[Nhận biết] Kiểu gene quy định điều gì đối với tính trạng?", correctAnswer: "Khả năng phản ứng (hoặc Mức phản ứng)" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao thường biến lại có lợi cho sinh vật?", correctAnswer: "Giúp thích nghi với môi trường" },
        { question: "[Thông hiểu] Tại sao tính trạng chất lượng lại có mức phản ứng hẹp?", correctAnswer: "Do phụ thuộc chủ yếu vào kiểu gene" },
        { question: "[Thông hiểu] Nêu mối quan hệ giữa kiểu gene, môi trường và kiểu hình bằng một công thức đơn giản.", correctAnswer: "KG + MT -> KH" },
        { question: "[Thông hiểu] Tại sao thường biến không phải là nguyên liệu cho tiến hóa?", correctAnswer: "Vì không di truyền" },
        { question: "[Thông hiểu] Làm thế nào để xác định mức phản ứng của một giống?", correctAnswer: "Nuôi/trồng trong các môi trường khác nhau" },
        { question: "[Thông hiểu] Tại sao cùng một giống lúa nhưng trồng ở các vùng khác nhau lại có năng suất khác nhau?", correctAnswer: "Do ảnh hưởng của môi trường" },
        { question: "[Thông hiểu] Ý nghĩa của mức phản ứng trong chọn giống là gì?", correctAnswer: "Xác định giới hạn năng suất" },
        { question: "[Thông hiểu] Thường biến khác đột biến ở điểm cơ bản nào?", correctAnswer: "Tính di truyền" },
        { question: "[Thông hiểu] Sự mềm dẻo kiểu hình phụ thuộc vào yếu tố nào?", correctAnswer: "Kiểu gene và môi trường" },
        { question: "[Thông hiểu] Tại sao các tính trạng số lượng lại dễ thay đổi?", correctAnswer: "Do mức phản ứng rộng" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một giống bò có mức phản ứng về sản lượng sữa từ 10-20 lít/ngày. Con số 20 lít thể hiện điều gì?", correctAnswer: "Giới hạn năng suất tối đa" },
        { question: "[Vận dụng] Hiện tượng tắc kè hoa đổi màu theo môi trường là ví dụ của cái gì?", correctAnswer: "Thường biến" },
        { question: "[Vận dụng] Để tăng sản lượng lúa, ngoài việc chọn giống tốt, ta cần chú ý đến yếu tố nào?", correctAnswer: "Kỹ thuật canh tác (Môi trường)" },
        { question: "[Vận dụng] Tại sao trẻ em suy dinh dưỡng lại thấp bé dù bố mẹ cao lớn?", correctAnswer: "Do môi trường dinh dưỡng không thuận lợi" },
        { question: "[Vận dụng] Một người tập thể hình có cơ bắp nở nang. Nếu người này ngừng tập, cơ bắp có giữ nguyên không?", correctAnswer: "Không" },
        { question: "[Vận dụng] Tại sao các giống cây trồng nhập nội thường khó đạt năng suất như ở quê hương chúng?", correctAnswer: "Do môi trường mới không phù hợp" },
        { question: "[Vận dụng] Nếu muốn duy trì một đặc điểm tốt do thường biến tạo ra, ta phải làm gì?", correctAnswer: "Duy trì điều kiện môi trường đó" },
        { question: "[Vận dụng] Tính trạng nhóm máu có mức phản ứng rộng hay hẹp?", correctAnswer: "Hẹp" },
        { question: "[Vận dụng] Thường biến có làm thay đổi kiểu gene không?", correctAnswer: "Không" },
        { question: "[Vận dụng] Tại sao các cây rau muống mọc dưới nước lại có thân dài và rỗng hơn trên cạn?", correctAnswer: "Thường biến để thích nghi" }
      ],
      essay: [
        { question: "Phân tích mối quan hệ giữa kiểu gene, môi trường và kiểu hình. Tại sao trong sản xuất nông nghiệp, người ta lại nói 'Giống là tiền đề, kỹ thuật là điều kiện'?", suggestedAnswer: "Kiểu gene quy định khả năng phản ứng, môi trường xác định kiểu hình cụ thể. Giống (kiểu gene) quyết định giới hạn năng suất tối đa, kỹ thuật (môi trường) giúp giống đạt được giới hạn đó. Nếu giống xấu thì kỹ thuật tốt cũng không đạt năng suất cao; nếu giống tốt mà kỹ thuật kém thì cũng lãng phí tiềm năng của giống." }
      ]
    }
  },
  {
    id: "12-13",
    title: "Bài 13: Thực hành: Lai giống",
    description: "Thực hành quan sát và tính toán kết quả lai giống.",
    content: "Bài thực hành giúp học sinh củng cố kiến thức về các quy luật di truyền thông qua việc quan sát các tính trạng và tính toán tỉ lệ phân li. \n\n1. Mục tiêu: \n- Biết cách tiến hành lai giống ở thực vật hoặc động vật (thường là ruồi giấm hoặc đậu Hà Lan). \n- Biết cách thống kê, tính toán tỉ lệ kiểu hình và kiểu gene ở đời con. \n- Giải thích kết quả thí nghiệm dựa trên các quy luật di truyền đã học. \n\n2. Nội dung: \n- Quan sát các tính trạng tương phản. \n- Lập bảng thống kê kết quả lai. \n- Sử dụng công thức xác suất để dự đoán kết quả. \n\n3. Ý nghĩa: Rèn luyện kỹ năng thực hành, tư duy logic và khả năng vận dụng lý thuyết vào thực tiễn.",
    keyPoints: [
      "Kỹ năng quan sát và phân loại tính trạng.",
      "Phương pháp thống kê và xử lý số liệu thực nghiệm.",
      "Vận dụng quy luật Mendel, liên kết gene và hoán vị gene để giải thích kết quả."
    ],
    mindMap: {
      id: "root-12-13",
      label: "Thực hành lai giống",
      children: [
        { id: "th13-1", label: "Chuẩn bị", children: [{ id: "th13-1-1", label: "Dụng cụ" }, { id: "th13-1-2", label: "Mẫu vật" }] },
        { id: "th13-2", label: "Tiến hành", children: [{ id: "th13-2-1", label: "Lai giống" }, { id: "th13-2-2", label: "Theo dõi" }] },
        { id: "th13-3", label: "Báo cáo", children: [{ id: "th13-3-1", label: "Thống kê" }, { id: "th13-3-2", label: "Kết luận" }] }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Mục đích chính của bài thực hành lai giống là gì?", options: ["Tạo ra loài mới", "Củng cố kiến thức về quy luật di truyền", "Thay đổi kiểu gene sinh vật", "Sản xuất lương thực"], correctAnswer: 1 },
        { question: "[Nhận biết] Đối tượng thường được dùng trong thực hành lai giống ở động vật là?", options: ["Voi", "Ruồi giấm", "Cá voi", "Hổ"], correctAnswer: 1 },
        { question: "[Nhận biết] Trong thực hành, bước đầu tiên cần làm là?", options: ["Tính toán kết quả", "Chuẩn bị mẫu vật và dụng cụ", "Viết báo cáo", "Lai các cá thể F1"], correctAnswer: 1 },
        { question: "[Nhận biết] Để thống kê kết quả lai, người ta thường dùng?", options: ["Thước kẻ", "Bảng ghi chép và máy tính", "Kính hiển vi", "Ống nghiệm"], correctAnswer: 1 },
        { question: "[Nhận biết] Tính trạng tương phản là?", options: ["Hai trạng thái khác nhau của cùng một tính trạng", "Hai tính trạng hoàn toàn khác nhau", "Tính trạng chỉ có ở con đực", "Tính trạng không di truyền"], correctAnswer: 0 },
        { question: "[Nhận biết] Trong thí nghiệm của Mendel, ông đã lai đối tượng nào?", options: ["Ruồi giấm", "Đậu Hà Lan", "Ngô", "Chuột"], correctAnswer: 1 },
        { question: "[Nhận biết] Kết quả thực hành lai giống thường được trình bày dưới dạng?", options: ["Một bài thơ", "Bản báo cáo thực hành", "Một bức tranh", "Một đoạn video"], correctAnswer: 1 },
        { question: "[Nhận biết] Dụng cụ nào cần thiết để quan sát các đặc điểm nhỏ của ruồi giấm?", options: ["Kính lúp hoặc kính hiển vi soi nổi", "Ống nhòm", "Thước dây", "Cân tiểu ly"], correctAnswer: 0 },
        { question: "[Nhận biết] Tỉ lệ 3:1 ở F2 là kết quả của phép lai mấy cặp tính trạng?", options: ["1 cặp", "2 cặp", "3 cặp", "Nhiều cặp"], correctAnswer: 0 },
        { question: "[Nhận biết] Phép lai phân tích là lai giữa cá thể mang tính trạng trội với?", options: ["Cá thể đồng hợp trội", "Cá thể đồng hợp lặn", "Cá thể dị hợp", "Cá thể bất kỳ"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao cần phải sử dụng số lượng mẫu lớn trong thực hành lai giống?", options: ["Để tốn nhiều thời gian hơn", "Để kết quả thống kê chính xác và sát với quy luật xác suất", "Để dễ quan sát", "Để khoe khoang"], correctAnswer: 1 },
        { question: "[Thông hiểu] Nếu kết quả thực nghiệm cho tỉ lệ 1:1, ta có thể dự đoán đây là kết quả của?", options: ["Phép lai một cặp tính trạng F1 x F1", "Phép lai phân tích cá thể dị hợp 1 cặp gene", "Tương tác gene 9:7", "Liên kết gene hoàn toàn"], correctAnswer: 1 },
        { question: "[Thông hiểu] Việc khử nhị ở hoa chưa thụ phấn trong lai giống thực vật nhằm mục đích?", options: ["Làm hoa đẹp hơn", "Ngăn chặn sự tự thụ phấn ngoài ý muốn", "Giúp hoa nhanh nở", "Tăng số lượng hạt"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao ruồi giấm lại là đối tượng lý tưởng cho thực hành di truyền?", options: ["Vì chúng to lớn", "Vì chúng có vòng đời ngắn, dễ nuôi và bộ NST đơn giản", "Vì chúng không bay được", "Vì chúng có màu sắc sặc sỡ"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự khác biệt giữa kết quả lý thuyết và kết quả thực hành thường do?", options: ["Sai số ngẫu nhiên và kích thước mẫu chưa đủ lớn", "Lý thuyết sai", "Sinh vật cố tình làm khác", "Môi trường không có ảnh hưởng"], correctAnswer: 0 },
        { question: "[Thông hiểu] Khi quan sát tỉ lệ 9:3:3:1 ở đời con, ta kết luận các gene di truyền theo quy luật?", options: ["Phân li", "Phân li độc lập", "Liên kết gene", "Di truyền ngoài nhân"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vai trò của việc lập sơ đồ lai trong thực hành là gì?", options: ["Để trang trí báo cáo", "Để dự đoán và giải thích kết quả thực nghiệm", "Để tính toán số lượng thức ăn", "Để xác định tuổi của sinh vật"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao phải chọn các dòng thuần chủng khi bắt đầu thí nghiệm lai?", options: ["Để kết quả đời F1 đồng nhất và dễ theo dõi", "Để tiết kiệm chi phí", "Vì không có dòng khác", "Để sinh vật khỏe hơn"], correctAnswer: 0 },
        { question: "[Thông hiểu] Trong thực hành, nếu tỉ lệ thu được là 9:7, ta nghĩ ngay đến hiện tượng?", options: ["Phân li độc lập", "Tương tác bổ sung", "Tương tác cộng gộp", "Hoán vị gene"], correctAnswer: 1 },
        { question: "[Thông hiểu] Việc ghi chép tỉ mỉ từng cá thể ở đời con giúp?", options: ["Làm đầy cuốn sổ", "Tránh bỏ sót dữ liệu và đảm bảo tính khách quan của thí nghiệm", "Làm giáo viên hài lòng", "Tăng năng suất lao động"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Trong một thí nghiệm lai đậu Hà Lan, thu được 752 hạt vàng và 248 hạt xanh. Tỉ lệ này xấp xỉ là?", options: ["1:1", "3:1", "2:1", "9:7"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu lai hai cây hoa hồng (dị hợp) thu được 400 cây con. Theo lý thuyết, số cây hoa trắng (lặn) là bao nhiêu?", options: ["100", "200", "300", "400"], correctAnswer: 0 },
        { question: "[Vận dụng] Một học sinh lai ruồi giấm thân xám với thân đen thu được 100% thân xám. Khi cho F1 lai với nhau thu được 305 xám : 95 đen. Kiểu gen của P là?", options: ["AA x aa", "Aa x Aa", "AA x Aa", "aa x aa"], correctAnswer: 0 },
        { question: "[Vận dụng] Để kiểm tra một cây ngô hạt vàng là thuần chủng hay không, em sẽ làm gì?", options: ["Tự thụ phấn cho cây đó", "Lai với cây hạt xanh (lặn)", "Cả A và B đều đúng", "Quan sát màu sắc lá"], correctAnswer: 2 },
        { question: "[Vận dụng] Trong thực hành, nếu thu được tỉ lệ 1:2:1, đây có thể là hiện tượng?", options: ["Trội hoàn toàn", "Trội không hoàn toàn", "Tương tác cộng gộp", "Liên kết gene"], correctAnswer: 1 },
        { question: "[Vận dụng] Một nhóm thực hành thu được 160 cá thể F2, trong đó có 10 cá thể mang kiểu hình lặn về 2 tính trạng. Tỉ lệ này xấp xỉ với?", options: ["1/16", "1/4", "3/16", "9/16"], correctAnswer: 0 },
        { question: "[Vận dụng] Khi làm báo cáo thực hành, em tính được tỉ lệ 2.9 : 1.1. Em nên kết luận tỉ lệ này tuân theo quy luật nào?", options: ["Quy luật phân li 3:1", "Quy luật phân li 1:1", "Quy luật tương tác 9:7", "Không có quy luật nào"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu muốn tạo ra 100% đời con có kiểu hình giống nhau từ 2 bố mẹ khác nhau, em nên chọn P như thế nào?", options: ["Dị hợp x Dị hợp", "Thuần chủng tương phản", "Dị hợp x Lặn", "Bất kỳ"], correctAnswer: 1 },
        { question: "[Vận dụng] Trong thí nghiệm lai 2 cặp tính trạng, nếu F2 thu được 4 loại kiểu hình với tỉ lệ 1:1:1:1, điều này chứng tỏ?", options: ["P thuần chủng", "F1 lai phân tích", "F1 tự thụ phấn", "Có hoán vị gene"], correctAnswer: 1 },
        { question: "[Vận dụng] Một học sinh quan sát thấy ở đời con có sự xuất hiện của các kiểu hình khác bố mẹ. Hiện tượng này gọi là?", options: ["Thường biến", "Biến dị tổ hợp", "Đột biến", "Liên kết gene"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Thực hành lai giống chỉ có thể thực hiện trên máy tính.", correctAnswer: false },
        { question: "[Nhận biết] Ruồi giấm là mẫu vật phổ biến trong di truyền học.", correctAnswer: true },
        { question: "[Nhận biết] Phép lai phân tích giúp xác định kiểu gen của cá thể trội.", correctAnswer: true },
        { question: "[Nhận biết] Tỉ lệ 3:1 là tỉ lệ kiểu hình ở đời F1.", correctAnswer: false },
        { question: "[Nhận biết] Dòng thuần chủng là dòng có kiểu gen đồng hợp.", correctAnswer: true },
        { question: "[Nhận biết] Thống kê số liệu là bước không quan trọng trong thực hành.", correctAnswer: false },
        { question: "[Nhận biết] Mendel đã sử dụng phương pháp phân tích các thế hệ lai.", correctAnswer: true },
        { question: "[Nhận biết] Tính trạng trội luôn xuất hiện ở F1 khi lai P thuần chủng tương phản.", correctAnswer: true },
        { question: "[Nhận biết] Báo cáo thực hành cần có phần kết luận và giải thích.", correctAnswer: true },
        { question: "[Nhận biết] Lai giống giúp con người tạo ra các giống mới có năng suất cao.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Kết quả thực nghiệm luôn luôn khớp 100% với lý thuyết.", correctAnswer: false },
        { question: "[Thông hiểu] Số lượng mẫu càng lớn thì sai số thống kê càng nhỏ.", correctAnswer: true },
        { question: "[Thông hiểu] Khử nhị ở hoa cái giúp ngăn chặn sự tự thụ phấn.", correctAnswer: true },
        { question: "[Thông hiểu] Tỉ lệ 9:3:3:1 chứng tỏ các cặp gene phân li độc lập.", correctAnswer: true },
        { question: "[Thông hiểu] Biến dị tổ hợp là nguyên liệu quan trọng cho chọn giống.", correctAnswer: true },
        { question: "[Thông hiểu] Lai phân tích chỉ thực hiện được ở thực vật.", correctAnswer: false },
        { question: "[Thông hiểu] Việc sử dụng xác suất giúp dự đoán kết quả lai giống.", correctAnswer: true },
        { question: "[Thông hiểu] Ruồi giấm đực không có hiện tượng hoán vị gene.", correctAnswer: true },
        { question: "[Thông hiểu] Thực hành lai giống giúp học sinh hiểu rõ hơn về bản chất của di truyền.", correctAnswer: true },
        { question: "[Thông hiểu] Các tính trạng tương phản giúp dễ dàng phân loại kiểu hình.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Thu được 301 hạt vàng và 99 hạt xanh thì tỉ lệ là 3:1.", correctAnswer: true },
        { question: "[Vận dụng] Lai Aa x Aa thu được 400 hạt thì có khoảng 100 hạt aa.", correctAnswer: true },
        { question: "[Vận dụng] Nếu F2 thu được 100% một loại kiểu hình thì P chắc chắn là đồng hợp.", correctAnswer: true },
        { question: "[Vận dụng] Tỉ lệ 1:1:1:1 ở đời con lai phân tích chứng tỏ F1 dị hợp 2 cặp gene phân li độc lập.", correctAnswer: true },
        { question: "[Vận dụng] Hoán vị gene làm tăng số lượng các loại kiểu hình ở đời con.", correctAnswer: true },
        { question: "[Vận dụng] Việc chọn mẫu vật có vòng đời ngắn giúp rút ngắn thời gian thực hành.", correctAnswer: true },
        { question: "[Vận dụng] Nếu kết quả là 100% thân xám thì thân đen là tính trạng trội.", correctAnswer: false },
        { question: "[Vận dụng] Thống kê 10 cá thể sẽ cho kết quả chính xác hơn 1000 cá thể.", correctAnswer: false },
        { question: "[Vận dụng] Lai thuận và lai nghịch cho kết quả giống nhau chứng tỏ gene nằm trên NST thường.", correctAnswer: true },
        { question: "[Vận dụng] Thực hành lai giống đòi hỏi sự kiên trì và tỉ mỉ.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Đối tượng thí nghiệm nổi tiếng của Mendel là cây gì?", correctAnswer: "Đậu Hà Lan" },
        { question: "[Nhận biết] Đối tượng thí nghiệm nổi tiếng của Morgan là con gì?", correctAnswer: "Ruồi giấm" },
        { question: "[Nhận biết] Tỉ lệ kiểu hình ở F2 trong phép lai 1 cặp tính trạng của Mendel là bao nhiêu?", correctAnswer: "3:1" },
        { question: "[Nhận biết] Phép lai dùng để kiểm tra kiểu gen của cá thể trội gọi là gì?", correctAnswer: "Lai phân tích" },
        { question: "[Nhận biết] Tỉ lệ kiểu hình ở F2 trong phép lai 2 cặp tính trạng phân li độc lập là gì?", correctAnswer: "9:3:3:1" },
        { question: "[Nhận biết] Thế hệ con của phép lai P gọi là gì?", correctAnswer: "F1" },
        { question: "[Nhận biết] Kiểu gen chứa 2 allele giống nhau gọi là gì?", correctAnswer: "Đồng hợp" },
        { question: "[Nhận biết] Kiểu gen chứa 2 allele khác nhau gọi là gì?", correctAnswer: "Dị hợp" },
        { question: "[Nhận biết] Trạng thái biểu hiện của tính trạng ở F1 khi lai P thuần chủng tương phản gọi là tính trạng gì?", correctAnswer: "Trội" },
        { question: "[Nhận biết] Bước cuối cùng của một bài thực hành là gì?", correctAnswer: "Viết báo cáo" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao cần phải lai nhiều lần và lấy số lượng lớn?", correctAnswer: "Để giảm sai số thống kê" },
        { question: "[Thông hiểu] Ý nghĩa của việc lai phân tích là gì?", correctAnswer: "Xác định kiểu gen" },
        { question: "[Thông hiểu] Tại sao ruồi giấm lại được chọn để nghiên cứu liên kết gene?", correctAnswer: "Vòng đời ngắn, dễ nuôi, bộ NST ít" },
        { question: "[Thông hiểu] Biến dị tổ hợp xuất hiện do cơ chế nào trong giảm phân?", correctAnswer: "Phân li độc lập và trao đổi chéo" },
        { question: "[Thông hiểu] Tại sao kết quả thực tế thường chỉ xấp xỉ tỉ lệ lý thuyết?", correctAnswer: "Do tính ngẫu nhiên của sự thụ tinh" },
        { question: "[Thông hiểu] Mục đích của việc khử nhị ở hoa là gì?", correctAnswer: "Tránh tự thụ phấn" },
        { question: "[Thông hiểu] Tỉ lệ 1:1:1:1 trong lai phân tích cho biết điều gì về F1?", correctAnswer: "Dị hợp 2 cặp gene phân li độc lập" },
        { question: "[Thông hiểu] Làm thế nào để biết một tính trạng là trội hay lặn?", correctAnswer: "Dựa vào biểu hiện ở F1" },
        { question: "[Thông hiểu] Tại sao phải dùng dòng thuần chủng ở thế hệ P?", correctAnswer: "Để đảm bảo tính chính xác của quy luật" },
        { question: "[Thông hiểu] Thống kê số liệu giúp ích gì cho nhà khoa học?", correctAnswer: "Tìm ra quy luật di truyền" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Thu được 150 hạt vàng, 50 hạt xanh. Tỉ lệ là bao nhiêu?", correctAnswer: "3:1" },
        { question: "[Vận dụng] Lai Aa x aa thu được 100 cá thể. Số cá thể Aa dự kiến là bao nhiêu?", correctAnswer: "50" },
        { question: "[Vận dụng] Nếu F1 có 100% hoa đỏ, khi F1 tự thụ phấn, tỉ lệ hoa trắng ở F2 là bao nhiêu %?", correctAnswer: "25" },
        { question: "[Vận dụng] Lai 2 cặp tính trạng phân li độc lập, tỉ lệ kiểu hình mang 1 tính trạng trội là bao nhiêu %?", correctAnswer: "37.5" },
        { question: "[Vận dụng] Một nhóm thực hành đếm được 80 ruồi giấm, trong đó có 20 ruồi thân đen. Tỉ lệ ruồi thân xám là bao nhiêu %?", correctAnswer: "75" },
        { question: "[Vận dụng] Để có đời con 100% dị hợp, P phải có kiểu gen như thế nào?", correctAnswer: "AA x aa" },
        { question: "[Vận dụng] Nếu tỉ lệ thực tế là 2.8 : 1.2, em sẽ làm tròn thành tỉ lệ nào?", correctAnswer: "3:1" },
        { question: "[Vận dụng] Lai phân tích cơ thể dị hợp 2 cặp gene liên kết hoàn toàn cho tỉ lệ kiểu hình là gì?", correctAnswer: "1:1" },
        { question: "[Vận dụng] Có bao nhiêu loại giao tử được tạo ra từ cơ thể AaBb?", correctAnswer: "4" },
        { question: "[Vận dụng] Nếu F2 có 16 tổ hợp giao tử, F1 phải tạo ra bao nhiêu loại giao tử?", correctAnswer: "4" }
      ],
      essay: [
        { question: "Mô tả các bước tiến hành một thí nghiệm lai giống ở thực vật. Tại sao việc tuân thủ nghiêm ngặt các bước này lại quyết định sự thành công của thí nghiệm?", suggestedAnswer: "Các bước: Chọn dòng thuần, Khử nhị hoa mẹ, Thụ phấn nhân tạo, Theo dõi và thu hoạch hạt, Trồng hạt và thống kê kết quả. Tuân thủ nghiêm ngặt giúp loại bỏ các yếu tố gây nhiễu (như tự thụ phấn ngoài ý muốn), đảm bảo kết quả thu được phản ánh đúng quy luật di truyền đang nghiên cứu." }
      ]
    }
  },
  {
    id: "12-14",
    title: "Bài 14: Di truyền quần thể",
    description: "Cấu trúc di truyền của nhóm cá thể.",
    content: "Quần thể là một tập hợp các cá thể cùng loài, cùng sống trong một khoảng không gian xác định, vào một thời điểm xác định và có khả năng sinh sản để duy trì nòi giống. \n\n1. Các đặc trưng di truyền của quần thể: \n- Vốn gene: Tập hợp tất cả các allele của tất cả các locus trong quần thể. \n- Tần số allele: Tỉ lệ giữa số lượng một loại allele nào đó trên tổng số allele của locus đó trong quần thể. \n- Tần số kiểu gene: Tỉ lệ số cá thể có kiểu gene đó trên tổng số cá thể của quần thể. \n\n2. Cấu trúc di truyền của quần thể tự phối (Inbreeding): \n- Tần số kiểu gene dị hợp (Aa) giảm dần qua các thế hệ: (1/2)^n. \n- Tần số kiểu gene đồng hợp (AA, aa) tăng dần. \n- Hệ quả: Làm nghèo vốn gene, xuất hiện các tính trạng xấu do gene lặn biểu hiện. \n\n3. Cấu trúc di truyền của quần thể ngẫu phối (Random mating): \n- Định luật Hardy-Weinberg: Trong những điều kiện nhất định, tần số allele và tần số kiểu gene của một quần thể ngẫu phối được duy trì không đổi qua các thế hệ. \n- Công thức: p^2 AA + 2pq Aa + q^2 aa = 1 (với p + q = 1). \n- Điều kiện nghiệm đúng: Quần thể lớn, ngẫu phối, không có đột biến, không có chọn lọc tự nhiên, không có di nhập gene.",
    keyPoints: [
      "Quần thể là đơn vị sinh sản và tiến hóa của loài.",
      "Tự phối làm tăng đồng hợp, giảm dị hợp.",
      "Ngẫu phối duy trì trạng thái cân bằng di truyền theo định luật Hardy-Weinberg."
    ],
    mindMap: {
      id: "root-12-14",
      label: "Di truyền quần thể",
      children: [
        { id: "dtqt1", label: "Đặc trưng", children: [{ id: "dtqt1-1", label: "Vốn gene" }, { id: "dtqt1-2", label: "Tần số allele" }] },
        { id: "dtqt2", label: "Quần thể tự phối", children: [{ id: "dtqt2-1", label: "Aa giảm" }, { id: "dtqt2-2", label: "Đồng hợp tăng" }] },
        { id: "dtqt3", label: "Quần thể ngẫu phối", children: [{ id: "dtqt3-1", label: "Hardy-Weinberg" }, { id: "dtqt3-2", label: "Cân bằng di truyền" }] }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tập hợp tất cả các allele của tất cả các gene trong quần thể tại một thời điểm xác định gọi là?", options: ["Vốn gene", "Kiểu gene", "Kiểu hình", "Nhóm gene liên kết"], correctAnswer: 0 },
        { question: "[Nhận biết] Tỉ lệ số cá thể có một kiểu gene nhất định trên tổng số cá thể của quần thể gọi là?", options: ["Tần số allele", "Tần số kiểu gene", "Tần số đột biến", "Vốn gene"], correctAnswer: 1 },
        { question: "[Nhận biết] Trong quần thể tự phối, qua các thế hệ, tần số kiểu gene dị hợp sẽ?", options: ["Tăng dần", "Giảm dần", "Không đổi", "Biến động"], correctAnswer: 1 },
        { question: "[Nhận biết] Quần thể nào sau đây có cấu trúc di truyền thay đổi qua các thế hệ tự thụ phấn?", options: ["Quần thể ngẫu phối", "Quần thể tự thụ phấn", "Quần thể cân bằng", "Quần thể vi khuẩn"], correctAnswer: 1 },
        { question: "[Nhận biết] Định luật Hardy-Weinberg phản ánh trạng thái nào của quần thể?", options: ["Trạng thái đột biến", "Trạng thái cân bằng di truyền", "Trạng thái thoái hóa", "Trạng thái di nhập gene"], correctAnswer: 1 },
        { question: "[Nhận biết] Công thức của định luật Hardy-Weinberg đối với 1 locus có 2 allele là?", options: ["p + q = 1", "p^2 + 2pq + q^2 = 1", "p^2 + q^2 = 1", "p + 2pq + q = 1"], correctAnswer: 1 },
        { question: "[Nhận biết] Một trong những điều kiện nghiệm đúng của định luật Hardy-Weinberg là?", options: ["Quần thể có kích thước nhỏ", "Có sự chọn lọc tự nhiên gay gắt", "Quần thể phải ngẫu phối", "Thường xuyên có di nhập gene"], correctAnswer: 2 },
        { question: "[Nhận biết] Quần thể tự phối thường dẫn đến hiện tượng?", options: ["Ưu thế lai", "Thoái hóa giống", "Tăng sự đa dạng di truyền", "Loài mới xuất hiện"], correctAnswer: 1 },
        { question: "[Nhận biết] Tần số allele được tính bằng tỉ lệ giữa?", options: ["Số lượng allele đó trên tổng số allele của locus đó", "Số cá thể mang allele đó trên tổng số cá thể", "Số giao tử mang allele đó trên tổng số giao tử", "Cả A và C đều đúng"], correctAnswer: 3 },
        { question: "[Nhận biết] Quần thể là đơn vị nào của loài?", options: ["Đơn vị phân loại", "Đơn vị sinh thái", "Đơn vị sinh sản và tiến hóa", "Đơn vị cấu tạo"], correctAnswer: 2 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao quần thể tự phối lại làm tăng tỉ lệ đồng hợp?", options: ["Vì các cá thể có kiểu gene giống nhau lai với nhau", "Vì các allele trội át chế allele lặn", "Vì không có sự tổ hợp lại giữa các NST khác nhau", "Vì đột biến xảy ra nhiều hơn"], correctAnswer: 0 },
        { question: "[Thông hiểu] Ý nghĩa của định luật Hardy-Weinberg là gì?", options: ["Giải thích tại sao quần thể luôn biến đổi", "Cho thấy tần số allele và kiểu gene có thể duy trì ổn định qua các thế hệ", "Giúp xác định chính xác thời điểm xảy ra đột biến", "Chứng minh mọi quần thể đều cân bằng"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao thoái hóa giống lại thường xảy ra ở các loài tự thụ phấn nghiêm ngặt?", options: ["Do các gene lặn có hại có cơ hội biểu hiện ở trạng thái đồng hợp", "Do gene trội bị biến mất", "Do môi trường thay đổi", "Do thiếu hụt năng lượng"], correctAnswer: 0 },
        { question: "[Thông hiểu] Điều kiện 'quần thể có kích thước lớn' trong định luật Hardy-Weinberg nhằm?", options: ["Để dễ quan sát", "Để tránh các sai số ngẫu nhiên làm thay đổi tần số allele", "Để tăng khả năng đột biến", "Để thu hút nhiều cá thể di cư"], correctAnswer: 1 },
        { question: "[Thông hiểu] Trong một quần thể ngẫu phối cân bằng, nếu biết tần số kiểu hình lặn (aa), ta có thể tính được?", options: ["Tần số allele a", "Tần số allele p", "Tần số kiểu gene Aa", "Tất cả các giá trị trên"], correctAnswer: 3 },
        { question: "[Thông hiểu] Sự khác biệt cơ bản về mặt di truyền giữa quần thể tự phối và quần thể ngẫu phối là?", options: ["Tần số allele", "Sự thay đổi tần số kiểu gene qua các thế hệ", "Số lượng cá thể", "Khả năng thích nghi"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao ngẫu phối lại là nhân tố duy trì sự đa dạng di truyền?", options: ["Vì nó tạo ra vô số biến dị tổ hợp", "Vì nó ngăn chặn đột biến", "Vì nó làm tăng tần số allele trội", "Vì nó loại bỏ các cá thể yếu"], correctAnswer: 0 },
        { question: "[Thông hiểu] Một quần thể có cấu trúc 0.4AA : 0.4Aa : 0.2aa. Tần số allele A là?", options: ["0.4", "0.6", "0.8", "0.2"], correctAnswer: 1 },
        { question: "[Thông hiểu] Quần thể tự phối có làm thay đổi tần số allele không (nếu không có chọn lọc)?", options: ["Có, tăng allele trội", "Có, tăng allele lặn", "Không thay đổi", "Tùy môi trường"], correctAnswer: 2 },
        { question: "[Thông hiểu] Tại sao trong thực tế rất khó tìm được quần thể nào hoàn toàn thỏa mãn định luật Hardy-Weinberg?", options: ["Vì đột biến và chọn lọc luôn xảy ra", "Vì quần thể không bao giờ đủ lớn", "Vì sinh vật không bao giờ ngẫu phối", "Vì di cư là bắt buộc"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một quần thể tự thụ phấn có thế hệ xuất phát 100% Aa. Ở thế hệ F3, tỉ lệ kiểu gene Aa là?", options: ["1/2", "1/4", "1/8", "1/16"], correctAnswer: 2 },
        { question: "[Vận dụng] Quần thể ngẫu phối có p(A) = 0.7, q(a) = 0.3. Cấu trúc di truyền ở trạng thái cân bằng là?", options: ["0.49AA : 0.42Aa : 0.09aa", "0.7AA : 0.3aa", "0.5AA : 0.5aa", "0.25AA : 0.5Aa : 0.25aa"], correctAnswer: 0 },
        { question: "[Vận dụng] Trong một quần thể cân bằng, tỉ lệ người bị bạch tạng (aa) là 1/10000. Tần số allele a là?", options: ["0.1", "0.01", "0.001", "0.0001"], correctAnswer: 1 },
        { question: "[Vận dụng] Một quần thể có 0.2AA : 0.6Aa : 0.2aa. Sau một thế hệ tự thụ phấn, tỉ lệ Aa là?", options: ["0.6", "0.3", "0.15", "0.45"], correctAnswer: 1 },
        { question: "[Vận dụng] Quần thể nào sau đây đang ở trạng thái cân bằng di truyền?", options: ["0.5AA : 0.5aa", "0.36AA : 0.48Aa : 0.16aa", "0.4AA : 0.4Aa : 0.2aa", "100% Aa"], correctAnswer: 1 },
        { question: "[Vận dụng] Tần số allele a của quần thể có cấu trúc 0.5AA : 0.4Aa : 0.1aa là?", options: ["0.1", "0.2", "0.3", "0.5"], correctAnswer: 2 },
        { question: "[Vận dụng] Nếu một quần thể ngẫu phối có tần số allele A là 0.8 thì tỉ lệ kiểu gene dị hợp Aa khi cân bằng là?", options: ["0.16", "0.32", "0.64", "0.2"], correctAnswer: 1 },
        { question: "[Vận dụng] Một quần thể tự thụ phấn có P: 0.4AA : 0.4Aa : 0.2aa. Ở thế hệ F1, tỉ lệ kiểu gene AA là?", options: ["0.4", "0.5", "0.6", "0.1"], correctAnswer: 1 },
        { question: "[Vận dụng] Trong một quần thể cân bằng, tần số allele A = 0.6. Tỉ lệ kiểu hình trội là?", options: ["0.36", "0.64", "0.84", "0.16"], correctAnswer: 2 },
        { question: "[Vận dụng] Một quần thể có 1000 cá thể, trong đó có 400 cá thể AA, 400 cá thể Aa, 200 cá thể aa. Tần số allele A và a lần lượt là?", options: ["0.4 và 0.6", "0.6 và 0.4", "0.5 và 0.5", "0.8 và 0.2"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Vốn gene của quần thể là tập hợp các kiểu hình của quần thể đó.", correctAnswer: false },
        { question: "[Nhận biết] Quần thể tự phối làm tăng tỉ lệ đồng hợp và giảm tỉ lệ dị hợp.", correctAnswer: true },
        { question: "[Nhận biết] Định luật Hardy-Weinberg chỉ áp dụng cho quần thể ngẫu phối.", correctAnswer: true },
        { question: "[Nhận biết] Tần số allele là tỉ lệ một loại allele trên tổng số allele của locus đó.", correctAnswer: true },
        { question: "[Nhận biết] Quần thể tự thụ phấn qua nhiều thế hệ sẽ dẫn đến thoái hóa giống.", correctAnswer: true },
        { question: "[Nhận biết] Trong công thức p^2 + 2pq + q^2 = 1, 2pq đại diện cho tần số kiểu gene dị hợp.", correctAnswer: true },
        { question: "[Nhận biết] Quần thể ngẫu phối là quần thể mà các cá thể lựa chọn bạn tình một cách ngẫu nhiên.", correctAnswer: true },
        { question: "[Nhận biết] Tần số kiểu gene luôn bằng tần số allele.", correctAnswer: false },
        { question: "[Nhận biết] Một quần thể cân bằng di truyền thì tần số allele không đổi qua các thế hệ.", correctAnswer: true },
        { question: "[Nhận biết] Quần thể là đơn vị tiến hóa nhỏ nhất.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Quần thể tự phối làm nghèo vốn gene của quần thể.", correctAnswer: true },
        { question: "[Thông hiểu] Định luật Hardy-Weinberg giải thích tại sao các tính trạng lặn không bị biến mất khỏi quần thể.", correctAnswer: true },
        { question: "[Thông hiểu] Quần thể ngẫu phối tạo ra nguồn biến dị tổ hợp dồi dào.", correctAnswer: true },
        { question: "[Thông hiểu] Tần số allele chỉ thay đổi khi có các nhân tố tiến hóa tác động.", correctAnswer: true },
        { question: "[Thông hiểu] Quần thể tự thụ phấn luôn ở trạng thái cân bằng di truyền.", correctAnswer: false },
        { question: "[Thông hiểu] Điều kiện quần thể lớn giúp hạn chế sự biến động di truyền ngẫu nhiên.", correctAnswer: true },
        { question: "[Thông hiểu] Tần số kiểu gene dị hợp ở quần thể tự phối giảm đi một nửa sau mỗi thế hệ.", correctAnswer: true },
        { question: "[Thông hiểu] Trạng thái cân bằng di truyền giúp quần thể duy trì sự ổn định qua thời gian.", correctAnswer: true },
        { question: "[Thông hiểu] Mọi quần thể trong tự nhiên đều đạt trạng thái cân bằng Hardy-Weinberg.", correctAnswer: false },
        { question: "[Thông hiểu] Quần thể ngẫu phối là hệ thống mở về mặt di truyền.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một quần thể có p(A) = 0.5 thì tỉ lệ kiểu gene Aa khi cân bằng là 0.5.", correctAnswer: true },
        { question: "[Vận dụng] Quần thể tự thụ phấn có P: 100% Aa thì ở F2 tỉ lệ aa là 37.5%.", correctAnswer: true },
        { question: "[Vận dụng] Nếu tần số kiểu hình lặn là 9% thì tần số allele lặn là 0.3.", correctAnswer: true },
        { question: "[Vận dụng] Quần thể 0.4AA : 0.4Aa : 0.2aa có tần số allele A là 0.6.", correctAnswer: true },
        { question: "[Vận dụng] Một quần thể cân bằng có 16% cá thể aa thì có 48% cá thể Aa.", correctAnswer: true },
        { question: "[Vận dụng] Quần thể tự phối làm thay đổi tần số allele qua các thế hệ.", correctAnswer: false },
        { question: "[Vận dụng] Nếu p = 0.1 thì p^2 = 0.01.", correctAnswer: true },
        { question: "[Vận dụng] Quần thể ngẫu phối đạt trạng thái cân bằng chỉ sau một thế hệ ngẫu phối (với 1 locus 2 allele).", correctAnswer: true },
        { question: "[Vận dụng] Tần số allele A + a luôn bằng 1.", correctAnswer: true },
        { question: "[Vận dụng] Quần thể có cấu trúc 0.25AA : 0.5Aa : 0.25aa là quần thể cân bằng.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tập hợp các allele của quần thể gọi là gì?", correctAnswer: "Vốn gene" },
        { question: "[Nhận biết] Tỉ lệ một loại kiểu gene trên tổng số cá thể gọi là gì?", correctAnswer: "Tần số kiểu gene" },
        { question: "[Nhận biết] Quần thể nào có tỉ lệ dị hợp giảm dần qua các thế hệ?", correctAnswer: "Quần thể tự phối" },
        { question: "[Nhận biết] Tên định luật mô tả trạng thái cân bằng di truyền của quần thể ngẫu phối?", correctAnswer: "Hardy-Weinberg" },
        { question: "[Nhận biết] Trong công thức p+q=1, q đại diện cho tần số của allele nào?", correctAnswer: "Allele lặn" },
        { question: "[Nhận biết] Quần thể tự thụ phấn dẫn đến hiện tượng gì ở đời con?", correctAnswer: "Thoái hóa giống" },
        { question: "[Nhận biết] Đơn vị nhỏ nhất có thể tiến hóa là gì?", correctAnswer: "Quần thể" },
        { question: "[Nhận biết] Tần số kiểu gene đồng hợp tăng hay giảm trong quần thể tự phối?", correctAnswer: "Tăng" },
        { question: "[Nhận biết] Điều kiện quan trọng nhất để quần thể cân bằng di truyền là gì?", correctAnswer: "Ngẫu phối" },
        { question: "[Nhận biết] Vốn gene đặc trưng bởi tần số kiểu gene và tần số gì?", correctAnswer: "Tần số allele" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao tự thụ phấn lại gây thoái hóa giống?", correctAnswer: "Do gene lặn có hại biểu hiện" },
        { question: "[Thông hiểu] Tại sao ngẫu phối lại tạo ra nhiều biến dị tổ hợp?", correctAnswer: "Do sự tổ hợp ngẫu nhiên của các giao tử" },
        { question: "[Thông hiểu] Ý nghĩa của định luật Hardy-Weinberg trong thực tiễn là gì?", correctAnswer: "Dự đoán tần số allele và kiểu gene" },
        { question: "[Thông hiểu] Tại sao quần thể tự phối không làm thay đổi tần số allele?", correctAnswer: "Vì không có sự đào thải hay ưu tiên allele nào" },
        { question: "[Thông hiểu] Nêu một điều kiện để quần thể đạt trạng thái cân bằng di truyền.", correctAnswer: "Kích thước lớn (hoặc Ngẫu phối...)" },
        { question: "[Thông hiểu] Tần số kiểu gene dị hợp ở F3 của quần thể tự thụ phấn (P: 100% Aa) là bao nhiêu?", correctAnswer: "1/8 (hoặc 0.125)" },
        { question: "[Thông hiểu] Tại sao quần thể ngẫu phối lại đa dạng về kiểu gene và kiểu hình?", correctAnswer: "Do quá trình ngẫu phối tạo ra nhiều tổ hợp" },
        { question: "[Thông hiểu] Tần số allele A được tính như thế nào từ tần số kiểu gene?", correctAnswer: "p = d + h/2" },
        { question: "[Thông hiểu] Hardy-Weinberg có ý nghĩa gì đối với tiến hóa?", correctAnswer: "Là mốc để so sánh sự biến đổi của quần thể" },
        { question: "[Thông hiểu] Tại sao quần thể tự phối lại chia thành các dòng thuần chủng?", correctAnswer: "Do sự tăng dần tỉ lệ đồng hợp" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Quần thể có 0.64AA : 0.32Aa : 0.04aa. Tần số allele A là bao nhiêu?", correctAnswer: "0.8" },
        { question: "[Vận dụng] Nếu q(a) = 0.4, tỉ lệ kiểu gene Aa khi quần thể cân bằng là bao nhiêu?", correctAnswer: "0.48" },
        { question: "[Vận dụng] Một quần thể tự thụ phấn có P: 100% Aa. Ở F1, tỉ lệ AA là bao nhiêu %?", correctAnswer: "25" },
        { question: "[Vận dụng] Tỉ lệ kiểu hình lặn là 0.25. Tần số allele trội p là bao nhiêu?", correctAnswer: "0.5" },
        { question: "[Vận dụng] Quần thể 0.5AA : 0.5aa có cân bằng không?", correctAnswer: "Không" },
        { question: "[Vận dụng] Tần số allele a của quần thể 0.7AA : 0.2Aa : 0.1aa là bao nhiêu?", correctAnswer: "0.2" },
        { question: "[Vận dụng] Một quần thể cân bằng có p=0.9. Tỉ lệ kiểu gene aa là bao nhiêu %?", correctAnswer: "1" },
        { question: "[Vận dụng] Quần thể tự thụ phấn P: 100% Aa. Ở F4, tỉ lệ Aa là bao nhiêu?", correctAnswer: "1/16" },
        { question: "[Vận dụng] Nếu p=0.6, q=0.4, tỉ lệ kiểu hình trội khi cân bằng là bao nhiêu %?", correctAnswer: "84" },
        { question: "[Vận dụng] Tần số allele A của quần thể có 200AA, 400Aa, 400aa là bao nhiêu?", correctAnswer: "0.4" }
      ],
      essay: [
        { question: "Trình bày nội dung và điều kiện nghiệm đúng của định luật Hardy-Weinberg. Tại sao nói định luật này có ý nghĩa quan trọng trong việc nghiên cứu sự tiến hóa của quần thể?", suggestedAnswer: "Nội dung: Tần số allele và kiểu gene không đổi qua các thế hệ ngẫu phối. Điều kiện: Quần thể lớn, ngẫu phối, không đột biến, không chọn lọc, không di nhập gene. Ý nghĩa: Giải thích sự ổn định của quần thể, cung cấp mô hình lý thuyết để đánh giá tác động của các nhân tố tiến hóa (khi quần thể không cân bằng)." }
      ]
    }
  },
  {
    id: "12-15",
    title: "Bài 15: Di truyền học người và y học hiện đại",
    description: "Ứng dụng di truyền học trong y học.",
    content: "Di truyền học người nghiên cứu các quy luật di truyền ở người, đặc biệt là các bệnh và tật di truyền để tìm cách phòng ngừa và điều trị. \n\n1. Các phương pháp nghiên cứu di truyền người: \n- Phương pháp phả hệ: Theo dõi sự di truyền của một tính trạng qua nhiều thế hệ để xác định gene trội/lặn, nằm trên NST thường hay NST giới tính. \n- Phương pháp trẻ đồng sinh: So sánh trẻ đồng sinh cùng trứng và khác trứng để xác định vai trò của kiểu gene và môi trường. \n\n2. Bệnh di truyền ở người: \n- Bệnh di truyền phân tử: Do đột biến gene (ví dụ: thiếu máu hồng cầu hình liềm, phenylketonuria). \n- Hội chứng bệnh liên quan đến đột biến NST: Do thay đổi số lượng hoặc cấu trúc NST (ví dụ: hội chứng Down - 3 NST 21, hội chứng Turner - OX, hội chứng Klinefelter - XXY). \n- Bệnh ung thư: Do đột biến gene kiểm soát chu kỳ tế bào. \n\n3. Y học hiện đại và bảo vệ vốn gene loài người: \n- Tư vấn di truyền: Dự đoán xác suất sinh con bị bệnh. \n- Sàng lọc trước sinh và sàng lọc sơ sinh. \n- Liệu pháp gene: Thay thế gene bệnh bằng gene lành.",
    keyPoints: [
      "Phả hệ giúp xác định quy luật di truyền tính trạng ở người.",
      "Đột biến NST thường gây ra các hội chứng bệnh nghiêm trọng.",
      "Liệu pháp gene là hướng đi triển vọng trong điều trị bệnh di truyền."
    ],
    mindMap: {
      id: "root-12-15",
      label: "Di truyền người",
      children: [
        { id: "dtn1", label: "Phương pháp", children: [{ id: "dtn1-1", label: "Phả hệ" }, { id: "dtn1-2", label: "Trẻ đồng sinh" }] },
        { id: "dtn2", label: "Bệnh di truyền", children: [{ id: "dtn2-1", label: "Phân tử (Gene)" }, { id: "dtn2-2", label: "NST (Hội chứng)" }] },
        { id: "dtn3", label: "Y học hiện đại", children: [{ id: "dtn3-1", label: "Tư vấn di truyền" }, { id: "dtn3-2", label: "Liệu pháp gene" }] }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Phương pháp nào sau đây theo dõi sự di truyền của một tính trạng qua nhiều thế hệ ở người?", options: ["Phương pháp trẻ đồng sinh", "Phương pháp phả hệ", "Phương pháp tế bào học", "Phương pháp lai hữu tính"], correctAnswer: 1 },
        { question: "[Nhận biết] Hội chứng Down ở người là do đột biến nào sau đây?", options: ["Mất đoạn NST 21", "Lặp đoạn NST 21", "Ba NST số 21", "Một NST số 21"], correctAnswer: 2 },
        { question: "[Nhận biết] Bệnh mù màu và máu khó đông ở người do gene nằm trên NST nào quy định?", options: ["NST số 21", "NST X", "NST Y", "NST số 1"], correctAnswer: 1 },
        { question: "[Nhận biết] Hội chứng Turner ở người có bộ NST giới tính là?", options: ["XXY", "XXX", "XO", "XYY"], correctAnswer: 2 },
        { question: "[Nhận biết] Bệnh phenylketonuria (PKU) ở người là do?", options: ["Đột biến NST", "Đột biến gene lặn trên NST thường", "Đột biến gene trội trên NST X", "Di truyền ngoài nhân"], correctAnswer: 1 },
        { question: "[Nhận biết] Liệu pháp gene là phương pháp?", options: ["Dùng thuốc hóa học chữa bệnh", "Thay thế gene bệnh bằng gene lành", "Gây đột biến gene", "Cắt bỏ NST thừa"], correctAnswer: 1 },
        { question: "[Nhận biết] Hội chứng Klinefelter ở người có bộ NST giới tính là?", options: ["XO", "XXY", "XYY", "XXX"], correctAnswer: 1 },
        { question: "[Nhận biết] Ung thư là loại bệnh đặc trưng bởi?", options: ["Sự tăng sinh tế bào không kiểm soát", "Sự thiếu hụt hồng cầu", "Sự mất trí nhớ", "Sự biến đổi giới tính"], correctAnswer: 0 },
        { question: "[Nhận biết] Sàng lọc trước sinh nhằm mục đích?", options: ["Chọn giới tính thai nhi", "Phát hiện sớm các khuyết tật và bệnh di truyền ở thai nhi", "Làm thai nhi lớn nhanh", "Thay đổi kiểu gene thai nhi"], correctAnswer: 1 },
        { question: "[Nhận biết] Trẻ đồng sinh cùng trứng có đặc điểm gì?", options: ["Cùng kiểu gene, cùng giới tính", "Khác kiểu gene, cùng giới tính", "Cùng kiểu gene, khác giới tính", "Khác kiểu gene, khác giới tính"], correctAnswer: 0 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao không áp dụng phương pháp lai và gây đột biến ở người?", options: ["Vì tốn kém", "Vì lý do đạo đức và con người sinh sản chậm, ít con", "Vì không có dụng cụ", "Vì gene người quá phức tạp"], correctAnswer: 1 },
        { question: "[Thông hiểu] Trong phả hệ, nếu bố mẹ bình thường sinh con bị bệnh thì bệnh đó do?", options: ["Gene trội quy định", "Gene lặn quy định", "Đột biến NST", "Môi trường"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao hội chứng Down lại phổ biến hơn các hội chứng ba NST khác?", options: ["Vì NST 21 nhỏ, chứa ít gene nên sự mất cân bằng gene ít gây chết hơn", "Vì NST 21 dễ bị đột biến nhất", "Vì nó di truyền qua tế bào chất", "Vì nó là đột biến gene trội"], correctAnswer: 0 },
        { question: "[Thông hiểu] Ý nghĩa của phương pháp nghiên cứu trẻ đồng sinh là?", options: ["Để tạo ra nhiều người giống nhau", "Để xác định vai trò của kiểu gene và môi trường đối với tính trạng", "Để nghiên cứu quy luật phân li", "Để chữa bệnh di truyền"], correctAnswer: 1 },
        { question: "[Thông hiểu] Cơ chế gây bệnh ung thư thường liên quan đến?", options: ["Đột biến gene tiền ung thư và gene ức chế khối u", "Đột biến NST số 21", "Việc ăn quá nhiều", "Sự thiếu hụt vitamin"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao người bị bệnh PKU phải tuân thủ chế độ ăn kiêng phenylalanine?", options: ["Để phenylalanine không bị tích tụ gây độc cho tế bào thần kinh", "Để tạo ra gene mới", "Để tăng cường hệ miễn dịch", "Để phenylalanine biến đổi thành tyrosine"], correctAnswer: 0 },
        { question: "[Thông hiểu] Một cặp vợ chồng bình thường sinh con bị Down, nguyên nhân thường là do?", options: ["Sự không phân li của cặp NST 21 trong giảm phân ở bố hoặc mẹ", "Do môi trường sống", "Do đột biến gene ở con", "Do con bị lây từ người khác"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tư vấn di truyền có vai trò gì?", options: ["Quyết định thay cho cặp vợ chồng", "Cung cấp thông tin và dự đoán xác suất sinh con bị bệnh để họ tự quyết định", "Ép buộc phá thai", "Thay đổi kiểu gene của bố mẹ"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự khác biệt giữa hội chứng và bệnh di truyền là?", options: ["Hội chứng thường do đột biến NST và có nhiều biểu hiện bệnh lý cùng lúc", "Bệnh chỉ do gene, hội chứng chỉ do môi trường", "Không có sự khác biệt", "Hội chứng dễ chữa hơn"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao liệu pháp gene vẫn còn gặp nhiều khó khăn trong thực tế?", options: ["Vì không có gene lành", "Vì khó đưa gene lành vào đúng tế bào đích và hoạt động ổn định", "Vì mọi người phản đối", "Vì gene lành quá đắt"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một phả hệ cho thấy bệnh xuất hiện ở cả nam và nữ, bố mẹ bình thường sinh con bị bệnh. Bệnh này di truyền?", options: ["Trội trên NST thường", "Lặn trên NST thường", "Lặn trên NST X", "Trên NST Y"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu một người phụ nữ mang gene bệnh máu khó đông (XAXa) lấy chồng bình thường (XAY), xác suất con trai họ bị bệnh là?", options: ["0%", "25%", "50%", "100%"], correctAnswer: 2 },
        { question: "[Vận dụng] Một trẻ đồng sinh cùng trứng, một người sống ở miền núi, một người sống ở đồng bằng. Sự khác biệt về chiều cao giữa họ là do?", options: ["Kiểu gene", "Môi trường", "Đột biến", "Cả A và B"], correctAnswer: 1 },
        { question: "[Vận dụng] Để phòng ngừa bệnh ung thư, chúng ta nên?", options: ["Hạn chế tiếp xúc với các tác nhân gây đột biến", "Ăn uống lành mạnh", "Khám sức khỏe định kỳ", "Tất cả các phương án trên"], correctAnswer: 3 },
        { question: "[Vận dụng] Một phụ nữ 40 tuổi mang thai, bác sĩ khuyên nên chọc dò dịch ối để?", options: ["Xác định giới tính", "Kiểm tra các bất thường về NST (như hội chứng Down)", "Làm thai nhi khỏe hơn", "Giảm đau khi sinh"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao kết hôn cận huyết lại làm tăng nguy cơ sinh con bị bệnh di truyền?", options: ["Làm tăng tần số đột biến", "Làm các gene lặn có hại có cơ hội tổ hợp thành trạng thái đồng hợp", "Làm thay đổi cấu trúc NST", "Làm giảm sức sống của bố mẹ"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu một bệnh do gene trội trên NST thường quy định, một người bị bệnh (dị hợp) lấy người bình thường, xác suất con họ bị bệnh là?", options: ["25%", "50%", "75%", "100%"], correctAnswer: 1 },
        { question: "[Vận dụng] Việc bản đồ gene người được hoàn thành có ý nghĩa gì cho y học?", options: ["Giúp chẩn đoán và điều trị chính xác các bệnh di truyền", "Giúp tạo ra siêu nhân", "Giúp bất tử", "Không có ý nghĩa gì"], correctAnswer: 0 },
        { question: "[Vận dụng] Một người nam có bộ NST 44A + XXY. Người này mắc hội chứng gì và có biểu hiện giới tính như thế nào?", options: ["Hội chứng Down, nam", "Hội chứng Klinefelter, nam nhưng có một số đặc điểm nữ", "Hội chứng Turner, nữ", "Hội chứng Siêu nữ, nữ"], correctAnswer: 1 },
        { question: "[Vận dụng] Tại sao việc sàng lọc sơ sinh lại quan trọng đối với bệnh PKU?", options: ["Để chữa khỏi hoàn toàn", "Để phát hiện sớm và áp dụng chế độ ăn kiêng giúp trẻ phát triển bình thường", "Để cách ly trẻ", "Để thay đổi kiểu gene của trẻ"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Phương pháp phả hệ dùng để nghiên cứu di truyền ở người qua nhiều thế hệ.", correctAnswer: true },
        { question: "[Nhận biết] Hội chứng Down là do có 3 NST số 21.", correctAnswer: true },
        { question: "[Nhận biết] Bệnh mù màu do gene trội trên NST X quy định.", correctAnswer: false },
        { question: "[Nhận biết] Hội chứng Turner chỉ xảy ra ở nữ giới (XO).", correctAnswer: true },
        { question: "[Nhận biết] Liệu pháp gene là thay thế gene bệnh bằng gene lành.", correctAnswer: true },
        { question: "[Nhận biết] Trẻ đồng sinh khác trứng có kiểu gene hoàn toàn giống nhau.", correctAnswer: false },
        { question: "[Nhận biết] Ung thư là bệnh do sự kiểm soát phân bào bị rối loạn.", correctAnswer: true },
        { question: "[Nhận biết] Sàng lọc trước sinh giúp phát hiện sớm dị tật thai nhi.", correctAnswer: true },
        { question: "[Nhận biết] Bệnh phenylketonuria có thể điều trị bằng chế độ ăn kiêng.", correctAnswer: true },
        { question: "[Nhận biết] Hội chứng Klinefelter xảy ra ở nam giới (XXY).", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Phương pháp trẻ đồng sinh giúp xác định mức độ ảnh hưởng của môi trường lên kiểu hình.", correctAnswer: true },
        { question: "[Thông hiểu] Các bệnh di truyền phân tử đều do đột biến NST gây ra.", correctAnswer: false },
        { question: "[Thông hiểu] Phụ nữ càng lớn tuổi thì nguy cơ sinh con bị hội chứng Down càng cao.", correctAnswer: true },
        { question: "[Thông hiểu] Tư vấn di truyền giúp các cặp vợ chồng đưa ra quyết định sinh con phù hợp.", correctAnswer: true },
        { question: "[Thông hiểu] Gene tiền ung thư khi bị đột biến có thể trở thành gene ung thư hoạt động mạnh.", correctAnswer: true },
        { question: "[Thông hiểu] Bệnh di truyền ở người không bao giờ có thể chữa khỏi.", correctAnswer: false },
        { question: "[Thông hiểu] Chọc dò dịch ối là một kỹ thuật trong sàng lọc trước sinh.", correctAnswer: true },
        { question: "[Thông hiểu] Kết hôn cận huyết làm tăng tỉ lệ các bệnh di truyền lặn.", correctAnswer: true },
        { question: "[Thông hiểu] Chỉ có nam giới mới bị bệnh mù màu.", correctAnswer: false },
        { question: "[Thông hiểu] Bản đồ gene người giúp hiểu rõ hơn về cấu trúc di truyền của loài người.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu bố mẹ bình thường sinh con bị bệnh lặn trên NST thường thì cả hai đều mang gene dị hợp.", correctAnswer: true },
        { question: "[Vận dụng] Trẻ đồng sinh cùng trứng luôn có cùng nhóm máu.", correctAnswer: true },
        { question: "[Vận dụng] Liệu pháp gene hiện nay đã được áp dụng rộng rãi cho tất cả các loại bệnh.", correctAnswer: false },
        { question: "[Vận dụng] Một người nam bị bệnh mù màu sẽ truyền gene bệnh cho tất cả con gái.", correctAnswer: true },
        { question: "[Vận dụng] Hội chứng Down có thể được phát hiện qua quan sát bộ NST.", correctAnswer: true },
        { question: "[Vận dụng] Việc rèn luyện lối sống lành mạnh góp phần giảm nguy cơ ung thư.", correctAnswer: true },
        { question: "[Vận dụng] Sàng lọc sơ sinh giúp can thiệp kịp thời cho một số bệnh chuyển hóa.", correctAnswer: true },
        { question: "[Vận dụng] Hai trẻ đồng sinh cùng trứng nhưng có dấu vân tay khác nhau là do ảnh hưởng của môi trường trong tử cung.", correctAnswer: true },
        { question: "[Vận dụng] Bệnh máu khó đông di truyền thẳng từ bố sang con trai.", correctAnswer: false },
        { question: "[Vận dụng] Di truyền y học giúp bảo vệ vốn gene của loài người.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Hội chứng nào do có 3 NST số 21?", correctAnswer: "Hội chứng Down" },
        { question: "[Nhận biết] Bộ NST giới tính của người mắc hội chứng Turner là gì?", correctAnswer: "XO" },
        { question: "[Nhận biết] Bộ NST giới tính của người mắc hội chứng Klinefelter là gì?", correctAnswer: "XXY" },
        { question: "[Nhận biết] Bệnh di truyền phân tử do loại đột biến nào gây ra?", correctAnswer: "Đột biến gene" },
        { question: "[Nhận biết] Phương pháp nghiên cứu nào sử dụng sơ đồ gia đình qua nhiều đời?", correctAnswer: "Phương pháp phả hệ" },
        { question: "[Nhận biết] Tên bệnh do rối loạn chuyển hóa phenylalanine là gì?", correctAnswer: "Phenylketonuria (hoặc PKU)" },
        { question: "[Nhận biết] Kỹ thuật thay thế gene bệnh bằng gene lành gọi là gì?", correctAnswer: "Liệu pháp gene" },
        { question: "[Nhận biết] Loại bệnh do tế bào phân chia vô tổ chức gọi là gì?", correctAnswer: "Ung thư" },
        { question: "[Nhận biết] Hai trẻ sinh ra từ cùng một hợp tử gọi là gì?", correctAnswer: "Đồng sinh cùng trứng" },
        { question: "[Nhận biết] Việc dự đoán xác suất sinh con bị bệnh gọi là gì?", correctAnswer: "Tư vấn di truyền" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao hội chứng Down thường gặp ở con của các bà mẹ lớn tuổi?", correctAnswer: "Do rối loạn giảm phân ở trứng" },
        { question: "[Thông hiểu] Mục đích của sàng lọc trước sinh là gì?", correctAnswer: "Phát hiện sớm bệnh/tật di truyền ở thai nhi" },
        { question: "[Thông hiểu] Tại sao bệnh mù màu thường biểu hiện ở nam giới nhiều hơn nữ giới?", correctAnswer: "Do gene nằm trên X, nam chỉ cần 1 gene bệnh" },
        { question: "[Thông hiểu] Ý nghĩa của việc nghiên cứu trẻ đồng sinh cùng trứng là gì?", correctAnswer: "Xác định vai trò của môi trường" },
        { question: "[Thông hiểu] Tại sao PKU lại gây thiểu năng trí tuệ?", correctAnswer: "Do phenylalanine dư thừa đầu độc thần kinh" },
        { question: "[Thông hiểu] Cơ chế gây hội chứng Down là gì?", correctAnswer: "Sự không phân li của cặp NST 21" },
        { question: "[Thông hiểu] Tại sao ung thư lại khó điều trị dứt điểm?", correctAnswer: "Do tế bào ung thư di căn và biến đổi nhanh" },
        { question: "[Thông hiểu] Vai trò của gene ức chế khối u là gì?", correctAnswer: "Ngăn chặn sự phân chia tế bào bất thường" },
        { question: "[Thông hiểu] Tại sao kết hôn gần lại bị pháp luật cấm?", correctAnswer: "Nguy cơ sinh con dị tật/bệnh di truyền cao" },
        { question: "[Thông hiểu] Liệu pháp gene nhắm vào đối tượng nào trong tế bào?", correctAnswer: "Gene (hoặc DNA)" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu bố mẹ bình thường, sinh con bị Down, số lượng NST trong tế bào sinh dưỡng của con là bao nhiêu?", correctAnswer: "47" },
        { question: "[Vận dụng] Một người phụ nữ XO có bao nhiêu NST trong tế bào?", correctAnswer: "45" },
        { question: "[Vận dụng] Bệnh do gene lặn trên X, mẹ bình thường (dị hợp) x bố bệnh. Tỉ lệ con gái bị bệnh là bao nhiêu %?", correctAnswer: "50" },
        { question: "[Vận dụng] Để chẩn đoán hội chứng Down, người ta sử dụng phương pháp nghiên cứu nào?", correctAnswer: "Phương pháp tế bào học" },
        { question: "[Vận dụng] Một cặp đồng sinh cùng trứng có kiểu gene giống nhau bao nhiêu %?", correctAnswer: "100" },
        { question: "[Vận dụng] Nếu cả bố và mẹ đều là vật mang gene PKU (dị hợp), xác suất con họ bị bệnh là bao nhiêu %?", correctAnswer: "25" },
        { question: "[Vận dụng] Người nam XXY có bao nhiêu vật thể Barr (NST X bất hoạt) trong tế bào?", correctAnswer: "1" },
        { question: "[Vận dụng] Tại sao việc tập thể dục và ăn nhiều rau xanh lại giúp giảm nguy cơ ung thư?", correctAnswer: "Hạn chế tác nhân gây đột biến và tăng đề kháng" },
        { question: "[Vận dụng] Một người bị ung thư máu do mất đoạn NST số 21. Đây là đột biến gene hay đột biến NST?", correctAnswer: "Đột biến NST" },
        { question: "[Vận dụng] Nếu một tính trạng chỉ xuất hiện ở nam giới qua các thế hệ, gene quy định nằm trên NST nào?", correctAnswer: "NST Y" }
      ],
      essay: [
        { question: "Trình bày các nguyên nhân gây bệnh ung thư và các biện pháp phòng ngừa. Tại sao việc phát hiện sớm lại có ý nghĩa quyết định trong điều trị ung thư?", suggestedAnswer: "Nguyên nhân: Tác nhân vật lý, hóa học, sinh học (virus) gây đột biến gene kiểm soát chu kỳ tế bào. Phòng ngừa: Lối sống lành mạnh, tránh tác nhân độc hại, tiêm vaccine, khám định kỳ. Phát hiện sớm giúp can thiệp khi khối u còn nhỏ, chưa di căn, tăng tỉ lệ chữa khỏi và giảm chi phí điều trị." }
      ]
    }
  },
  {
    id: "12-16",
    title: "Bài 16: Ứng dụng di truyền học trong chọn giống",
    description: "Các phương pháp tạo giống mới.",
    content: "Ứng dụng các quy luật di truyền vào việc tạo ra các giống vật nuôi, cây trồng và vi sinh vật có năng suất cao, phẩm chất tốt. \n\n1. Chọn giống dựa trên nguồn biến dị tổ hợp: \n- Tạo dòng thuần chủng: Cho tự thụ phấn hoặc giao phối cận huyết qua nhiều thế hệ. \n- Lai các dòng thuần chủng khác nhau để tìm tổ hợp lai có ưu thế lai cao. \n- Ưu thế lai: Hiện tượng con lai có sức sống, năng suất cao hơn hẳn bố mẹ. Giải thuyết siêu trội (Aa > AA, aa). \n\n2. Chọn giống bằng phương pháp gây đột biến: \n- Sử dụng tác nhân vật lý (tia phóng xạ, tia tử ngoại) hoặc hóa học (EMS, NMU, colchicine) để gây đột biến. \n- Chọn lọc các cá thể có đột biến mong muốn. \n- Đặc biệt hiệu quả ở vi sinh vật và cây trồng. \n\n3. Chọn giống bằng công nghệ tế bào: \n- Ở thực vật: Nuôi cấy hạt phấn/noãn (tạo dòng đơn bội, sau đó lưỡng bội hóa thành dòng thuần), dung hợp tế bào trần (tạo giống mang đặc điểm của 2 loài khác nhau), nuôi cấy mô (nhân nhanh giống quý). \n- Ở động vật: Cấy truyền phôi, nhân bản vô tính (ví dụ: cừu Dolly). \n\n4. Chọn giống bằng công nghệ gene: \n- Tạo sinh vật biến đổi gene (GMO) bằng cách đưa gene lạ vào hệ gene của sinh vật (ví dụ: lúa vàng chứa beta-carotene, bông kháng sâu bệnh).",
    keyPoints: [
      "Ưu thế lai cao nhất ở F1 và giảm dần qua các thế hệ.",
      "Gây đột biến là phương pháp tạo nguồn biến dị di truyền mới.",
      "Công nghệ tế bào và công nghệ gene giúp tạo giống nhanh và vượt qua ranh giới loài."
    ],
    mindMap: {
      id: "root-12-16",
      label: "Chọn giống",
      children: [
        { id: "cg1", label: "Biến dị tổ hợp", children: [{ id: "cg1-1", label: "Dòng thuần" }, { id: "cg1-2", label: "Ưu thế lai" }] },
        { id: "cg2", label: "Gây đột biến", children: [{ id: "cg2-1", label: "Tác nhân" }, { id: "cg2-2", label: "Vi sinh vật" }] },
        { id: "cg3", label: "Công nghệ tế bào", children: [{ id: "cg3-1", label: "Thực vật" }, { id: "cg3-2", label: "Động vật" }] },
        { id: "cg4", label: "Công nghệ gene", children: [{ id: "cg4-1", label: "Chuyển gene" }, { id: "cg4-2", label: "GMO" }] }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Hiện tượng con lai có năng suất, sức chống chịu cao hơn hẳn bố mẹ gọi là?", options: ["Ưu thế lai", "Thoái hóa giống", "Đột biến", "Thường biến"], correctAnswer: 0 },
        { question: "[Nhận biết] Để tạo dòng thuần chủng ở cây trồng, người ta thường dùng phương pháp?", options: ["Lai xa", "Tự thụ phấn qua nhiều thế hệ", "Gây đột biến", "Nuôi cấy mô"], correctAnswer: 1 },
        { question: "[Nhận biết] Tác nhân nào sau đây thường được dùng để tạo đa bội thể ở cây trồng?", options: ["Tia tử ngoại", "Colchicine", "Sốc nhiệt", "Tia X"], correctAnswer: 1 },
        { question: "[Nhận biết] Phương pháp gây đột biến đặc biệt hiệu quả đối với nhóm sinh vật nào?", options: ["Động vật bậc cao", "Vi sinh vật", "Cây thân gỗ", "Thú"], correctAnswer: 1 },
        { question: "[Nhận biết] Cừu Dolly là sản phẩm của phương pháp nào?", options: ["Cấy truyền phôi", "Nhân bản vô tính bằng kỹ thuật chuyển nhân", "Dung hợp tế bào trần", "Công nghệ gene"], correctAnswer: 1 },
        { question: "[Nhận biết] Sinh vật biến đổi gene (GMO) là sinh vật?", options: ["Có hệ gene được con người làm biến đổi phù hợp với lợi ích của mình", "Bị đột biến trong tự nhiên", "Được tạo ra bằng cách lai xa", "Được nuôi trong môi trường nhân tạo"], correctAnswer: 0 },
        { question: "[Nhận biết] Trong chọn giống cây trồng, phương pháp nào tạo ra dòng thuần chủng nhanh nhất?", options: ["Tự thụ phấn", "Nuôi cấy hạt phấn sau đó lưỡng bội hóa", "Gây đột biến", "Lai khác dòng"], correctAnswer: 1 },
        { question: "[Nhận biết] Ưu thế lai biểu hiện cao nhất ở thế hệ nào?", options: ["Thế hệ P", "Thế hệ F1", "Thế hệ F2", "Thế hệ F3"], correctAnswer: 1 },
        { question: "[Nhận biết] Kỹ thuật nào cho phép nhân nhanh các giống cây trồng quý hiếm?", options: ["Gây đột biến", "Nuôi cấy mô tế bào", "Lai hữu tính", "Dung hợp tế bào trần"], correctAnswer: 1 },
        { question: "[Nhận biết] Plasmid thường được sử dụng làm gì trong công nghệ gene?", options: ["Gene cần chuyển", "Thể truyền", "Tế bào nhận", "Enzyme cắt"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao ưu thế lai lại giảm dần qua các thế hệ?", options: ["Do tỉ lệ dị hợp giảm, đồng hợp tăng", "Do gene bị đột biến", "Do môi trường thay đổi", "Do chọn lọc tự nhiên"], correctAnswer: 0 },
        { question: "[Thông hiểu] Giả thuyết siêu trội giải thích hiện tượng ưu thế lai như thế nào?", options: ["Cơ thể dị hợp tốt hơn cơ thể đồng hợp", "Cơ thể đồng hợp trội tốt nhất", "Cơ thể đồng hợp lặn tốt nhất", "Do sự tương tác giữa các gene lặn"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao không dùng con lai F1 có ưu thế lai cao để làm giống?", options: ["Vì nó không sinh sản được", "Vì đời sau sẽ bị phân li, ưu thế lai giảm", "Vì nó quá đắt", "Vì nó dễ bị bệnh"], correctAnswer: 1 },
        { question: "[Thông hiểu] Mục đích của việc gây đột biến nhân tạo là?", options: ["Tạo ra nguồn biến dị di truyền mới cho chọn giống", "Làm sinh vật chết đi", "Tăng khả năng sinh sản", "Thay đổi hoàn toàn loài sinh vật"], correctAnswer: 0 },
        { question: "[Thông hiểu] Ưu điểm của phương pháp dung hợp tế bào trần là?", options: ["Tạo ra giống mới mang đặc điểm của 2 loài rất xa nhau mà lai hữu tính không làm được", "Tạo ra dòng thuần nhanh", "Dễ thực hiện", "Không tốn kém"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao nuôi cấy hạt phấn rồi lưỡng bội hóa lại tạo ra dòng thuần chủng?", options: ["Vì hạt phấn là đơn bội, khi nhân đôi lên sẽ tạo ra các cặp gene đồng hợp", "Vì hạt phấn không có gene lặn", "Vì môi trường nuôi cấy loại bỏ gene xấu", "Vì nó là sinh sản vô tính"], correctAnswer: 0 },
        { question: "[Thông hiểu] Vai trò của enzyme restriction (enzyme cắt) trong công nghệ gene là?", options: ["Nối các đoạn DNA", "Cắt DNA tại những vị trí xác định", "Sao chép DNA", "Dịch mã gene"], correctAnswer: 1 },
        { question: "[Thông hiểu] Cấy truyền phôi ở động vật nhằm mục đích?", options: ["Tạo ra nhiều con giống có kiểu gene giống nhau từ một phôi quý", "Thay đổi kiểu gene của con vật", "Tạo ra loài mới", "Gây đột biến"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao phương pháp gây đột biến ít được áp dụng ở động vật bậc cao?", options: ["Vì chúng không bị đột biến", "Vì cơ quan sinh sản nằm sâu bên trong và dễ gây chết hoặc vô sinh", "Vì chúng quá lớn", "Vì tốn kém"], correctAnswer: 1 },
        { question: "[Thông hiểu] Lúa vàng (Golden Rice) được tạo ra nhằm mục đích gì?", options: ["Tăng năng suất", "Tổng hợp beta-carotene (tiền vitamin A)", "Kháng sâu bệnh", "Chịu mặn"], correctAnswer: 1 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Để duy trì ưu thế lai ở một giống cây trồng sinh sản hữu tính, người ta phải?", options: ["Cho tự thụ phấn", "Sử dụng phương pháp nhân giống vô tính (giâm, chiết, ghép)", "Lai với loài khác", "Gây đột biến"], correctAnswer: 1 },
        { question: "[Vận dụng] Một giống cà chua có gene kháng virus được đưa vào. Đây là thành tựu của?", options: ["Công nghệ tế bào", "Công nghệ gene", "Gây đột biến", "Lai hữu tính"], correctAnswer: 1 },
        { question: "[Vận dụng] Để tạo ra một cây mang đặc điểm của cả khoai tây và cà chua, người ta dùng?", options: ["Lai hữu tính", "Dung hợp tế bào trần", "Nuôi cấy hạt phấn", "Cấy truyền phôi"], correctAnswer: 1 },
        { question: "[Vận dụng] Quy trình tạo giống bằng công nghệ gene gồm các bước theo thứ tự?", options: ["Tạo DNA tái tổ hợp -> Đưa DNA vào tế bào nhận -> Phân lập dòng tế bào chứa DNA tái tổ hợp", "Đưa DNA vào tế bào -> Tạo DNA tái tổ hợp -> Phân lập dòng", "Phân lập dòng -> Tạo DNA tái tổ hợp -> Đưa DNA vào tế bào", "Cắt DNA -> Nối DNA -> Đưa vào tế bào"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu muốn tạo ra một đàn bò có năng suất sữa cao giống hệt nhau từ một con bò cái quý, phương pháp tốt nhất là?", options: ["Lai hữu tính", "Cấy truyền phôi kết hợp chia cắt phôi", "Gây đột biến", "Tự phối"], correctAnswer: 1 },
        { question: "[Vận dụng] Thành tựu nào sau đây là của công nghệ tế bào thực vật?", options: ["Tạo cừu Dolly", "Tạo giống dâu tằm tam bội", "Tạo cây 'Pomato' (khoai tây - cà chua)", "Tạo vi khuẩn sản xuất insulin"], correctAnswer: 2 },
        { question: "[Vận dụng] Trong công nghệ gene, để đưa DNA tái tổ hợp vào tế bào vi khuẩn, người ta thường dùng?", options: ["Muối CaCl2 hoặc xung điện", "Súng bắn gene", "Kim tiêm", "Thẩm thấu tự nhiên"], correctAnswer: 0 },
        { question: "[Vận dụng] Một giống lúa có khả năng kháng sâu bệnh nhờ gene từ vi khuẩn. Giống lúa này được gọi là?", options: ["Giống đột biến", "Giống biến đổi gene", "Giống ưu thế lai", "Giống thuần chủng"], correctAnswer: 1 },
        { question: "[Vận dụng] Để tạo ra các cây trồng đồng nhất về kiểu gene từ một cây mẹ có đặc tính quý, người ta sử dụng?", options: ["Gieo hạt", "Nuôi cấy mô tế bào", "Gây đột biến", "Lai xa"], correctAnswer: 1 },
        { question: "[Vận dụng] Phương pháp nào có thể tạo ra giống mới mang nguồn gene của hai loài khác nhau?", options: ["Lai xa và đa bội hóa", "Dung hợp tế bào trần", "Công nghệ gene", "Tất cả các phương án trên"], correctAnswer: 3 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Ưu thế lai là hiện tượng con lai tốt hơn bố mẹ.", correctAnswer: true },
        { question: "[Nhận biết] Tự thụ phấn qua nhiều thế hệ làm tăng tỉ lệ dị hợp.", correctAnswer: false },
        { question: "[Nhận biết] Colchicine là hóa chất dùng để gây đột biến đa bội.", correctAnswer: true },
        { question: "[Nhận biết] Cừu Dolly được tạo ra bằng phương pháp nhân bản vô tính.", correctAnswer: true },
        { question: "[Nhận biết] Công nghệ gene giúp chuyển gene giữa các loài khác nhau.", correctAnswer: true },
        { question: "[Nhận biết] Ưu thế lai biểu hiện rõ nhất ở đời F2.", correctAnswer: false },
        { question: "[Nhận biết] Nuôi cấy mô giúp nhân nhanh các giống cây quý.", correctAnswer: true },
        { question: "[Nhận biết] Plasmid là DNA vòng nằm trong tế bào chất của vi khuẩn.", correctAnswer: true },
        { question: "[Nhận biết] Gây đột biến nhân tạo thường áp dụng cho vi sinh vật.", correctAnswer: true },
        { question: "[Nhận biết] Sinh vật biến đổi gene là sinh vật có thêm gene lạ.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Ưu thế lai giảm dần qua các thế hệ do sự xuất hiện của các cặp gene đồng hợp lặn gây hại.", correctAnswer: true },
        { question: "[Thông hiểu] Phương pháp gây đột biến có thể tạo ra các allele mới chưa có trong tự nhiên.", correctAnswer: true },
        { question: "[Thông hiểu] Dung hợp tế bào trần tạo ra tế bào lai chứa bộ NST của cả hai loài bố mẹ.", correctAnswer: true },
        { question: "[Thông hiểu] Nuôi cấy hạt phấn tạo ra các cây đơn bội, sau đó phải lưỡng bội hóa mới có giá trị chọn giống.", correctAnswer: true },
        { question: "[Thông hiểu] Công nghệ gene chỉ có thể chuyển gene giữa các cá thể trong cùng một loài.", correctAnswer: false },
        { question: "[Thông hiểu] Nhân bản vô tính ở động vật tạo ra các cá thể có kiểu gene giống hệt cá thể cho nhân.", correctAnswer: true },
        { question: "[Thông hiểu] Enzyme ligase dùng để cắt các đoạn DNA trong kỹ thuật tạo DNA tái tổ hợp.", correctAnswer: false },
        { question: "[Thông hiểu] Cấy truyền phôi giúp một con cái quý có thể sinh ra nhiều con trong một thời gian ngắn.", correctAnswer: true },
        { question: "[Thông hiểu] Giả thuyết siêu trội cho rằng kiểu gene Aa có giá trị kinh tế cao hơn AA và aa.", correctAnswer: true },
        { question: "[Thông hiểu] Chọn giống bằng đột biến gene thường mất nhiều thời gian hơn chọn giống bằng công nghệ gene.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Để duy trì ưu thế lai ở cây trồng, ta có thể dùng phương pháp nhân giống vô tính.", correctAnswer: true },
        { question: "[Vận dụng] Cây 'Pomato' là kết quả của việc lai hữu tính giữa khoai tây và cà chua.", correctAnswer: false },
        { question: "[Vận dụng] Vi khuẩn E. coli sản xuất insulin người là một sinh vật biến đổi gene.", correctAnswer: true },
        { question: "[Vận dụng] Kỹ thuật chuyển gene có thể giúp tạo ra cây trồng kháng thuốc diệt cỏ.", correctAnswer: true },
        { question: "[Vận dụng] Việc tạo ra dòng thuần chủng bằng nuôi cấy hạt phấn giúp rút ngắn thời gian chọn giống.", correctAnswer: true },
        { question: "[Vận dụng] Tất cả các đột biến nhân tạo đều có lợi cho con người.", correctAnswer: false },
        { question: "[Vận dụng] DNA tái tổ hợp là phân tử DNA được tạo ra từ việc nối DNA của thể truyền với gene cần chuyển.", correctAnswer: true },
        { question: "[Vận dụng] Nhân bản vô tính có thể giúp bảo tồn các loài động vật quý hiếm đang có nguy cơ tuyệt chủng.", correctAnswer: true },
        { question: "[Vận dụng] Ưu thế lai chỉ xuất hiện khi lai giữa các dòng thuần chủng.", correctAnswer: false },
        { question: "[Vận dụng] Công nghệ tế bào thực vật có thể tạo ra các cây trồng sạch bệnh virus.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Hiện tượng con lai F1 có sức sống cao hơn bố mẹ gọi là gì?", correctAnswer: "Ưu thế lai" },
        { question: "[Nhận biết] Hóa chất nào dùng để ức chế hình thành thoi phân bào gây đa bội?", correctAnswer: "Colchicine" },
        { question: "[Nhận biết] Tên con cừu đầu tiên được nhân bản vô tính từ tế bào sinh dưỡng?", correctAnswer: "Dolly" },
        { question: "[Nhận biết] Cấu trúc DNA vòng dùng làm thể truyền trong công nghệ gene gọi là gì?", correctAnswer: "Plasmid" },
        { question: "[Nhận biết] Phương pháp nhân nhanh giống cây trồng trong ống nghiệm gọi là gì?", correctAnswer: "Nuôi cấy mô" },
        { question: "[Nhận biết] Viết tắt của sinh vật biến đổi gene là gì?", correctAnswer: "GMO" },
        { question: "[Nhận biết] Enzyme dùng để nối các đoạn DNA lại với nhau là gì?", correctAnswer: "Ligase" },
        { question: "[Nhận biết] Phương pháp tạo dòng thuần nhanh nhất ở thực vật là nuôi cấy gì?", correctAnswer: "Hạt phấn" },
        { question: "[Nhận biết] Ưu thế lai cao nhất ở thế hệ nào?", correctAnswer: "F1" },
        { question: "[Nhận biết] Tác nhân vật lý nào dùng để gây đột biến gene và NST?", correctAnswer: "Tia phóng xạ" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao ưu thế lai giảm dần qua các thế hệ?", correctAnswer: "Do tăng tỉ lệ đồng hợp" },
        { question: "[Thông hiểu] Giả thuyết nào giải thích ưu thế lai bằng sự vượt trội của kiểu gene dị hợp?", correctAnswer: "Giả thuyết siêu trội" },
        { question: "[Thông hiểu] Tại sao đột biến nhân tạo lại quan trọng trong chọn giống?", correctAnswer: "Tạo nguồn biến dị mới" },
        { question: "[Thông hiểu] Mục đích của dung hợp tế bào trần là gì?", correctAnswer: "Tạo giống lai khác loài" },
        { question: "[Thông hiểu] Tại sao phải lưỡng bội hóa cây đơn bội từ nuôi cấy hạt phấn?", correctAnswer: "Để cây có khả năng sinh sản" },
        { question: "[Thông hiểu] Vai trò của thể truyền trong công nghệ gene là gì?", correctAnswer: "Đưa gene vào tế bào nhận" },
        { question: "[Thông hiểu] Tại sao nhân bản vô tính không cần sự thụ tinh?", correctAnswer: "Vì dùng nhân tế bào sinh dưỡng" },
        { question: "[Thông hiểu] Ưu điểm của lúa vàng so với lúa thường là gì?", correctAnswer: "Chứa beta-carotene (Vitamin A)" },
        { question: "[Thông hiểu] Tại sao chọn giống vi sinh vật thường dùng phương pháp gây đột biến?", correctAnswer: "Vì chúng sinh sản nhanh, dễ sàng lọc" },
        { question: "[Thông hiểu] Enzyme restriction cắt DNA tại vị trí như thế nào?", correctAnswer: "Vị trí xác định (đặc hiệu)" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Để giữ được đặc tính của cây F1 có ưu thế lai, ta dùng phương pháp gì?", correctAnswer: "Nhân giống vô tính" },
        { question: "[Vận dụng] Tên cây lai giữa khoai tây và cà chua là gì?", correctAnswer: "Pomato" },
        { question: "[Vận dụng] Muốn tạo ra nhiều con bò có kiểu gene giống hệt nhau, ta dùng kỹ thuật gì?", correctAnswer: "Cấy truyền phôi" },
        { question: "[Vận dụng] Để đưa gene kháng sâu vào cây bông, người ta dùng công nghệ gì?", correctAnswer: "Công nghệ gene" },
        { question: "[Vận dụng] Nếu một tế bào đơn bội (n) được lưỡng bội hóa, kiểu gene của nó sẽ như thế nào?", correctAnswer: "Đồng hợp tử" },
        { question: "[Vận dụng] Sản phẩm y học nổi tiếng nhất từ vi khuẩn biến đổi gene là gì?", correctAnswer: "Insulin" },
        { question: "[Vận dụng] Phương pháp nào giúp tạo ra giống dâu tằm tam bội (3n) năng suất lá cao?", correctAnswer: "Gây đột biến đa bội" },
        { question: "[Vận dụng] Trong công nghệ gene, bước nào quan trọng nhất để tạo ra DNA lai?", correctAnswer: "Tạo DNA tái tổ hợp" },
        { question: "[Vận dụng] Kỹ thuật nào giúp tạo ra các cây con sạch bệnh từ đỉnh sinh trưởng?", correctAnswer: "Nuôi cấy mô" },
        { question: "[Vận dụng] Để xác định một tế bào đã nhận được gene lạ hay chưa, người ta dùng gene gì?", correctAnswer: "Gene đánh dấu" }
      ],
      essay: [
        { question: "So sánh ưu điểm và nhược điểm của phương pháp chọn giống bằng công nghệ gene so với các phương pháp chọn giống truyền thống. Tại sao công nghệ gene được coi là một cuộc cách mạng trong chọn giống?", suggestedAnswer: "Ưu điểm công nghệ gene: Chính xác, nhanh chóng, có thể chuyển gene giữa các loài rất xa nhau (vượt ranh giới loài). Nhược điểm: Kỹ thuật phức tạp, chi phí cao, cần kiểm soát an toàn sinh học. Cách mạng vì: Nó cho phép con người chủ động thiết kế bộ gene theo ý muốn, tạo ra những sinh vật có đặc tính hoàn toàn mới mà lai hữu tính hay đột biến ngẫu nhiên không thể làm được." }
      ]
    }
  },
  {
    id: "12-17",
    title: "Bài 17: Ôn tập phần Di truyền học",
    description: "Hệ thống hóa kiến thức về cơ chế di truyền và biến dị.",
    content: "Tổng kết các kiến thức trọng tâm từ chương I đến chương V của phần Di truyền học. \n\n1. Cơ chế di truyền và biến dị ở cấp độ phân tử: \n- DNA, mã di truyền, nhân đôi DNA. \n- Phiên mã, dịch mã, điều hòa biểu hiện gene. \n- Đột biến gene. \n\n2. Cơ chế di truyền và biến dị ở cấp độ tế bào: \n- Nhiễm sắc thể, đột biến cấu trúc và số lượng NST. \n\n3. Các quy luật di truyền: \n- Quy luật Mendel (Phân li, Phân li độc lập). \n- Tương tác gene, tác động đa hiệu của gene. \n- Di truyền liên kết, hoán vị gene. \n- Di truyền liên kết giới tính, di truyền ngoài nhân. \n- Ảnh hưởng của môi trường lên biểu hiện gene. \n\n4. Di truyền học quần thể: \n- Cấu trúc di truyền của quần thể tự phối và ngẫu phối. \n- Định luật Hardy-Weinberg. \n\n5. Ứng dụng di truyền học: \n- Chọn giống vật nuôi, cây trồng. \n- Di truyền y học người.",
    keyPoints: [
      "Gene là đơn vị di truyền cơ bản.",
      "Biến dị là nguồn nguyên liệu cho tiến hóa và chọn giống.",
      "Các quy luật di truyền giải thích sự vận động của vật chất di truyền qua các thế hệ."
    ],
    mindMap: {
      id: "root-12-17",
      label: "Ôn tập Di truyền",
      children: [
        { id: "ot1", label: "Cấp phân tử", children: [{ id: "ot1-1", label: "DNA/RNA" }, { id: "ot1-2", label: "Protein" }] },
        { id: "ot2", label: "Cấp tế bào", children: [{ id: "ot2-1", label: "NST" }, { id: "ot2-2", label: "Phân bào" }] },
        { id: "ot3", label: "Quy luật di truyền", children: [{ id: "ot3-1", label: "Mendel" }, { id: "ot3-2", label: "Morgan" }] },
        { id: "ot4", label: "Ứng dụng", children: [{ id: "ot4-1", label: "Chọn giống" }, { id: "ot4-2", label: "Y học" }] }
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Đơn vị cấu tạo nên DNA là?", options: ["Amino acid", "Nucleotide", "Glucose", "Fatty acid"], correctAnswer: 1 },
        { question: "[Nhận biết] Quá trình tổng hợp RNA từ mạch khuôn DNA gọi là?", options: ["Nhân đôi", "Phiên mã", "Dịch mã", "Điều hòa"], correctAnswer: 1 },
        { question: "[Nhận biết] Bộ ba mở đầu trên mRNA là?", options: ["UAA", "UAG", "UGA", "AUG"], correctAnswer: 3 },
        { question: "[Nhận biết] Đột biến điểm là những biến đổi liên quan đến?", options: ["Một cặp nucleotide", "Một đoạn NST", "Toàn bộ bộ NST", "Nhiều gene"], correctAnswer: 0 },
        { question: "[Nhận biết] Theo Mendel, mỗi tính trạng do một cặp nhân tố di truyền quy định, nay gọi là?", options: ["NST", "Allele", "Protein", "RNA"], correctAnswer: 1 },
        { question: "[Nhận biết] Hiện tượng một gene tác động đến sự biểu hiện của nhiều tính trạng gọi là?", options: ["Tương tác gene", "Tác động đa hiệu", "Liên kết gene", "Hoán vị gene"], correctAnswer: 1 },
        { question: "[Nhận biết] Ở người, cặp NST giới tính ở nữ là?", options: ["XY", "XX", "XO", "XXY"], correctAnswer: 1 },
        { question: "[Nhận biết] Quần thể ngẫu phối đạt trạng thái cân bằng di truyền theo định luật nào?", options: ["Mendel", "Morgan", "Hardy-Weinberg", "Darwin"], correctAnswer: 2 },
        { question: "[Nhận biết] Hội chứng Down là do đột biến số lượng NST ở cặp số?", options: ["13", "18", "21", "23"], correctAnswer: 2 },
        { question: "[Nhận biết] Kỹ thuật đưa gene lạ vào hệ gene của sinh vật gọi là?", options: ["Gây đột biến", "Công nghệ gene", "Nuôi cấy mô", "Lai xa"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao mã di truyền có tính thoái hóa?", options: ["Vì một bộ ba mã hóa cho nhiều amino acid", "Vì nhiều bộ ba cùng mã hóa cho một loại amino acid", "Vì mã di truyền không có dấu phẩy", "Vì mã di truyền dùng chung cho mọi loài"], correctAnswer: 1 },
        { question: "[Thông hiểu] Vai trò của operon Lac ở vi khuẩn E. coli là?", options: ["Tổng hợp đường lactose", "Điều hòa quá trình phân giải lactose", "Gây đột biến gene", "Nhân đôi DNA"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự khác biệt giữa đột biến gene và đột biến NST là?", options: ["Đột biến gene làm thay đổi cấu trúc gene, đột biến NST làm thay đổi cấu trúc hoặc số lượng NST", "Đột biến gene luôn có hại, đột biến NST luôn có lợi", "Đột biến gene xảy ra ở tế bào chất, đột biến NST xảy ra ở nhân", "Không có sự khác biệt"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao liên kết gene lại hạn chế sự xuất hiện của biến dị tổ hợp?", options: ["Vì các gene nằm trên các NST khác nhau", "Vì các gene cùng nằm trên một NST và di truyền cùng nhau", "Vì nó gây đột biến", "Vì nó làm mất gene"], correctAnswer: 1 },
        { question: "[Thông hiểu] Ý nghĩa của hoán vị gene trong tiến hóa là?", options: ["Làm giảm biến dị", "Tạo ra các tổ hợp gene mới, tăng sự đa dạng di truyền", "Gây chết cá thể", "Ngăn chặn đột biến"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao tính trạng do gene ngoài nhân quy định lại di truyền theo dòng mẹ?", options: ["Vì tinh trùng không có tế bào chất", "Vì hợp tử nhận hầu hết tế bào chất từ trứng", "Vì gene mẹ át chế gene bố", "Vì gene ngoài nhân chỉ có ở nữ"], correctAnswer: 1 },
        { question: "[Thông hiểu] Mức phản ứng của một kiểu gene là?", options: ["Tập hợp các kiểu hình của cùng một kiểu gene trong các môi trường khác nhau", "Khả năng đột biến của kiểu gene", "Tốc độ nhân đôi của DNA", "Số lượng allele trong kiểu gene"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao ưu thế lai cao nhất ở F1?", options: ["Vì F1 có tỉ lệ dị hợp tử cao nhất", "Vì F1 có tỉ lệ đồng hợp tử cao nhất", "Vì F1 không bị đột biến", "Vì F1 được chăm sóc tốt nhất"], correctAnswer: 0 },
        { question: "[Thông hiểu] Mục đích của phương pháp phả hệ ở người là?", options: ["Xác định quy luật di truyền của tính trạng qua các thế hệ", "Gây đột biến ở người", "Tạo ra người biến đổi gene", "Nhân bản vô tính người"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao định luật Hardy-Weinberg chỉ là mô hình lý thuyết?", options: ["Vì trong tự nhiên luôn có đột biến, chọn lọc và di nhập gene", "Vì quần thể không bao giờ ngẫu phối", "Vì gene luôn thay đổi", "Vì nó quá phức tạp"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một đoạn DNA có 3000 nucleotide. Số chu kỳ xoắn của đoạn DNA này là?", options: ["150", "300", "1500", "3000"], correctAnswer: 0 },
        { question: "[Vận dụng] Phép lai AaBb x AaBb cho tỉ lệ kiểu hình 9:3:3:1 khi?", options: ["Các cặp gene phân li độc lập", "Các cặp gene liên kết hoàn toàn", "Có hoán vị gene", "Có tương tác gene"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu tần số hoán vị gene giữa 2 gene là 20%, khoảng cách giữa chúng trên bản đồ di truyền là?", options: ["10 cM", "20 cM", "40 cM", "50 cM"], correctAnswer: 1 },
        { question: "[Vận dụng] Một quần thể có p(A) = 0.6. Tỉ lệ kiểu gene Aa khi quần thể cân bằng là?", options: ["0.36", "0.48", "0.16", "0.24"], correctAnswer: 1 },
        { question: "[Vận dụng] Bố mù màu, mẹ bình thường (đồng hợp). Xác suất con trai họ bị mù màu là?", options: ["0%", "25%", "50%", "100%"], correctAnswer: 0 },
        { question: "[Vận dụng] Một cây có kiểu gene Aa tự thụ phấn qua 3 thế hệ. Tỉ lệ Aa ở F3 là?", options: ["1/2", "1/4", "1/8", "1/16"], correctAnswer: 2 },
        { question: "[Vận dụng] Để tạo ra cây 4n từ cây 2n, người ta dùng hóa chất?", options: ["EMS", "Colchicine", "NMU", "5-BU"], correctAnswer: 1 },
        { question: "[Vận dụng] Một người có bộ NST 45, XO mắc hội chứng?", options: ["Down", "Turner", "Klinefelter", "Siêu nữ"], correctAnswer: 1 },
        { question: "[Vận dụng] Trong công nghệ gene, enzyme dùng để nối gene cần chuyển vào thể truyền là?", options: ["Restriction", "Ligase", "Polymerase", "Amylase"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu F1 có tỉ lệ kiểu hình 3:1, kiểu gene của bố mẹ (P) có thể là?", options: ["AA x aa", "Aa x Aa", "Aa x aa", "AA x Aa"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] DNA được cấu tạo theo nguyên tắc đa phân và bổ sung.", correctAnswer: true },
        { question: "[Nhận biết] Quá trình dịch mã diễn ra ở trong nhân tế bào.", correctAnswer: false },
        { question: "[Nhận biết] Đột biến gene là nguồn nguyên liệu sơ cấp của tiến hóa.", correctAnswer: true },
        { question: "[Nhận biết] NST là cấu trúc mang gene của tế bào.", correctAnswer: true },
        { question: "[Nhận biết] Quy luật phân li của Mendel áp dụng cho các gene nằm trên các cặp NST khác nhau.", correctAnswer: true },
        { question: "[Nhận biết] Hoán vị gene làm tăng tần số biến dị tổ hợp.", correctAnswer: true },
        { question: "[Nhận biết] Di truyền ngoài nhân không tuân theo các quy luật của Mendel.", correctAnswer: true },
        { question: "[Nhận biết] Quần thể tự phối làm tăng tỉ lệ dị hợp tử.", correctAnswer: false },
        { question: "[Nhận biết] Hội chứng Down là một bệnh di truyền phân tử.", correctAnswer: false },
        { question: "[Nhận biết] Công nghệ gene có thể tạo ra sinh vật biến đổi gene.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Mã di truyền có tính đặc hiệu nghĩa là một bộ ba chỉ mã hóa cho một amino acid.", correctAnswer: true },
        { question: "[Thông hiểu] Đột biến mất một cặp nucleotide thường gây hậu quả nghiêm trọng hơn đột biến thay thế.", correctAnswer: true },
        { question: "[Thông hiểu] Các gene trên cùng một NST luôn di truyền cùng nhau và không bao giờ tách rời.", correctAnswer: false },
        { question: "[Thông hiểu] Tần số hoán vị gene không bao giờ vượt quá 50%.", correctAnswer: true },
        { question: "[Thông hiểu] Kiểu hình là kết quả của sự tương tác giữa kiểu gene và môi trường.", correctAnswer: true },
        { question: "[Thông hiểu] Quần thể ngẫu phối duy trì sự đa dạng di truyền tốt hơn quần thể tự phối.", correctAnswer: true },
        { question: "[Thông hiểu] Ưu thế lai có thể được duy trì vĩnh viễn bằng cách cho tự thụ phấn.", correctAnswer: false },
        { question: "[Thông hiểu] Liệu pháp gene nhằm mục đích sửa chữa các gene bị hỏng trong tế bào người.", correctAnswer: true },
        { question: "[Thông hiểu] Đột biến đa bội lẻ thường không có khả năng sinh sản hữu tính.", correctAnswer: true },
        { question: "[Thông hiểu] Bản đồ di truyền giúp xác định vị trí tương đối của các gene trên NST.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một phân tử DNA nhân đôi 3 lần sẽ tạo ra 8 phân tử DNA con.", correctAnswer: true },
        { question: "[Vận dụng] Phép lai Aa x Aa cho tỉ lệ kiểu gene 1:2:1.", correctAnswer: true },
        { question: "[Vận dụng] Nếu tần số allele a là 0.3 thì tần số kiểu hình lặn khi cân bằng là 0.09.", correctAnswer: true },
        { question: "[Vận dụng] Một người nam bị bệnh máu khó đông sẽ truyền gene bệnh cho tất cả con trai.", correctAnswer: false },
        { question: "[Vận dụng] Cây 'Pomato' mang bộ NST của cả khoai tây và cà chua.", correctAnswer: true },
        { question: "[Vận dụng] Đột biến lặp đoạn NST có thể làm tăng cường sự biểu hiện của một tính trạng.", correctAnswer: true },
        { question: "[Vận dụng] Trong operon Lac, gene cấu trúc chỉ phiên mã khi có chất cảm ứng lactose.", correctAnswer: true },
        { question: "[Vận dụng] Hoán vị gene chỉ xảy ra ở giới cái ở tất cả các loài.", correctAnswer: false },
        { question: "[Vận dụng] Sàng lọc trước sinh có thể phát hiện được hội chứng Down.", correctAnswer: true },
        { question: "[Vận dụng] Kỹ thuật chuyển gene cần có thể truyền là Plasmid hoặc Virus.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tên loại đường cấu tạo nên DNA là gì?", correctAnswer: "Deoxyribose" },
        { question: "[Nhận biết] Quá trình tổng hợp chuỗi polypeptide gọi là gì?", correctAnswer: "Dịch mã" },
        { question: "[Nhận biết] Loại đột biến làm thay đổi trình tự nucleotide trong gene gọi là gì?", correctAnswer: "Đột biến gene" },
        { question: "[Nhận biết] Cấu trúc gồm DNA và protein histone ở sinh vật nhân thực gọi là gì?", correctAnswer: "Nhiễm sắc thể" },
        { question: "[Nhận biết] Tên nhà khoa học tìm ra các quy luật phân li và phân li độc lập?", correctAnswer: "Mendel" },
        { question: "[Nhận biết] Hiện tượng các gene cùng nằm trên một NST di truyền cùng nhau gọi là gì?", correctAnswer: "Liên kết gene" },
        { question: "[Nhận biết] Cơ quan di truyền ngoài nhân nằm ở đâu trong tế bào?", correctAnswer: "Tế bào chất (hoặc Ti thể/Lục lạp)" },
        { question: "[Nhận biết] Trạng thái quần thể có tần số allele không đổi qua các thế hệ gọi là gì?", correctAnswer: "Cân bằng di truyền" },
        { question: "[Nhận biết] Tên hội chứng do có 3 NST số 21?", correctAnswer: "Hội chứng Down" },
        { question: "[Nhận biết] Viết tắt của sinh vật biến đổi gene là gì?", correctAnswer: "GMO" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao mã di truyền được đọc theo bộ ba?", correctAnswer: "Để đủ mã hóa cho 20 loại amino acid" },
        { question: "[Thông hiểu] Đột biến gene cung cấp nguyên liệu gì cho tiến hóa?", correctAnswer: "Nguyên liệu sơ cấp" },
        { question: "[Thông hiểu] Tại sao hoán vị gene tạo ra biến dị tổ hợp?", correctAnswer: "Do sự trao đổi đoạn giữa các NST" },
        { question: "[Thông hiểu] Mối quan hệ giữa kiểu gene, môi trường và kiểu hình là gì?", correctAnswer: "Kiểu gene + Môi trường -> Kiểu hình" },
        { question: "[Thông hiểu] Tại sao quần thể tự phối dẫn đến thoái hóa giống?", correctAnswer: "Do tăng tỉ lệ đồng hợp lặn có hại" },
        { question: "[Thông hiểu] Mục đích của lai khác dòng là gì?", correctAnswer: "Tạo ưu thế lai" },
        { question: "[Thông hiểu] Tại sao phải tư vấn di truyền trước khi kết hôn?", correctAnswer: "Hạn chế sinh con mắc bệnh di truyền" },
        { question: "[Thông hiểu] Vai trò của enzyme Ligase trong công nghệ gene là gì?", correctAnswer: "Nối các đoạn DNA" },
        { question: "[Thông hiểu] Tại sao đột biến cấu trúc NST thường gây hại nặng hơn đột biến gene?", correctAnswer: "Vì làm mất hoặc thay đổi nhiều gene cùng lúc" },
        { question: "[Thông hiểu] Điều kiện để định luật Hardy-Weinberg nghiệm đúng là gì?", correctAnswer: "Quần thể lớn, ngẫu phối, không nhân tố tiến hóa" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một gene có 1200 nucleotide, chiều dài của gene là bao nhiêu Angstrom?", correctAnswer: "2040" },
        { question: "[Vận dụng] Phép lai AaBb x aabb cho tỉ lệ kiểu hình là bao nhiêu?", correctAnswer: "1:1:1:1" },
        { question: "[Vận dụng] Nếu f = 40%, tỉ lệ giao tử hoán vị là bao nhiêu %?", correctAnswer: "20" },
        { question: "[Vận dụng] Quần thể có q(a) = 0.2. Tỉ lệ kiểu gene AA khi cân bằng là bao nhiêu?", correctAnswer: "0.64" },
        { question: "[Vận dụng] Một người phụ nữ XO có bao nhiêu NST trong tế bào sinh dưỡng?", correctAnswer: "45" },
        { question: "[Vận dụng] Tỉ lệ kiểu hình ở F2 trong tương tác bổ trợ 9:7 là bao nhiêu loại kiểu hình?", correctAnswer: "2" },
        { question: "[Vận dụng] Để nhân nhanh một giống lan quý, người ta dùng kỹ thuật gì?", correctAnswer: "Nuôi cấy mô" },
        { question: "[Vận dụng] Một đoạn mRNA có 300 nucleotide sẽ mã hóa cho chuỗi polypeptide có bao nhiêu amino acid (không tính mã kết thúc)?", correctAnswer: "99" },
        { question: "[Vận dụng] Nếu p = 0.5, tỉ lệ kiểu gene dị hợp Aa khi cân bằng là bao nhiêu %?", correctAnswer: "50" },
        { question: "[Vận dụng] Phép lai XAXa x XAY cho tỉ lệ con trai bị bệnh là bao nhiêu %?", correctAnswer: "25 (hoặc 50% số con trai)" }
      ],
      essay: [
        { question: "Hãy hệ thống hóa các nhân tố làm thay đổi tần số allele và thành phần kiểu gene của quần thể. Tại sao đột biến gene được coi là nguồn nguyên liệu sơ cấp, còn biến dị tổ hợp là nguồn nguyên liệu thứ cấp cho quá trình tiến hóa?", suggestedAnswer: "Các nhân tố: Đột biến, Di nhập gene, Chọn lọc tự nhiên, Các yếu tố ngẫu nhiên, Giao phối không ngẫu nhiên. Đột biến gene tạo ra các allele mới hoàn toàn (nguyên liệu sơ cấp). Biến dị tổ hợp sắp xếp lại các allele đã có qua quá trình giao phối để tạo ra các kiểu gene mới (nguyên liệu thứ cấp)." }
      ]
    }
  },
  {
    id: "12-18",
    title: "Bài 18: Bằng chứng tiến hóa",
    description: "Các cơ sở chứng minh quá trình tiến hóa.",
    content: "Các bằng chứng tiến hóa giúp các nhà khoa học xác định mối quan hệ họ hàng giữa các loài và lịch sử phát triển của sinh giới. \n\n1. Bằng chứng trực tiếp (Hóa thạch): \n- Hóa thạch là di tích của các sinh vật đã từng sinh sống trong các đại địa chất còn lưu lại trong các lớp đất đá của vỏ Trái Đất. \n- Giúp xác định lịch sử phát sinh, phát triển và diệt vong của các loài. \n\n2. Bằng chứng gián tiếp: \n- Bằng chứng giải phẫu so sánh: \n  + Cơ quan tương đồng: Cùng nguồn gốc, nằm ở những vị trí tương ứng nhưng có thể thực hiện các chức năng khác nhau (ví dụ: cánh dơi và tay người). Phản ánh hướng tiến hóa phân li. \n  + Cơ quan tương tự: Khác nguồn gốc nhưng thực hiện chức năng giống nhau (ví dụ: cánh chim và cánh côn trùng). Phản ánh hướng tiến hóa đồng quy. \n  + Cơ quan thoái hóa: Cơ quan phát triển không đầy đủ ở cơ thể trưởng thành, không còn chức năng (ví dụ: xương cụt ở người). \n- Bằng chứng phôi sinh học: Sự giống nhau trong quá trình phát triển phôi của các loài. \n- Bằng chứng sinh học phân tử: Sự giống nhau về cấu tạo DNA, RNA và protein. Các loài càng có quan hệ họ hàng gần thì trình tự nucleotide hoặc amino acid càng giống nhau.",
    keyPoints: [
      "Hóa thạch là bằng chứng trực tiếp quan trọng nhất.",
      "Cơ quan tương đồng phản ánh nguồn gốc chung.",
      "Bằng chứng phân tử là bằng chứng hiện đại và chính xác nhất."
    ],
    mindMap: {
      id: "root-12-18",
      label: "Bằng chứng tiến hóa",
      children: [
        { id: "bcth1", label: "Trực tiếp", children: [{ id: "bcth1-1", label: "Hóa thạch" }] },
        { id: "bcth2", label: "Gián tiếp", children: [
          { id: "bcth2-1", label: "Giải phẫu", children: [{ id: "bcth2-1-1", label: "Tương đồng" }, { id: "bcth2-1-2", label: "Tương tự" }, { id: "bcth2-1-3", label: "Thoái hóa" }] },
          { id: "bcth2-2", label: "Phân tử", children: [{ id: "bcth2-2-1", label: "DNA/Protein" }] },
          { id: "bcth2-3", label: "Phôi sinh học" }
        ]}
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Bằng chứng nào sau đây được coi là bằng chứng trực tiếp của tiến hóa?", options: ["Hóa thạch", "Cơ quan tương đồng", "Cơ quan thoái hóa", "Tương đồng phân tử"], correctAnswer: 0 },
        { question: "[Nhận biết] Những cơ quan có cùng nguồn gốc nhưng khác nhau về chức năng gọi là?", options: ["Cơ quan tương tự", "Cơ quan tương đồng", "Cơ quan thoái hóa", "Cơ quan mới"], correctAnswer: 1 },
        { question: "[Nhận biết] Cánh chim và cánh côn trùng là ví dụ về?", options: ["Cơ quan tương đồng", "Cơ quan tương tự", "Cơ quan thoái hóa", "Cơ quan nguyên thủy"], correctAnswer: 1 },
        { question: "[Nhận biết] Xương cụt ở người là ví dụ về?", options: ["Cơ quan tương đồng", "Cơ quan tương tự", "Cơ quan thoái hóa", "Cơ quan đang phát triển"], correctAnswer: 2 },
        { question: "[Nhận biết] Bằng chứng nào sau đây dựa trên sự giống nhau về trình tự nucleotide trong DNA?", options: ["Giải phẫu so sánh", "Phôi sinh học", "Sinh học phân tử", "Địa sinh học"], correctAnswer: 2 },
        { question: "[Nhận biết] Hóa thạch là di tích của sinh vật để lại trong các lớp?", options: ["Đất đá của vỏ Trái Đất", "Nước biển", "Không khí", "Băng tuyết"], correctAnswer: 0 },
        { question: "[Nhận biết] Cơ quan tương đồng phản ánh hướng tiến hóa nào?", options: ["Tiến hóa phân li", "Tiến hóa đồng quy", "Tiến hóa song hành", "Tiến hóa lùi"], correctAnswer: 0 },
        { question: "[Nhận biết] Các loài có quan hệ họ hàng càng gần thì?", options: ["Trình tự amino acid trong protein càng giống nhau", "Trình tự amino acid trong protein càng khác nhau", "Cấu tạo giải phẫu càng khác nhau", "Hóa thạch càng ít"], correctAnswer: 0 },
        { question: "[Nhận biết] Ví dụ nào sau đây là cơ quan tương đồng?", options: ["Cánh dơi và tay người", "Cánh chim và cánh bướm", "Gai xương rồng và gai hoa hồng", "Chân chuột chũi và chân dế mủi"], correctAnswer: 0 },
        { question: "[Nhận biết] Ruột thừa ở người được coi là?", options: ["Cơ quan tương đồng", "Cơ quan tương tự", "Cơ quan thoái hóa", "Cơ quan tiêu hóa chính"], correctAnswer: 2 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao cơ quan tương đồng lại có chức năng khác nhau?", options: ["Do chúng thích nghi với các môi trường sống khác nhau", "Do chúng có nguồn gốc khác nhau", "Do đột biến gene", "Do chọn lọc tự nhiên làm thay đổi cấu trúc"], correctAnswer: 0 },
        { question: "[Thông hiểu] Ý nghĩa của việc nghiên cứu hóa thạch là?", options: ["Biết được lịch sử phát sinh và phát triển của sinh giới", "Xác định tuổi của Trái Đất", "Tạo ra các loài mới", "Chứng minh sự bất biến của loài"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao cơ quan tương tự lại có hình thái giống nhau?", options: ["Do chúng cùng nguồn gốc", "Do chúng cùng thực hiện một chức năng trong môi trường giống nhau", "Do chúng có cùng bộ NST", "Do ngẫu nhiên"], correctAnswer: 1 },
        { question: "[Thông hiểu] Bằng chứng phôi sinh học cho thấy?", options: ["Các loài có quan hệ họ hàng càng gần thì quá trình phát triển phôi càng giống nhau", "Các loài không có quan hệ gì với nhau", "Phôi của mọi loài đều giống hệt nhau", "Sự tiến hóa là do môi trường"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao bằng chứng sinh học phân tử được coi là bằng chứng hiện đại và chính xác nhất?", options: ["Vì nó nghiên cứu ở cấp độ tế bào", "Vì nó nghiên cứu ở cấp độ phân tử (DNA, Protein) mang thông tin di truyền", "Vì nó dễ quan sát", "Vì nó không thay đổi"], correctAnswer: 1 },
        { question: "[Thông hiểu] Cơ quan thoái hóa vẫn còn tồn tại ở sinh vật là vì?", options: ["Chúng không gây hại nên không bị chọn lọc tự nhiên đào thải", "Chúng vẫn còn chức năng quan trọng", "Do đột biến liên tục tạo ra", "Do chúng mới hình thành"], correctAnswer: 0 },
        { question: "[Thông hiểu] Sự giống nhau về cấu tạo của các acid amin trong protein của các loài khác nhau chứng tỏ?", options: ["Nguồn gốc chung của sinh giới", "Sự tiến hóa đồng quy", "Sự biến đổi của môi trường", "Sự khác biệt về kiểu gene"], correctAnswer: 0 },
        { question: "[Thông hiểu] Gai xương rồng và tua cuốn của đậu Hà Lan là cơ quan tương đồng vì?", options: ["Chúng đều là biến dạng của lá", "Chúng đều có chức năng bảo vệ", "Chúng đều có chức năng leo trèo", "Chúng có hình thái giống nhau"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao cá voi có chi trước biến đổi thành vây nhưng vẫn có cấu tạo xương giống tay người?", options: ["Vì cá voi có nguồn gốc từ động vật có vú trên cạn", "Vì cá voi là loài cá", "Do sự trùng hợp ngẫu nhiên", "Do môi trường nước quy định"], correctAnswer: 0 },
        { question: "[Thông hiểu] Hiện tượng lại giống ở người (như có đuôi dài) là minh chứng cho?", options: ["Sự tồn tại của các gene quy định cơ quan thoái hóa", "Sự tiến hóa vượt bậc", "Sự đột biến có lợi", "Sự thay đổi của môi trường"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu hai loài có trình tự nucleotide trong cùng một gene giống nhau 98%, ta có thể kết luận?", options: ["Hai loài có quan hệ họ hàng rất gần gũi", "Hai loài không có quan hệ họ hàng", "Hai loài là một", "Hai loài có quan hệ họ hàng rất xa"], correctAnswer: 0 },
        { question: "[Vận dụng] Để xác định mối quan hệ họ hàng giữa các loài thực vật, người ta thường so sánh trình tự nucleotide của gene nào?", options: ["Gene trong lục lạp", "Gene trong nhân", "Gene trong ti thể", "Tất cả các loại gene trên"], correctAnswer: 3 },
        { question: "[Vận dụng] Trong các cặp cơ quan sau, cặp nào là cơ quan tương đồng?", options: ["Tuyến nọc độc của rắn và tuyến nước bọt của người", "Cánh chim và cánh bướm", "Vây cá mập và vây cá voi", "Gai hoa hồng và gai xương rồng"], correctAnswer: 0 },
        { question: "[Vận dụng] Khi so sánh trình tự amino acid trong chuỗi hemoglobin của người và các loài vượn người, loài nào giống người nhất?", options: ["Tinh tinh", "Gorilla", "Đười ươi", "Vượn"], correctAnswer: 0 },
        { question: "[Vận dụng] Một hóa thạch được tìm thấy ở lớp đất sâu hơn một hóa thạch khác. Ta có thể dự đoán?", options: ["Hóa thạch ở sâu hơn có tuổi lớn hơn", "Hóa thạch ở nông hơn có tuổi lớn hơn", "Hai hóa thạch có cùng tuổi", "Không thể xác định được"], correctAnswer: 0 },
        { question: "[Vận dụng] Cặp cơ quan nào sau đây phản ánh hướng tiến hóa đồng quy?", options: ["Cánh chim và cánh côn trùng", "Cánh dơi và tay người", "Gai xương rồng và tua cuốn đậu Hà Lan", "Chi trước của mèo và vây cá voi"], correctAnswer: 0 },
        { question: "[Vận dụng] Việc tìm thấy hóa thạch của loài chim cổ (có răng và đuôi dài như bò sát) chứng tỏ?", options: ["Chim có nguồn gốc từ bò sát", "Bò sát có nguồn gốc từ chim", "Chim và bò sát không liên quan", "Chim cổ là loài bò sát"], correctAnswer: 0 },
        { question: "[Vận dụng] Tại sao mã di truyền có tính phổ biến là một bằng chứng quan trọng cho nguồn gốc chung của sinh giới?", options: ["Vì nó cho thấy mọi loài đều dùng chung một bảng mã di truyền", "Vì nó cho thấy mã di truyền rất phức tạp", "Vì nó cho thấy sự đa dạng của sinh giới", "Vì nó cho thấy sự thay đổi của gene"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu một loài có nhiều cơ quan thoái hóa hơn loài khác khi so sánh với tổ tiên, điều đó cho thấy?", options: ["Loài đó đã trải qua quá trình biến đổi mạnh mẽ hơn để thích nghi", "Loài đó kém tiến hóa hơn", "Loài đó sắp bị tuyệt chủng", "Loài đó không tiến hóa"], correctAnswer: 0 },
        { question: "[Vận dụng] Trong các bằng chứng sau, bằng chứng nào có thể giúp xác định chính xác nhất thời gian xuất hiện của một loài?", options: ["Hóa thạch", "Cơ quan tương đồng", "Tương đồng phân tử", "Phôi sinh học"], correctAnswer: 0 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Hóa thạch là bằng chứng trực tiếp của tiến hóa.", correctAnswer: true },
        { question: "[Nhận biết] Cơ quan tương đồng có cùng nguồn gốc.", correctAnswer: true },
        { question: "[Nhận biết] Cánh chim và cánh bướm là cơ quan tương đồng.", correctAnswer: false },
        { question: "[Nhận biết] Cơ quan thoái hóa không còn chức năng ở cơ thể trưởng thành.", correctAnswer: true },
        { question: "[Nhận biết] Bằng chứng sinh học phân tử nghiên cứu về DNA và Protein.", correctAnswer: true },
        { question: "[Nhận biết] Cơ quan tương tự phản ánh hướng tiến hóa phân li.", correctAnswer: false },
        { question: "[Nhận biết] Mọi sinh vật đều có chung mã di truyền (trừ vài ngoại lệ).", correctAnswer: true },
        { question: "[Nhận biết] Phôi của các loài động vật có xương sống giai đoạn đầu rất giống nhau.", correctAnswer: true },
        { question: "[Nhận biết] Ruột thừa ở người là cơ quan tương tự.", correctAnswer: false },
        { question: "[Nhận biết] Hóa thạch giúp xác định tuổi của các lớp đất đá.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Cơ quan tương đồng có thể có chức năng khác nhau do thích nghi với môi trường khác nhau.", correctAnswer: true },
        { question: "[Thông hiểu] Cơ quan tương tự cho thấy sự thích nghi với cùng một điều kiện môi trường.", correctAnswer: true },
        { question: "[Thông hiểu] Sự giống nhau về trình tự nucleotide giữa các loài chứng tỏ chúng có quan hệ họ hàng.", correctAnswer: true },
        { question: "[Thông hiểu] Cơ quan thoái hóa là minh chứng cho việc sinh vật đã thay đổi so với tổ tiên.", correctAnswer: true },
        { question: "[Thông hiểu] Phôi sinh học cho thấy sự lặp lại các giai đoạn tiến hóa của tổ tiên trong quá trình phát triển cá thể.", correctAnswer: true },
        { question: "[Thông hiểu] Các loài càng xa nhau về mặt phân loại thì trình tự amino acid trong protein càng giống nhau.", correctAnswer: false },
        { question: "[Thông hiểu] Gai xương rồng và gai hoa hồng là cơ quan tương đồng.", correctAnswer: false },
        { question: "[Thông hiểu] Hóa thạch chỉ bao gồm xương của động vật.", correctAnswer: false },
        { question: "[Thông hiểu] Sự tương đồng về các cơ chế di truyền (nhân đôi, phiên mã, dịch mã) là bằng chứng phân tử.", correctAnswer: true },
        { question: "[Thông hiểu] Tiến hóa đồng quy tạo ra các cơ quan tương đồng.", correctAnswer: false },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] So sánh DNA là cách tốt nhất để phân biệt hai loài có hình thái giống hệt nhau.", correctAnswer: true },
        { question: "[Vận dụng] Nếu hai loài có chung 99% trình tự gene, chúng chắc chắn là cùng một loài.", correctAnswer: false },
        { question: "[Vận dụng] Việc tìm thấy hóa thạch cá có phổi chứng minh sự chuyển đổi từ môi trường nước lên cạn.", correctAnswer: true },
        { question: "[Vận dụng] Đuôi ở người là một ví dụ về hiện tượng lại giống.", correctAnswer: true },
        { question: "[Vận dụng] Cánh dơi, vây cá voi và tay người đều có cấu trúc xương tương đồng.", correctAnswer: true },
        { question: "[Vận dụng] Cơ quan tương tự không giúp xác định quan hệ họ hàng gần gũi giữa các loài.", correctAnswer: true },
        { question: "[Vận dụng] Tất cả các loài sinh vật hiện nay đều có chung một tổ tiên xa xưa.", correctAnswer: true },
        { question: "[Vận dụng] Bằng chứng phân tử có thể dùng để xây dựng cây phát sinh chủng loại.", correctAnswer: true },
        { question: "[Vận dụng] Hóa thạch trong hổ phách là một dạng hóa thạch nguyên vẹn.", correctAnswer: true },
        { question: "[Vận dụng] Sự giống nhau về các enzyme chuyển hóa năng lượng là bằng chứng sinh học phân tử.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tên gọi chung của các di tích sinh vật trong đất đá là gì?", correctAnswer: "Hóa thạch" },
        { question: "[Nhận biết] Cơ quan cùng nguồn gốc nhưng khác chức năng gọi là gì?", correctAnswer: "Cơ quan tương đồng" },
        { question: "[Nhận biết] Cơ quan khác nguồn gốc nhưng cùng chức năng gọi là gì?", correctAnswer: "Cơ quan tương tự" },
        { question: "[Nhận biết] Cơ quan không còn chức năng ở người như xương cụt gọi là gì?", correctAnswer: "Cơ quan thoái hóa" },
        { question: "[Nhận biết] Loại bằng chứng nghiên cứu về DNA và Protein gọi là gì?", correctAnswer: "Bằng chứng sinh học phân tử" },
        { question: "[Nhận biết] Hướng tiến hóa tạo ra cơ quan tương đồng là gì?", correctAnswer: "Tiến hóa phân li" },
        { question: "[Nhận biết] Hướng tiến hóa tạo ra cơ quan tương tự là gì?", correctAnswer: "Tiến hóa đồng quy" },
        { question: "[Nhận biết] Bằng chứng nào nghiên cứu sự phát triển của hợp tử thành cơ thể?", correctAnswer: "Phôi sinh học" },
        { question: "[Nhận biết] Ví dụ về cơ quan thoái hóa ở hệ tiêu hóa người là gì?", correctAnswer: "Ruột thừa" },
        { question: "[Nhận biết] Bằng chứng nào được coi là bằng chứng trực tiếp?", correctAnswer: "Hóa thạch" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao tay người và cánh dơi là cơ quan tương đồng?", correctAnswer: "Cùng nguồn gốc (chi trước)" },
        { question: "[Thông hiểu] Tại sao cánh chim và cánh bướm là cơ quan tương tự?", correctAnswer: "Khác nguồn gốc (xương vs màng da)" },
        { question: "[Thông hiểu] Bằng chứng phân tử cho thấy điều gì về nguồn gốc sinh giới?", correctAnswer: "Nguồn gốc chung" },
        { question: "[Thông hiểu] Tại sao hóa thạch giúp xác định lịch sử sinh giới?", correctAnswer: "Lưu giữ di tích sinh vật cổ" },
        { question: "[Thông hiểu] Ý nghĩa của cơ quan thoái hóa là gì?", correctAnswer: "Chứng minh sự thay đổi cấu tạo" },
        { question: "[Thông hiểu] Tại sao phôi các loài chim và thú lại giống nhau ở giai đoạn đầu?", correctAnswer: "Có chung tổ tiên" },
        { question: "[Thông hiểu] Sự tương đồng về mã di truyền gọi là bằng chứng gì?", correctAnswer: "Sinh học phân tử" },
        { question: "[Thông hiểu] Gai xương rồng là biến dạng của cơ quan nào?", correctAnswer: "Lá" },
        { question: "[Thông hiểu] Tại sao cá voi không phải là cá dù có vây?", correctAnswer: "Vì có đặc điểm của thú (vú, phổi)" },
        { question: "[Thông hiểu] Hiện tượng xuất hiện đặc điểm của tổ tiên ở người gọi là gì?", correctAnswer: "Lại giống" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Loài nào có trình tự DNA giống người nhất?", correctAnswer: "Tinh tinh" },
        { question: "[Vận dụng] Khoảng cách giữa các loài trên cây phát sinh dựa vào yếu tố nào?", correctAnswer: "Sự khác biệt phân tử/hình thái" },
        { question: "[Vận dụng] Để biết một vùng đất từng là biển hay lục địa, ta dựa vào gì?", correctAnswer: "Hóa thạch sinh vật" },
        { question: "[Vận dụng] Cặp cơ quan 'vây cá mập và vây cá heo' là tương đồng hay tương tự?", correctAnswer: "Tương tự" },
        { question: "[Vận dụng] Nếu 2 loài có protein giống nhau hoàn toàn, chúng có quan hệ như thế nào?", correctAnswer: "Rất gần (hoặc cùng loài)" },
        { question: "[Vận dụng] Cơ quan nào ở người tương đồng với nọc độc của rắn?", correctAnswer: "Tuyến nước bọt" },
        { question: "[Vận dụng] Việc so sánh trình tự Cytochrome C giúp xác định điều gì?", correctAnswer: "Mối quan hệ họ hàng" },
        { question: "[Vận dụng] Hóa thạch nào giúp chứng minh bò sát tiến hóa thành chim?", correctAnswer: "Chim cổ (Archaeopteryx)" },
        { question: "[Vận dụng] Tại sao không thể dùng cơ quan tương tự để xếp loại họ hàng?", correctAnswer: "Vì không cùng nguồn gốc" },
        { question: "[Vận dụng] Bằng chứng nào giúp khẳng định mọi sinh vật đều được cấu tạo từ tế bào?", correctAnswer: "Tế bào học" }
      ],
      essay: [
        { question: "Phân biệt cơ quan tương đồng và cơ quan tương tự. Tại sao việc phân biệt này lại quan trọng trong việc xây dựng cây phát sinh chủng loại của các loài sinh vật?", suggestedAnswer: "Cơ quan tương đồng: Cùng nguồn gốc, khác chức năng (phản ánh quan hệ họ hàng). Cơ quan tương tự: Khác nguồn gốc, cùng chức năng (phản ánh sự thích nghi môi trường). Quan trọng vì chỉ có cơ quan tương đồng mới cho thấy mối quan hệ huyết thống thực sự, giúp sắp xếp đúng vị trí các loài trên cây phát sinh, tránh nhầm lẫn do sự giống nhau về hình thái bên ngoài (tiến hóa đồng quy)." }
      ]
    }
  },
  {
    id: "12-19",
    title: "Bài 19: Học thuyết tiến hóa cổ điển và hiện đại",
    description: "Sự phát triển của các quan điểm về tiến hóa.",
    content: "Sự phát triển của các học thuyết tiến hóa từ Darwin đến thuyết tiến hóa tổng hợp hiện đại. \n\n1. Học thuyết tiến hóa Darwin: \n- Biến dị: Biến dị cá thể là nguồn nguyên liệu cho chọn lọc. \n- Chọn lọc tự nhiên: Là quá trình tích lũy các biến dị có lợi, đào thải các biến dị có hại cho sinh vật. \n- Đơn vị chọn lọc: Cá thể. \n- Kết quả: Sự thích nghi của sinh vật và sự hình thành loài mới. \n\n2. Học thuyết tiến hóa tổng hợp hiện đại: \n- Đơn vị tiến hóa: Quần thể (không phải cá thể). \n- Nguồn biến dị: Đột biến (nguyên liệu sơ cấp), biến dị tổ hợp (nguyên liệu thứ cấp). \n- Các nhân tố tiến hóa: Đột biến, di - nhập gene, chọn lọc tự nhiên, các yếu tố ngẫu nhiên, giao phối không ngẫu nhiên. \n- Tiến hóa nhỏ: Quá trình làm thay đổi tần số allele và thành phần kiểu gene của quần thể, dẫn đến hình thành loài mới. \n- Tiến hóa lớn: Quá trình hình thành các đơn vị phân loại trên loài (chi, họ, bộ, lớp, ngành).",
    keyPoints: [
      "Chọn lọc tự nhiên là nhân tố quy định chiều hướng tiến hóa.",
      "Quần thể là đơn vị cơ bản của tiến hóa hiện đại.",
      "Tiến hóa nhỏ có thể nghiên cứu bằng thực nghiệm."
    ],
    mindMap: {
      id: "root-12-19",
      label: "Học thuyết tiến hóa",
      children: [
        { id: "htth1", label: "Darwin", children: [{ id: "htth1-1", label: "Biến dị cá thể" }, { id: "htth1-2", label: "CLTN cá thể" }] },
        { id: "htth2", label: "Hiện đại", children: [
          { id: "htth2-1", label: "Tiến hóa nhỏ", children: [{ id: "htth2-1-1", label: "Quần thể" }, { id: "htth2-1-2", label: "Loài mới" }] },
          { id: "htth2-2", label: "Tiến hóa lớn", children: [{ id: "htth2-2-1", label: "Trên loài" }] },
          { id: "htth2-3", label: "Nhân tố tiến hóa" }
        ]}
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Theo Darwin, đơn vị của chọn lọc tự nhiên là?", options: ["Cá thể", "Quần thể", "Loài", "Hệ sinh thái"], correctAnswer: 0 },
        { question: "[Nhận biết] Theo thuyết tiến hóa hiện đại, đơn vị cơ bản của tiến hóa là?", options: ["Cá thể", "Quần thể", "Dòng họ", "Loài"], correctAnswer: 1 },
        { question: "[Nhận biết] Nguồn nguyên liệu sơ cấp của quá trình tiến hóa là?", options: ["Biến dị tổ hợp", "Đột biến gene", "Thường biến", "Di nhập gene"], correctAnswer: 1 },
        { question: "[Nhận biết] Nhân tố nào sau đây quy định chiều hướng tiến hóa?", options: ["Đột biến", "Chọn lọc tự nhiên", "Các yếu tố ngẫu nhiên", "Giao phối không ngẫu nhiên"], correctAnswer: 1 },
        { question: "[Nhận biết] Quá trình hình thành loài mới được gọi là?", options: ["Tiến hóa nhỏ", "Tiến hóa lớn", "Đột biến", "Thường biến"], correctAnswer: 0 },
        { question: "[Nhận biết] Theo Darwin, động lực của chọn lọc tự nhiên là?", options: ["Sự thay đổi của môi trường", "Cuộc đấu tranh sinh tồn", "Sự tác động của con người", "Đột biến gene"], correctAnswer: 1 },
        { question: "[Nhận biết] Thuyết tiến hóa tổng hợp hiện đại ra đời vào khoảng thời gian nào?", options: ["Thế kỷ 18", "Thế kỷ 19", "Đầu thế kỷ 20", "Giữa thế kỷ 20"], correctAnswer: 3 },
        { question: "[Nhận biết] Tiến hóa lớn là quá trình hình thành các đơn vị phân loại?", options: ["Dưới loài", "Loài", "Trên loài", "Quần thể"], correctAnswer: 2 },
        { question: "[Nhận biết] Theo Darwin, kết quả của chọn lọc tự nhiên là?", options: ["Sự hình thành các đặc điểm thích nghi", "Sự xuất hiện các đột biến mới", "Sự thay đổi tần số allele", "Sự di cư của sinh vật"], correctAnswer: 0 },
        { question: "[Nhận biết] Biến dị tổ hợp được coi là nguồn nguyên liệu gì của tiến hóa?", options: ["Sơ cấp", "Thứ cấp", "Không quan trọng", "Duy nhất"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Điểm khác biệt cơ bản giữa thuyết Darwin và thuyết hiện đại về đơn vị tiến hóa là?", options: ["Darwin cho là cá thể, thuyết hiện đại cho là quần thể", "Darwin cho là quần thể, thuyết hiện đại cho là cá thể", "Cả hai đều cho là cá thể", "Cả hai đều cho là loài"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao chọn lọc tự nhiên lại quy định chiều hướng tiến hóa?", options: ["Vì nó tích lũy các biến dị có lợi và đào thải các biến dị có hại", "Vì nó gây ra các đột biến theo hướng xác định", "Vì nó làm tăng tần số tất cả các allele", "Vì nó ngăn chặn sự giao phối"], correctAnswer: 0 },
        { question: "[Thông hiểu] Vai trò của đột biến trong tiến hóa hiện đại là?", options: ["Tạo ra các allele mới, làm phong phú vốn gene quần thể", "Làm thay đổi tần số allele một cách nhanh chóng", "Định hướng quá trình tiến hóa", "Ngăn chặn sự hình thành loài mới"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tiến hóa nhỏ kết thúc khi?", options: ["Có sự thay đổi tần số allele", "Loài mới được hình thành", "Quần thể bị tiêu diệt", "Có đột biến xảy ra"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao quần thể là đơn vị tiến hóa cơ bản mà không phải là cá thể?", options: ["Vì cá thể có đời sống hữu hạn, quần thể tồn tại lâu dài và có cấu trúc di truyền", "Vì cá thể không bị đột biến", "Vì quần thể lớn hơn cá thể", "Vì cá thể không thể di cư"], correctAnswer: 0 },
        { question: "[Thông hiểu] Theo Darwin, biến dị cá thể là?", options: ["Những sai khác giữa các cá thể cùng loài phát sinh trong quá trình sinh sản", "Những thay đổi do môi trường tác động", "Những đột biến NST", "Những thường biến"], correctAnswer: 0 },
        { question: "[Thông hiểu] Thực chất của chọn lọc tự nhiên theo thuyết hiện đại là gì?", options: ["Sự phân hóa khả năng sống sót và sinh sản của các kiểu gene khác nhau", "Sự tiêu diệt các cá thể yếu", "Sự di cư của các cá thể", "Sự thay đổi của môi trường"], correctAnswer: 0 },
        { question: "[Thông hiểu] Mối quan hệ giữa tiến hóa nhỏ và tiến hóa lớn là?", options: ["Tiến hóa nhỏ là cơ sở của tiến hóa lớn", "Tiến hóa lớn là cơ sở của tiến hóa nhỏ", "Chúng không có quan hệ gì", "Chúng diễn ra hoàn toàn độc lập"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao giao phối không ngẫu nhiên không làm thay đổi tần số allele nhưng vẫn là nhân tố tiến hóa?", options: ["Vì nó làm thay đổi thành phần kiểu gene của quần thể", "Vì nó gây đột biến", "Vì nó làm tăng sự đa dạng", "Vì nó làm giảm số lượng cá thể"], correctAnswer: 0 },
        { question: "[Thông hiểu] Ý nghĩa của việc phân chia tiến hóa nhỏ và tiến hóa lớn là?", options: ["Giúp nghiên cứu tiến hóa ở các cấp độ và quy mô thời gian khác nhau", "Để chứng minh Darwin sai", "Để làm phức tạp vấn đề", "Không có ý nghĩa gì"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một quần thể đang có tần số allele A là 0.7. Sau một thời gian, tần số A trở thành 0.4. Nhân tố nào có thể gây ra sự thay đổi nhanh chóng này?", options: ["Đột biến", "Chọn lọc tự nhiên hoặc các yếu tố ngẫu nhiên", "Giao phối gần", "Thường biến"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu một quần thể bị cách li hoàn toàn về mặt sinh sản với quần thể gốc, kết quả lâu dài sẽ là?", options: ["Hình thành loài mới", "Quần thể bị diệt vong", "Quần thể không thay đổi", "Quần thể trở nên giống hệt quần thể gốc"], correctAnswer: 0 },
        { question: "[Vận dụng] Trong một khu rừng bị ô nhiễm khói bụi đen, loài bướm có màu đen sống sót nhiều hơn loài bướm màu trắng. Đây là ví dụ về?", options: ["Chọn lọc tự nhiên", "Đột biến", "Yếu tố ngẫu nhiên", "Di nhập gene"], correctAnswer: 0 },
        { question: "[Vận dụng] Để nghiên cứu quá trình hình thành các họ, bộ, lớp, các nhà khoa học chủ yếu dựa vào?", options: ["Thực nghiệm trong phòng thí nghiệm", "Bằng chứng hóa thạch và giải phẫu so sánh", "Quan sát quần thể trong vài năm", "Nuôi cấy mô"], correctAnswer: 1 },
        { question: "[Vận dụng] Một gene đột biến lặn có hại sẽ bị chọn lọc tự nhiên đào thải nhanh nhất ở?", options: ["Quần thể sinh vật lưỡng bội", "Quần thể sinh vật đơn bội (như vi khuẩn)", "Quần thể sinh vật đa bội", "Quần thể ngẫu phối"], correctAnswer: 1 },
        { question: "[Vận dụng] Nhân tố nào có thể làm xuất hiện các allele hoàn toàn mới trong một quần thể đang bị cách li?", options: ["Chọn lọc tự nhiên", "Đột biến", "Giao phối gần", "Di nhập gene"], correctAnswer: 1 },
        { question: "[Vận dụng] Nếu tất cả các cá thể trong quần thể đều có kiểu gene giống hệt nhau, chọn lọc tự nhiên sẽ?", options: ["Diễn ra rất nhanh", "Không có hiệu quả đối với sự tiến hóa", "Làm thay đổi tần số allele", "Tạo ra loài mới"], correctAnswer: 1 },
        { question: "[Vận dụng] Sự hình thành các loài chim cánh cụt khác nhau ở các đảo khác nhau là kết quả của?", options: ["Tiến hóa nhỏ", "Tiến hóa lớn", "Đột biến nhân tạo", "Thường biến"], correctAnswer: 0 },
        { question: "[Vận dụng] Nhân tố nào sau đây có thể làm giảm sự đa dạng di truyền của quần thể mạnh nhất?", options: ["Giao phối ngẫu phối", "Các yếu tố ngẫu nhiên (thiên tai, dịch bệnh)", "Đột biến", "Di nhập gene"], correctAnswer: 1 },
        { question: "[Vận dụng] Khi nói về các nhân tố tiến hóa, phát biểu nào sau đây đúng?", options: ["Chọn lọc tự nhiên tác động trực tiếp lên kiểu gene", "Đột biến là nhân tố định hướng tiến hóa", "Giao phối không ngẫu nhiên làm thay đổi tần số allele", "Các yếu tố ngẫu nhiên có thể làm mất đi các allele có lợi"], correctAnswer: 3 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Darwin coi cá thể là đơn vị của chọn lọc tự nhiên.", correctAnswer: true },
        { question: "[Nhận biết] Thuyết tiến hóa hiện đại coi quần thể là đơn vị tiến hóa.", correctAnswer: true },
        { question: "[Nhận biết] Đột biến là nguồn nguyên liệu thứ cấp của tiến hóa.", correctAnswer: false },
        { question: "[Nhận biết] Chọn lọc tự nhiên là nhân tố tiến hóa có hướng.", correctAnswer: true },
        { question: "[Nhận biết] Tiến hóa lớn hình thành các đơn vị trên loài.", correctAnswer: true },
        { question: "[Nhận biết] Biến dị cá thể theo Darwin là những biến đổi đồng loạt do môi trường.", correctAnswer: false },
        { question: "[Nhận biết] Tiến hóa nhỏ dẫn đến sự hình thành loài mới.", correctAnswer: true },
        { question: "[Nhận biết] Các yếu tố ngẫu nhiên luôn làm tăng sự đa dạng di truyền.", correctAnswer: false },
        { question: "[Nhận biết] Giao phối không ngẫu nhiên không làm thay đổi tần số allele.", correctAnswer: true },
        { question: "[Nhận biết] Di nhập gene có thể mang đến các allele mới cho quần thể.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Theo Darwin, chọn lọc tự nhiên tích lũy các biến dị có lợi cho con người.", correctAnswer: false },
        { question: "[Thông hiểu] Thuyết tiến hóa hiện đại đã giải thích được nguyên nhân phát sinh biến dị mà Darwin chưa làm được.", correctAnswer: true },
        { question: "[Thông hiểu] Chọn lọc tự nhiên tác động trực tiếp lên kiểu hình, qua đó làm thay đổi tần số kiểu gene.", correctAnswer: true },
        { question: "[Thông hiểu] Tiến hóa nhỏ diễn ra trong phạm vi hẹp và thời gian ngắn hơn tiến hóa lớn.", correctAnswer: true },
        { question: "[Thông hiểu] Đột biến gene cung cấp nguyên liệu sơ cấp vì nó tạo ra các allele mới.", correctAnswer: true },
        { question: "[Thông hiểu] Giao phối ngẫu phối không được coi là nhân tố tiến hóa vì nó duy trì trạng thái cân bằng di truyền.", correctAnswer: true },
        { question: "[Thông hiểu] Các yếu tố ngẫu nhiên có thể làm thay đổi tần số allele một cách đột ngột không theo hướng xác định.", correctAnswer: true },
        { question: "[Thông hiểu] Tiến hóa lớn có thể được nghiên cứu trực tiếp bằng các thí nghiệm ngắn hạn.", correctAnswer: false },
        { question: "[Thông hiểu] Chọn lọc tự nhiên đào thải allele trội nhanh hơn đào thải allele lặn.", correctAnswer: true },
        { question: "[Thông hiểu] Sự cách li là điều kiện cần thiết để các quần thể tích lũy các sai khác dẫn đến hình thành loài mới.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một quần thể nhỏ dễ bị tác động bởi các yếu tố ngẫu nhiên hơn quần thể lớn.", correctAnswer: true },
        { question: "[Vận dụng] Chọn lọc tự nhiên có thể tạo ra các biến dị mới để giúp sinh vật thích nghi.", correctAnswer: false },
        { question: "[Vận dụng] Nếu không có đột biến và di nhập gene, quần thể sẽ không bao giờ có thêm allele mới.", correctAnswer: true },
        { question: "[Vận dụng] Quá trình hình thành loài mới luôn gắn liền với quá trình tiến hóa nhỏ.", correctAnswer: true },
        { question: "[Vận dụng] Giao phối gần làm tăng tỉ lệ đồng hợp, do đó làm tăng tần số các allele lặn.", correctAnswer: false },
        { question: "[Vận dụng] Chọn lọc chống lại allele lặn sẽ không bao giờ loại bỏ hoàn toàn allele đó khỏi quần thể ngẫu phối.", correctAnswer: true },
        { question: "[Vận dụng] Di nhập gene chỉ có thể làm giảm sự đa dạng di truyền của quần thể nhận.", correctAnswer: false },
        { question: "[Vận dụng] Tiến hóa lớn là sự tích lũy các thay đổi nhỏ qua thời gian dài địa chất.", correctAnswer: true },
        { question: "[Vận dụng] Mọi đột biến đều là nguyên liệu cho tiến hóa.", correctAnswer: false },
        { question: "[Vận dụng] Chọn lọc tự nhiên là nhân tố duy nhất làm thay đổi tần số allele.", correctAnswer: false }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Ai là tác giả của cuốn sách 'Nguồn gốc các loài'?", correctAnswer: "Darwin" },
        { question: "[Nhận biết] Đơn vị tiến hóa cơ bản theo thuyết hiện đại là gì?", correctAnswer: "Quần thể" },
        { question: "[Nhận biết] Nhân tố nào quy định chiều hướng tiến hóa?", correctAnswer: "Chọn lọc tự nhiên" },
        { question: "[Nhận biết] Nguồn nguyên liệu sơ cấp của tiến hóa là gì?", correctAnswer: "Đột biến gene" },
        { question: "[Nhận biết] Quá trình hình thành loài mới gọi là tiến hóa gì?", correctAnswer: "Tiến hóa nhỏ" },
        { question: "[Nhận biết] Quá trình hình thành các đơn vị trên loài gọi là tiến hóa gì?", correctAnswer: "Tiến hóa lớn" },
        { question: "[Nhận biết] Theo Darwin, đối tượng của chọn lọc tự nhiên là gì?", correctAnswer: "Cá thể" },
        { question: "[Nhận biết] Nguồn nguyên liệu thứ cấp của tiến hóa là gì?", correctAnswer: "Biến dị tổ hợp" },
        { question: "[Nhận biết] Nhân tố nào làm thay đổi tần số allele do sự chuyển cư?", correctAnswer: "Di nhập gene" },
        { question: "[Nhận biết] Nhân tố nào làm thay đổi tần số allele một cách ngẫu nhiên?", correctAnswer: "Yếu tố ngẫu nhiên" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao Darwin chưa giải thích được cơ chế di truyền biến dị?", correctAnswer: "Do chưa biết về gene và NST" },
        { question: "[Thông hiểu] Tại sao quần thể là đơn vị tiến hóa?", correctAnswer: "Có cấu trúc di truyền ổn định" },
        { question: "[Thông hiểu] Vai trò của chọn lọc tự nhiên là gì?", correctAnswer: "Sàng lọc và định hướng" },
        { question: "[Thông hiểu] Tại sao đột biến gene là nguyên liệu chính?", correctAnswer: "Tần số thấp nhưng số lượng gene lớn" },
        { question: "[Thông hiểu] Sự khác biệt giữa tiến hóa nhỏ và lớn là gì?", correctAnswer: "Quy mô và thời gian" },
        { question: "[Thông hiểu] Tại sao giao phối không ngẫu nhiên là nhân tố tiến hóa?", correctAnswer: "Làm thay đổi thành phần kiểu gene" },
        { question: "[Thông hiểu] Tại sao CLTN đào thải allele lặn chậm?", correctAnswer: "Do allele lặn tồn tại ở trạng thái dị hợp" },
        { question: "[Thông hiểu] Kết quả của tiến hóa nhỏ là gì?", correctAnswer: "Loài mới" },
        { question: "[Thông hiểu] Tại sao các yếu tố ngẫu nhiên làm nghèo vốn gene?", correctAnswer: "Làm mất đi các allele" },
        { question: "[Thông hiểu] Di nhập gene có vai trò gì?", correctAnswer: "Trao đổi vốn gene giữa các quần thể" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu tần số allele A thay đổi từ 0.5 sang 0.8 chỉ sau một trận lụt, đó là do nhân tố nào?", correctAnswer: "Yếu tố ngẫu nhiên" },
        { question: "[Vận dụng] Để loại bỏ hoàn toàn một tính trạng xấu do gene trội quy định, ta dùng nhân tố nào?", correctAnswer: "Chọn lọc tự nhiên" },
        { question: "[Vận dụng] Một quần thể vi khuẩn kháng thuốc kháng sinh là kết quả của quá trình nào?", correctAnswer: "Tiến hóa nhỏ" },
        { question: "[Vận dụng] Tại sao các đảo xa xôi thường có nhiều loài đặc hữu?", correctAnswer: "Do cách li địa lí lâu dài" },
        { question: "[Vận dụng] Nếu không có biến dị di truyền, tiến hóa có xảy ra không?", correctAnswer: "Không" },
        { question: "[Vận dụng] Nhân tố nào làm tăng biến dị tổ hợp trong quần thể?", correctAnswer: "Giao phối ngẫu phối" },
        { question: "[Vận dụng] Tại sao tiến hóa lớn không thể nghiên cứu bằng thực nghiệm?", correctAnswer: "Thời gian quá dài" },
        { question: "[Vận dụng] Một gene đột biến có lợi sẽ lan rộng nhanh hơn trong quần thể nào (tự phối hay ngẫu phối)?", correctAnswer: "Tự phối" },
        { question: "[Vận dụng] Nhân tố nào có thể làm thay đổi tần số allele mà không theo hướng thích nghi?", correctAnswer: "Yếu tố ngẫu nhiên (hoặc đột biến)" },
        { question: "[Vận dụng] Sự hình thành các lớp Động vật có vú từ Bò sát là ví dụ của tiến hóa gì?", correctAnswer: "Tiến hóa lớn" }
      ],
      essay: [
        { question: "So sánh học thuyết tiến hóa của Darwin và học thuyết tiến hóa tổng hợp hiện đại về các nội dung: đơn vị tiến hóa, nguồn biến dị và vai trò của chọn lọc tự nhiên.", suggestedAnswer: "1. Đơn vị tiến hóa: Darwin cho là cá thể; Thuyết hiện đại cho là quần thể. 2. Nguồn biến dị: Darwin gọi là biến dị cá thể (chưa rõ bản chất); Thuyết hiện đại xác định là đột biến (sơ cấp) và biến dị tổ hợp (thứ cấp). 3. Vai trò CLTN: Darwin coi là nhân tố tích lũy biến dị có lợi; Thuyết hiện đại coi là nhân tố định hướng, làm thay đổi tần số allele và thành phần kiểu gene của quần thể theo hướng thích nghi." }
      ]
    }
  },
  {
    id: "12-20",
    title: "Bài 20: Các nhân tố tiến hóa và cơ chế hình thành loài",
    description: "Các yếu tố làm thay đổi vốn gen quần thể và quá trình tạo thành loài mới.",
    content: "Nghiên cứu về các nhân tố làm thay đổi tần số allele và thành phần kiểu gene của quần thể, cùng các cơ chế dẫn đến sự hình thành loài mới. \n\n1. Các nhân tố tiến hóa: \n- Đột biến: Tạo ra các allele mới (nguyên liệu sơ cấp). \n- Di - nhập gene: Trao đổi gene giữa các quần thể, làm thay đổi vốn gene. \n- Chọn lọc tự nhiên: Nhân tố định hướng, giữ lại kiểu hình thích nghi. \n- Các yếu tố ngẫu nhiên: Làm thay đổi tần số allele đột ngột, có thể làm mất allele có lợi. \n- Giao phối không ngẫu nhiên: Làm thay đổi thành phần kiểu gene (tăng đồng hợp, giảm dị hợp). \n\n2. Cơ chế hình thành loài: \n- Cách li địa lí: Hình thành loài chậm chạp qua nhiều giai đoạn trung gian. \n- Cách li sinh thái: Hình thành loài trong cùng một khu vực địa lí nhưng ở các ổ sinh thái khác nhau. \n- Cách li tập tính: Thay đổi tập tính giao phối. \n- Cách li cơ học: Thay đổi cấu tạo cơ quan sinh sản. \n- Đa bội hóa: Hình thành loài mới nhanh chóng (phổ biến ở thực vật).",
    keyPoints: [
      "Chọn lọc tự nhiên là nhân tố tiến hóa quan trọng nhất.",
      "Cách li sinh sản là dấu hiệu đánh dấu sự xuất hiện loài mới.",
      "Hình thành loài bằng con đường lai xa và đa bội hóa diễn ra rất nhanh."
    ],
    mindMap: {
      id: "root-12-20",
      label: "Cơ chế tiến hóa & Hình thành loài",
      children: [
        { id: "ccth1", label: "Nhân tố tiến hóa", children: [
          { id: "ccth1-1", label: "Đột biến" },
          { id: "ccth1-2", label: "Di - nhập gene" },
          { id: "ccth1-3", label: "CLTN" },
          { id: "ccth1-4", label: "Yếu tố ngẫu nhiên" },
          { id: "ccth1-5", label: "Giao phối không ngẫu nhiên" }
        ]},
        { id: "ccth2", label: "Hình thành loài", children: [
          { id: "ccth2-1", label: "Cách li địa lí" },
          { id: "ccth2-2", label: "Cách li sinh thái" },
          { id: "ccth2-3", label: "Cách li tập tính" },
          { id: "ccth2-4", label: "Lai xa & Đa bội hóa" }
        ]}
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Nhân tố nào sau đây cung cấp nguyên liệu sơ cấp cho quá trình tiến hóa?", options: ["Đột biến", "Chọn lọc tự nhiên", "Di - nhập gene", "Giao phối ngẫu nhiên"], correctAnswer: 0 },
        { question: "[Nhận biết] Nhân tố nào làm thay đổi tần số allele của quần thể theo một hướng xác định?", options: ["Đột biến", "Chọn lọc tự nhiên", "Các yếu tố ngẫu nhiên", "Giao phối không ngẫu nhiên"], correctAnswer: 1 },
        { question: "[Nhận biết] Hiện tượng trao đổi cá thể hoặc giao tử giữa các quần thể gọi là?", options: ["Đột biến", "Di - nhập gene", "Chọn lọc tự nhiên", "Cách li địa lí"], correctAnswer: 1 },
        { question: "[Nhận biết] Nhân tố nào có thể làm mất đi hoàn toàn một allele có lợi khỏi quần thể?", options: ["Chọn lọc tự nhiên", "Các yếu tố ngẫu nhiên", "Đột biến", "Giao phối ngẫu nhiên"], correctAnswer: 1 },
        { question: "[Nhận biết] Giao phối không ngẫu nhiên làm thay đổi yếu tố nào của quần thể?", options: ["Tần số allele", "Thành phần kiểu gene", "Số lượng cá thể", "Kích thước quần thể"], correctAnswer: 1 },
        { question: "[Nhận biết] Dấu hiệu quan trọng nhất để phân biệt hai loài thân thuộc là?", options: ["Cách li địa lí", "Cách li sinh sản", "Sự khác biệt về hình thái", "Sự khác biệt về nơi ở"], correctAnswer: 1 },
        { question: "[Nhận biết] Hình thành loài mới bằng con đường đa bội hóa phổ biến ở nhóm sinh vật nào?", options: ["Động vật", "Thực vật", "Vi khuẩn", "Nấm"], correctAnswer: 1 },
        { question: "[Nhận biết] Cách li trước hợp tử bao gồm?", options: ["Cách li tập tính", "Thụ tinh được nhưng hợp tử chết", "Con lai bất thụ", "Con lai có sức sống kém"], correctAnswer: 0 },
        { question: "[Nhận biết] Nhân tố nào sau đây không làm thay đổi tần số allele của quần thể?", options: ["Đột biến", "Chọn lọc tự nhiên", "Giao phối không ngẫu nhiên", "Di - nhập gene"], correctAnswer: 2 },
        { question: "[Nhận biết] Hình thành loài bằng con đường địa lí thường diễn ra?", options: ["Rất nhanh", "Chậm chạp qua nhiều giai đoạn trung gian", "Chỉ ở thực vật", "Do đột biến đa bội"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao đột biến gene được coi là nguyên liệu chủ yếu của tiến hóa?", options: ["Vì nó phổ biến hơn đột biến NST và ít gây chết hơn", "Vì nó làm thay đổi tần số allele nhanh nhất", "Vì nó luôn tạo ra các đặc điểm có lợi", "Vì nó diễn ra theo hướng xác định"], correctAnswer: 0 },
        { question: "[Thông hiểu] Vai trò của di - nhập gene là gì?", options: ["Làm phong phú vốn gene hoặc làm nghèo vốn gene quần thể", "Luôn làm tăng sự đa dạng di truyền", "Luôn làm giảm tần số allele lặn", "Định hướng quá trình tiến hóa"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao chọn lọc tự nhiên là nhân tố tiến hóa quan trọng nhất?", options: ["Vì nó quy định chiều hướng và nhịp điệu tiến hóa", "Vì nó tạo ra các allele mới", "Vì nó làm thay đổi tần số allele ngẫu nhiên", "Vì nó ngăn chặn đột biến"], correctAnswer: 0 },
        { question: "[Thông hiểu] Các yếu tố ngẫu nhiên có đặc điểm gì?", options: ["Làm thay đổi tần số allele không theo hướng xác định", "Chỉ tác động lên quần thể có kích thước lớn", "Luôn giữ lại các allele có lợi", "Làm tăng sự đa dạng di truyền"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao giao phối không ngẫu nhiên lại làm quần thể bị thoái hóa?", options: ["Vì làm tăng tỉ lệ kiểu gene đồng hợp lặn gây hại", "Vì làm giảm số lượng cá thể", "Vì làm thay đổi tần số allele", "Vì làm xuất hiện đột biến"], correctAnswer: 0 },
        { question: "[Thông hiểu] Ý nghĩa của cách li địa lí trong quá trình hình thành loài là?", options: ["Ngăn cản các cá thể của các quần thể cùng loài giao phối với nhau", "Tạo ra các đột biến mới", "Làm thay đổi trực tiếp kiểu gene của sinh vật", "Làm cho sinh vật thích nghi hơn"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao lai xa và đa bội hóa lại hình thành loài mới nhanh chóng?", options: ["Vì tạo ra bộ NST mới cách li sinh sản ngay lập tức với loài bố mẹ", "Vì nó không cần chọn lọc tự nhiên", "Vì nó diễn ra ở động vật", "Vì nó làm tăng sức sống con lai"], correctAnswer: 0 },
        { question: "[Thông hiểu] Cách li sau hợp tử là hiện tượng?", options: ["Hợp tử được tạo thành nhưng không phát triển hoặc con lai không có khả năng sinh sản", "Các cá thể không giao phối với nhau", "Giao tử đực và cái không gặp nhau", "Cơ quan sinh sản không tương hợp"], correctAnswer: 0 },
        { question: "[Thông hiểu] Một quần thể đang ở trạng thái cân bằng di truyền, nhân tố nào có thể phá vỡ trạng thái này?", options: ["Giao phối ngẫu nhiên", "Đột biến, chọn lọc tự nhiên, di nhập gene", "Không có đột biến", "Kích thước quần thể rất lớn"], correctAnswer: 1 },
        { question: "[Thông hiểu] Sự hình thành loài mới bằng con đường sinh thái thường gặp ở?", options: ["Các loài động vật ít di chuyển", "Các loài chim di cư", "Các loài thú lớn", "Vi khuẩn"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu một quần thể chỉ có 50 cá thể, nhân tố nào sau đây có khả năng làm thay đổi tần số allele mạnh nhất?", options: ["Đột biến", "Các yếu tố ngẫu nhiên", "Chọn lọc tự nhiên", "Di - nhập gene"], correctAnswer: 1 },
        { question: "[Vận dụng] Một loài thực vật có bộ NST 2n = 24. Một loài khác có 2n = 26. Loài lai xa và đa bội hóa từ hai loài này sẽ có bộ NST là?", options: ["50", "25", "48", "52"], correctAnswer: 0 },
        { question: "[Vận dụng] Để phân biệt hai loài chim có hình thái giống hệt nhau nhưng tiếng hót khác nhau, ta dựa vào?", options: ["Cách li tập tính", "Cách li địa lí", "Cách li cơ học", "Cách li sau hợp tử"], correctAnswer: 0 },
        { question: "[Vận dụng] Trong chọn giống, người ta thường dùng nhân tố nào để loại bỏ các gene xấu khỏi quần thể?", options: ["Chọn lọc tự nhiên (nhân tạo)", "Đột biến", "Giao phối gần", "Di nhập gene"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu tần số allele lặn gây bệnh trong quần thể tăng lên sau một vụ núi lửa phun trào, đó là do?", options: ["Các yếu tố ngẫu nhiên", "Chọn lọc tự nhiên", "Đột biến", "Giao phối không ngẫu nhiên"], correctAnswer: 0 },
        { question: "[Vận dụng] Hai quần thể sinh vật sống ở hai hòn đảo khác nhau, sau một thời gian dài không giao phối được với nhau nữa. Đây là kết quả của?", options: ["Cách li địa lí dẫn đến cách li sinh sản", "Cách li sinh thái", "Đột biến đa bội", "Giao phối gần"], correctAnswer: 0 },
        { question: "[Vận dụng] Nhân tố nào có thể làm cho một allele lặn có hại được biểu hiện ra kiểu hình nhanh nhất?", options: ["Giao phối không ngẫu nhiên (tự phối)", "Giao phối ngẫu nhiên", "Di nhập gene", "Đột biến"], correctAnswer: 0 },
        { question: "[Vận dụng] Một gene đột biến lặn xuất hiện trong quần thể ngẫu phối, nó sẽ?", options: ["Tồn tại ở trạng thái dị hợp và chưa bị CLTN đào thải", "Bị CLTN đào thải ngay lập tức", "Làm thay đổi tần số allele nhanh chóng", "Biến mất sau một thế hệ"], correctAnswer: 0 },
        { question: "[Vận dụng] Tại sao các loài thực vật ở đảo xa thường có họ hàng gần với thực vật ở đất liền gần nhất?", options: ["Do di - nhập gene (phát tán hạt phấn, hạt)", "Do đột biến giống nhau", "Do CLTN giống nhau", "Do cùng điều kiện khí hậu"], correctAnswer: 0 },
        { question: "[Vận dụng] Khi nói về quá trình hình thành loài mới, phát biểu nào sau đây đúng?", options: ["Cách li địa lí luôn dẫn đến hình thành loài mới", "Hình thành loài mới bằng đa bội hóa không cần cách li địa lí", "Cách li tập tính là cách li sau hợp tử", "Loài mới luôn có hình thái khác hẳn loài cũ"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Đột biến gene là nguồn nguyên liệu sơ cấp của tiến hóa.", correctAnswer: true },
        { question: "[Nhận biết] Chọn lọc tự nhiên tác động trực tiếp lên kiểu gene.", correctAnswer: false },
        { question: "[Nhận biết] Di - nhập gene có thể làm thay đổi tần số allele của quần thể.", correctAnswer: true },
        { question: "[Nhận biết] Các yếu tố ngẫu nhiên chỉ tác động lên quần thể nhỏ.", correctAnswer: false },
        { question: "[Nhận biết] Giao phối không ngẫu nhiên làm thay đổi tần số allele.", correctAnswer: false },
        { question: "[Nhận biết] Cách li sinh sản là tiêu chuẩn chính để phân biệt hai loài.", correctAnswer: true },
        { question: "[Nhận biết] Đa bội hóa là con đường hình thành loài nhanh nhất.", correctAnswer: true },
        { question: "[Nhận biết] Cách li địa lí là một loại cách li sinh sản.", correctAnswer: false },
        { question: "[Nhận biết] Con lai bất thụ là một ví dụ về cách li sau hợp tử.", correctAnswer: true },
        { question: "[Nhận biết] Nhân tố tiến hóa là nhân tố làm thay đổi tần số allele hoặc thành phần kiểu gene.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Chọn lọc tự nhiên đào thải allele lặn chậm hơn allele trội vì allele lặn có thể tồn tại ở trạng thái dị hợp.", correctAnswer: true },
        { question: "[Thông hiểu] Các yếu tố ngẫu nhiên có thể làm giàu vốn gene của quần thể.", correctAnswer: false },
        { question: "[Thông hiểu] Di - nhập gene có thể làm giảm sự khác biệt di truyền giữa các quần thể.", correctAnswer: true },
        { question: "[Thông hiểu] Giao phối không ngẫu nhiên làm tăng tỉ lệ kiểu gene dị hợp.", correctAnswer: false },
        { question: "[Thông hiểu] Cách li tập tính xảy ra khi các cá thể có mùa sinh sản khác nhau.", correctAnswer: false },
        { question: "[Thông hiểu] Hình thành loài bằng con đường địa lí thường xảy ra ở các loài động vật có khả năng phát tán mạnh.", correctAnswer: true },
        { question: "[Thông hiểu] Đột biến cung cấp nguyên liệu nhưng không định hướng quá trình tiến hóa.", correctAnswer: true },
        { question: "[Thông hiểu] Cách li cơ học là do cấu tạo cơ quan sinh sản không tương hợp.", correctAnswer: true },
        { question: "[Thông hiểu] Mọi đột biến đều có hại cho sinh vật.", correctAnswer: false },
        { question: "[Thông hiểu] Tiến hóa sẽ dừng lại nếu không có biến dị di truyền.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một quần thể đang có tần số A=0.5, a=0.5. Nếu tất cả cá thể aa bị chết, tần số A sẽ tăng lên.", correctAnswer: true },
        { question: "[Vận dụng] Các yếu tố ngẫu nhiên có thể làm một allele có hại trở nên phổ biến trong quần thể nhỏ.", correctAnswer: true },
        { question: "[Vận dụng] Lai xa kèm đa bội hóa tạo ra loài mới có bộ NST song nhị bội.", correctAnswer: true },
        { question: "[Vận dụng] Hai loài ếch sống cùng ao nhưng có tiếng kêu khác nhau nên không giao phối là cách li tập tính.", correctAnswer: true },
        { question: "[Vận dụng] Tự thụ phấn ở thực vật là một dạng giao phối không ngẫu nhiên.", correctAnswer: true },
        { question: "[Vận dụng] Chọn lọc tự nhiên luôn giữ lại những cá thể khỏe mạnh nhất.", correctAnswer: false },
        { question: "[Vận dụng] Di nhập gene luôn có lợi cho quần thể nhận.", correctAnswer: false },
        { question: "[Vận dụng] Cách li địa lí là nguyên nhân trực tiếp gây ra những biến đổi trên cơ thể sinh vật.", correctAnswer: false },
        { question: "[Vận dụng] Một loài mới có thể hình thành mà không cần đến sự tác động của chọn lọc tự nhiên.", correctAnswer: false },
        { question: "[Vận dụng] Sự khác biệt về trình tự DNA giữa hai quần thể càng lớn thì thời gian cách li càng lâu.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Nhân tố nào tạo ra các allele mới?", correctAnswer: "Đột biến" },
        { question: "[Nhận biết] Nhân tố nào quy định chiều hướng tiến hóa?", correctAnswer: "Chọn lọc tự nhiên" },
        { question: "[Nhận biết] Nhân tố nào làm thay đổi tần số allele do sự di cư?", correctAnswer: "Di - nhập gene" },
        { question: "[Nhận biết] Nhân tố nào làm tăng tỉ lệ đồng hợp trong quần thể?", correctAnswer: "Giao phối không ngẫu nhiên" },
        { question: "[Nhận biết] Tên gọi của các nhân tố như thiên tai, dịch bệnh làm thay đổi vốn gene là gì?", correctAnswer: "Yếu tố ngẫu nhiên" },
        { question: "[Nhận biết] Dấu hiệu đánh dấu sự hình thành loài mới là gì?", correctAnswer: "Cách li sinh sản" },
        { question: "[Nhận biết] Hình thành loài bằng đa bội hóa phổ biến ở đâu?", correctAnswer: "Thực vật" },
        { question: "[Nhận biết] Cách li do khác nhau về mùa sinh sản gọi là gì?", correctAnswer: "Cách li thời gian" },
        { question: "[Nhận biết] Cách li do cấu tạo cơ quan sinh sản khác nhau gọi là gì?", correctAnswer: "Cách li cơ học" },
        { question: "[Nhận biết] Nguồn nguyên liệu thứ cấp của tiến hóa là gì?", correctAnswer: "Biến dị tổ hợp" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao CLTN đào thải allele trội nhanh?", correctAnswer: "Vì biểu hiện ra kiểu hình ngay ở trạng thái dị hợp" },
        { question: "[Thông hiểu] Vai trò của cách li địa lí là gì?", correctAnswer: "Ngăn cản giao phối tự do" },
        { question: "[Thông hiểu] Tại sao đột biến gene là nguyên liệu chủ yếu?", correctAnswer: "Ít gây chết và phổ biến hơn đột biến NST" },
        { question: "[Thông hiểu] Kết quả của giao phối không ngẫu nhiên là gì?", correctAnswer: "Tăng đồng hợp, giảm dị hợp" },
        { question: "[Thông hiểu] Tại sao các yếu tố ngẫu nhiên nguy hiểm với quần thể nhỏ?", correctAnswer: "Dễ làm mất allele hoặc làm nghèo vốn gene" },
        { question: "[Thông hiểu] Cách li sau hợp tử biểu hiện như thế nào?", correctAnswer: "Hợp tử chết hoặc con lai bất thụ" },
        { question: "[Thông hiểu] Tại sao lai xa và đa bội hóa tạo loài mới nhanh?", correctAnswer: "Tạo cách li sinh sản tức thì" },
        { question: "[Thông hiểu] Nhân tố nào làm giảm sự khác biệt giữa các quần thể?", correctAnswer: "Di - nhập gene" },
        { question: "[Thông hiểu] Tại sao CLTN không loại bỏ hết allele lặn?", correctAnswer: "Vì allele lặn ẩn trong cá thể dị hợp" },
        { question: "[Thông hiểu] Điều kiện để cách li địa lí hình thành loài mới là gì?", correctAnswer: "Thời gian dài và sự tác động của các nhân tố tiến hóa" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một quần thể vi khuẩn kháng thuốc là do nhân tố nào tác động?", correctAnswer: "Chọn lọc tự nhiên" },
        { question: "[Vận dụng] Nếu 2 loài thực vật lai với nhau tạo ra con lai 2n=20, bộ NST của loài song nhị bội là bao nhiêu?", correctAnswer: "40" },
        { question: "[Vận dụng] Hiện tượng 'hiệu ứng kẻ sáng lập' thuộc nhân tố tiến hóa nào?", correctAnswer: "Yếu tố ngẫu nhiên" },
        { question: "[Vận dụng] Tại sao tự thụ phấn bắt buộc ở ngô lại gây thoái hóa?", correctAnswer: "Tăng tỉ lệ đồng hợp lặn có hại" },
        { question: "[Vận dụng] Hai loài chim sống cùng rừng nhưng một loài kiếm ăn ban đêm, một loài ban ngày là cách li gì?", correctAnswer: "Cách li sinh thái (hoặc thời gian)" },
        { question: "[Vận dụng] Nhân tố nào có thể làm thay đổi tần số allele theo hướng có lợi cho con người trong chăn nuôi?", correctAnswer: "Chọn lọc nhân tạo" },
        { question: "[Vận dụng] Tại sao đột biến lặn có hại vẫn tồn tại trong quần thể?", correctAnswer: "Do tồn tại ở trạng thái dị hợp" },
        { question: "[Vận dụng] Một allele vốn có hại nhưng môi trường thay đổi lại trở nên có lợi, điều này thể hiện tính chất gì của đột biến?", correctAnswer: "Tính tương đối" },
        { question: "[Vận dụng] Hình thành loài bằng con đường nào không cần sự cách li về khoảng cách?", correctAnswer: "Cách li sinh thái/tập tính/đa bội hóa" },
        { question: "[Vận dụng] Nhân tố nào làm thay đổi tần số allele chậm nhất?", correctAnswer: "Đột biến" }
      ],
      essay: [
        { question: "Phân tích vai trò của các nhân tố tiến hóa trong việc làm thay đổi tần số allele và thành phần kiểu gene của quần thể. Nhân tố nào đóng vai trò định hướng quá trình tiến hóa? Tại sao?", suggestedAnswer: "1. Đột biến: Tạo allele mới, thay đổi tần số allele rất chậm. 2. Di - nhập gene: Trao đổi allele, làm thay đổi vốn gene. 3. Yếu tố ngẫu nhiên: Thay đổi tần số allele đột ngột, không hướng. 4. Giao phối không ngẫu nhiên: Thay đổi thành phần kiểu gene (tăng đồng hợp). 5. Chọn lọc tự nhiên: Thay đổi tần số allele theo hướng thích nghi. CLTN là nhân tố định hướng vì nó giữ lại các kiểu hình thích nghi và đào thải kiểu hình không thích nghi, đảm bảo sự tiến hóa có mục đích thích nghi với môi trường." }
      ]
    }
  },
  {
    id: "12-21",
    title: "Bài 21: Quá trình phát sinh và phát triển của sự sống trên Trái Đất",
    description: "Lịch sử hình thành và phát triển của sinh giới qua các đại địa chất.",
    content: "Nghiên cứu về các giai đoạn phát sinh sự sống và lịch sử phát triển của sinh giới. \n\n1. Các giai đoạn phát sinh sự sống: \n- Tiến hóa hóa học: Tổng hợp các chất hữu cơ đơn giản từ các chất vô sinh, sau đó hình thành các đại phân tử (DNA, RNA, Protein). \n- Tiến hóa tiền sinh học: Hình thành các tế bào sơ khai (protobiont) có màng bao bọc và khả năng trao đổi chất. \n- Tiến hóa sinh học: Từ tế bào sơ khai hình thành nên các loài sinh vật như ngày nay dưới tác động của chọn lọc tự nhiên. \n\n2. Lịch sử phát triển sinh giới qua các đại địa chất: \n- Đại Thái cổ: Xuất hiện sinh vật nhân sơ cổ nhất. \n- Đại Nguyên sinh: Tích lũy oxy, xuất hiện sinh vật nhân thực và động vật đa bào. \n- Đại Cổ sinh: Tảo, cá, lưỡng cư, bò sát cổ; thực vật có mạch lên cạn. \n- Đại Trung sinh: Kỉ Jura (bò sát khổng lồ), xuất hiện chim, thú, thực vật có hoa. \n- Đại Tân sinh: Sự phát triển của thú, chim và sự xuất hiện của loài người.",
    keyPoints: [
      "Tiến hóa hóa học là giai đoạn đầu tiên của sự sống.",
      "Hóa thạch là bằng chứng quan trọng nhất về lịch sử sinh giới.",
      "Sự thay đổi địa chất và khí hậu dẫn đến sự tuyệt chủng và phát sinh các loài mới."
    ],
    mindMap: {
      id: "root-12-21",
      label: "Lịch sử sự sống",
      children: [
        { id: "lsss1", label: "Giai đoạn phát sinh", children: [
          { id: "lsss1-1", label: "Hóa học" },
          { id: "lsss1-2", label: "Tiền sinh học" },
          { id: "lsss1-3", label: "Sinh học" }
        ]},
        { id: "lsss2", label: "Các đại địa chất", children: [
          { id: "lsss2-1", label: "Thái cổ & Nguyên sinh" },
          { id: "lsss2-2", label: "Cổ sinh (Tảo, Cá, Lưỡng cư)" },
          { id: "lsss2-3", label: "Trung sinh (Bò sát, Khủng long)" },
          { id: "lsss2-4", label: "Tân sinh (Thú, Người)" }
        ]}
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Giai đoạn đầu tiên của quá trình phát sinh sự sống trên Trái Đất là?", options: ["Tiến hóa hóa học", "Tiến hóa tiền sinh học", "Tiến hóa sinh học", "Tiến hóa địa chất"], correctAnswer: 0 },
        { question: "[Nhận biết] Trong thí nghiệm của Miller và Urey, các chất khí nào được sử dụng để mô phỏng khí quyển nguyên thủy?", options: ["CH4, NH3, H2, hơi nước", "O2, N2, CO2", "H2, O2, N2", "CO2, CH4, O2"], correctAnswer: 0 },
        { question: "[Nhận biết] Sự sống đầu tiên xuất hiện ở môi trường nào?", options: ["Trên cạn", "Trong lòng đất", "Dưới đại dương", "Trong không khí"], correctAnswer: 2 },
        { question: "[Nhận biết] Đại địa chất nào được gọi là 'Kỉ nguyên của bò sát'?", options: ["Đại Cổ sinh", "Đại Trung sinh", "Đại Tân sinh", "Đại Nguyên sinh"], correctAnswer: 1 },
        { question: "[Nhận biết] Loài người xuất hiện vào đại nào?", options: ["Đại Cổ sinh", "Đại Trung sinh", "Đại Tân sinh", "Đại Thái cổ"], correctAnswer: 2 },
        { question: "[Nhận biết] Hóa thạch sinh vật nhân sơ cổ nhất được tìm thấy ở đại nào?", options: ["Đại Thái cổ", "Đại Nguyên sinh", "Đại Cổ sinh", "Đại Trung sinh"], correctAnswer: 0 },
        { question: "[Nhận biết] Kỉ Jura thuộc đại địa chất nào?", options: ["Đại Cổ sinh", "Đại Trung sinh", "Đại Tân sinh", "Đại Nguyên sinh"], correctAnswer: 1 },
        { question: "[Nhận biết] Thực vật có hoa xuất hiện lần đầu ở đại nào?", options: ["Đại Cổ sinh", "Đại Trung sinh", "Đại Tân sinh", "Đại Nguyên sinh"], correctAnswer: 1 },
        { question: "[Nhận biết] Giai đoạn hình thành các tế bào sơ khai gọi là?", options: ["Tiến hóa hóa học", "Tiến hóa tiền sinh học", "Tiến hóa sinh học", "Tiến hóa phân tử"], correctAnswer: 1 },
        { question: "[Nhận biết] Bằng chứng trực tiếp về lịch sử phát triển của sinh giới là?", options: ["Cơ quan tương đồng", "Cơ quan thoái hóa", "Hóa thạch", "Tương đồng DNA"], correctAnswer: 2 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao oxy lại tích lũy nhiều trong khí quyển ở đại Nguyên sinh?", options: ["Do hoạt động quang hợp của vi khuẩn lam và tảo", "Do núi lửa phun trào", "Do sự phân hủy nước", "Do sự xuất hiện của động vật"], correctAnswer: 0 },
        { question: "[Thông hiểu] Ý nghĩa quan trọng nhất của sự xuất hiện màng sinh học trong tiến hóa tiền sinh học là?", options: ["Giúp tế bào sơ khai cách li với môi trường và thực hiện trao đổi chất riêng", "Giúp tế bào di chuyển", "Giúp tế bào tổng hợp protein", "Giúp tế bào nhân đôi DNA"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao thực vật có mạch và động vật lên cạn được ở đại Cổ sinh?", options: ["Do tầng ozone hình thành chắn tia tử ngoại", "Do thức ăn trên cạn nhiều", "Do môi trường nước quá chật chội", "Do đột biến gen"], correctAnswer: 0 },
        { question: "[Thông hiểu] Sự kiện 'Bùng nổ kỉ Cambri' có ý nghĩa gì?", options: ["Sự xuất hiện nhanh chóng của hầu hết các ngành động vật chủ yếu", "Sự diệt vong của khủng long", "Sự xuất hiện của loài người", "Sự hình thành các đại dương"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao bò sát khổng lồ (khủng long) bị tuyệt diệt ở cuối đại Trung sinh?", options: ["Do biến đổi khí hậu đột ngột (thiên thạch va chạm)", "Do thiếu thức ăn", "Do sự cạnh tranh của thú", "Do dịch bệnh"], correctAnswer: 0 },
        { question: "[Thông hiểu] Trong tiến hóa hóa học, nguồn năng lượng để tổng hợp các chất hữu cơ sơ khai là?", options: ["Sấm sét, tia tử ngoại, núi lửa", "Năng lượng ATP", "Năng lượng hóa học", "Ánh sáng mặt trời"], correctAnswer: 0 },
        { question: "[Thông hiểu] Đặc điểm nào của RNA khiến nó được coi là vật chất di truyền đầu tiên trước DNA?", options: ["Có khả năng tự nhân đôi và đóng vai trò như enzyme (ribozyme)", "Có cấu trúc bền vững hơn DNA", "Dễ tổng hợp hơn DNA", "Chứa nhiều thông tin hơn"], correctAnswer: 0 },
        { question: "[Thông hiểu] Sự di cư của các mảng kiến tạo (trôi dạt lục địa) ảnh hưởng đến tiến hóa như thế nào?", options: ["Gây ra sự cách li địa lí và thay đổi khí hậu dẫn đến hình thành loài mới", "Không ảnh hưởng gì", "Làm sinh vật chết hết", "Làm sinh vật biến đổi thành loài khác ngay lập tức"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao đại Tân sinh được gọi là kỉ nguyên của thú và chim?", options: ["Vì chúng phát triển mạnh mẽ và chiếm các ổ sinh thái trống sau khi bò sát tuyệt diệt", "Vì chúng mới xuất hiện", "Vì chúng thông minh hơn", "Vì chúng có kích thước lớn nhất"], correctAnswer: 0 },
        { question: "[Thông hiểu] Hóa thạch giúp các nhà khoa học xác định điều gì?", options: ["Tuổi của các lớp đất đá và lịch sử phát triển của sinh giới", "Tương lai của Trái Đất", "Thành phần hóa học của khí quyển hiện nay", "Vị trí của các hành tinh"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu tìm thấy hóa thạch của một loài thực vật hạt trần ở một lớp đất đá, ta có thể dự đoán lớp đá đó thuộc đại nào?", options: ["Đại Cổ sinh hoặc Trung sinh", "Đại Thái cổ", "Đại Nguyên sinh", "Đại Tân sinh"], correctAnswer: 0 },
        { question: "[Vận dụng] Thí nghiệm của Miller đã chứng minh được điều gì?", options: ["Chất hữu cơ có thể được tổng hợp từ chất vô cơ trong điều kiện nguyên thủy", "Sự sống đầu tiên là vi khuẩn", "DNA là vật chất di truyền đầu tiên", "Tế bào có màng bao bọc"], correctAnswer: 0 },
        { question: "[Vận dụng] Sự xuất hiện của loài người (Homo sapiens) cách đây khoảng bao nhiêu năm?", options: ["200.000 năm", "2 triệu năm", "65 triệu năm", "4 tỷ năm"], correctAnswer: 0 },
        { question: "[Vận dụng] Thứ tự đúng của các giai đoạn tiến hóa hình thành sự sống là?", options: ["Hóa học -> Tiền sinh học -> Sinh học", "Sinh học -> Hóa học -> Tiền sinh học", "Tiền sinh học -> Hóa học -> Sinh học", "Hóa học -> Sinh học -> Tiền sinh học"], correctAnswer: 0 },
        { question: "[Vận dụng] Khi so sánh hóa thạch ở các tầng địa chất khác nhau, ta thấy?", options: ["Càng ở tầng trên, hóa thạch càng có cấu tạo phức tạp và giống loài hiện nay", "Càng ở tầng dưới, hóa thạch càng phức tạp", "Mọi tầng đều giống nhau", "Không có quy luật nào"], correctAnswer: 0 },
        { question: "[Vận dụng] Sự kiện nào đánh dấu sự kết thúc của đại Trung sinh và bắt đầu đại Tân sinh?", options: ["Sự tuyệt chủng hàng loạt của khủng long", "Sự xuất hiện của thực vật hạt kín", "Sự xuất hiện của lưỡng cư", "Sự hình thành các đại dương"], correctAnswer: 0 },
        { question: "[Vận dụng] Tại sao các loài thú túi chỉ còn tồn tại phổ biến ở Úc?", options: ["Do Úc bị cách li địa lí sớm với các lục địa khác", "Do Úc có khí hậu đặc biệt", "Do thú túi ở Úc khỏe hơn", "Do con người bảo vệ"], correctAnswer: 0 },
        { question: "[Vận dụng] Trong lịch sử Trái Đất, sự kiện nào cho phép sinh vật nhân thực phát triển mạnh mẽ?", options: ["Sự tích lũy oxy trong khí quyển", "Sự phun trào núi lửa", "Sự đóng băng toàn cầu", "Sự va chạm của thiên thạch"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu một kỉ địa chất có sự xuất hiện của dương xỉ khổng lồ và rừng rậm, đó thường là kỉ nào?", options: ["Kỉ Than đá (Carbon)", "Kỉ Jura", "Kỉ Đệ tứ", "Kỉ Cambri"], correctAnswer: 0 },
        { question: "[Vận dụng] Việc tìm thấy hóa thạch chim cổ (Archaeopteryx) có đặc điểm của cả bò sát và chim chứng minh?", options: ["Chim có nguồn gốc từ bò sát", "Bò sát có nguồn gốc từ chim", "Chim và bò sát không liên quan", "Chim cổ là loài thú"], correctAnswer: 0 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tiến hóa hóa học là quá trình hình thành các đại phân tử hữu cơ.", correctAnswer: true },
        { question: "[Nhận biết] Khí quyển nguyên thủy chứa rất nhiều khí Oxy (O2).", correctAnswer: false },
        { question: "[Nhận biết] Sự sống đầu tiên xuất hiện ở đại Thái cổ.", correctAnswer: true },
        { question: "[Nhận biết] Khủng long tuyệt chủng vào cuối đại Trung sinh.", correctAnswer: true },
        { question: "[Nhận biết] Loài người xuất hiện ở kỉ Đệ tứ (Quaternary) của đại Tân sinh.", correctAnswer: true },
        { question: "[Nhận biết] Hóa thạch là di tích của sinh vật để lại trong các lớp đất đá.", correctAnswer: true },
        { question: "[Nhận biết] Tiến hóa sinh học bắt đầu từ khi xuất hiện các tế bào sơ khai.", correctAnswer: true },
        { question: "[Nhận biết] Đại Cổ sinh là đại của thực vật hạt kín.", correctAnswer: false },
        { question: "[Nhận biết] Ribozyme là RNA có khả năng xúc tác như enzyme.", correctAnswer: true },
        { question: "[Nhận biết] Trái Đất hình thành cách đây khoảng 4,6 tỷ năm.", correctAnswer: true },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Thí nghiệm của Miller tạo ra được các tế bào sống hoàn chỉnh.", correctAnswer: false },
        { question: "[Thông hiểu] Sự xuất hiện của màng sinh học giúp tế bào sơ khai duy trì nồng độ các chất ổn định.", correctAnswer: true },
        { question: "[Thông hiểu] Tầng ozone bảo vệ sinh vật khỏi tia cực tím, giúp sự sống lên cạn.", correctAnswer: true },
        { question: "[Thông hiểu] Trôi dạt lục địa không ảnh hưởng đến sự tiến hóa của sinh giới.", correctAnswer: false },
        { question: "[Thông hiểu] Đại Nguyên sinh có sự tích lũy oxy nhờ vi khuẩn lam quang hợp.", correctAnswer: true },
        { question: "[Thông hiểu] Bò sát khổng lồ phát triển mạnh nhất ở kỉ Jura.", correctAnswer: true },
        { question: "[Thông hiểu] Thực vật hạt trần xuất hiện trước thực vật hạt kín.", correctAnswer: true },
        { question: "[Thông hiểu] Hóa thạch ở lớp đất càng sâu thì tuổi càng ít.", correctAnswer: false },
        { question: "[Thông hiểu] Sự tuyệt chủng hàng loạt thường do những biến đổi lớn về địa chất và khí hậu.", correctAnswer: true },
        { question: "[Thông hiểu] DNA được chọn lọc làm vật chất di truyền thay RNA vì nó bền vững hơn.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu tìm thấy hóa thạch bọ ba thùy, ta biết đó là lớp đá thuộc đại Cổ sinh.", correctAnswer: true },
        { question: "[Vận dụng] Sự sống có thể phát sinh tự phát từ chất vô cơ trong điều kiện khí quyển hiện nay.", correctAnswer: false },
        { question: "[Vận dụng] Các đại phân tử hữu cơ có thể tự phối hợp để tạo thành các giọt coacervate.", correctAnswer: true },
        { question: "[Vận dụng] Kỉ Phấn trắng (Cretaceous) là kỉ cuối cùng của đại Trung sinh.", correctAnswer: true },
        { question: "[Vận dụng] Sự xuất hiện của con người đã làm thay đổi mạnh mẽ bộ mặt của sinh giới.", correctAnswer: true },
        { question: "[Vận dụng] Hóa thạch chỉ có thể là xương hoặc vỏ cứng của sinh vật.", correctAnswer: false },
        { question: "[Vận dụng] Đại Tân sinh bắt đầu cách đây khoảng 65 triệu năm.", correctAnswer: true },
        { question: "[Vận dụng] Sự đa dạng của các loài thú ở đại Tân sinh là do chúng thích nghi với các ổ sinh thái mà bò sát để lại.", correctAnswer: true },
        { question: "[Vận dụng] Mọi sinh vật hiện nay đều có chung một nguồn gốc từ các tế bào sơ khai.", correctAnswer: true },
        { question: "[Vận dụng] Việc nghiên cứu hóa thạch không giúp ích gì cho việc tìm kiếm dầu mỏ.", correctAnswer: false }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Giai đoạn hình thành chất hữu cơ từ vô cơ gọi là gì?", correctAnswer: "Tiến hóa hóa học" },
        { question: "[Nhận biết] Tên các tế bào sơ khai đầu tiên có màng bao bọc là gì?", correctAnswer: "Protobiont (hoặc Coacervate)" },
        { question: "[Nhận biết] Đại địa chất nào xuất hiện loài người?", correctAnswer: "Đại Tân sinh" },
        { question: "[Nhận biết] Di tích sinh vật trong đất đá gọi là gì?", correctAnswer: "Hóa thạch" },
        { question: "[Nhận biết] Kỉ nào nổi tiếng với các loài khủng long?", correctAnswer: "Kỉ Jura" },
        { question: "[Nhận biết] Đại địa chất nào có sự bùng nổ các ngành động vật?", correctAnswer: "Đại Cổ sinh" },
        { question: "[Nhận biết] Loại acid nucleic nào được coi là vật chất di truyền đầu tiên?", correctAnswer: "RNA" },
        { question: "[Nhận biết] Nguồn năng lượng chính cho tiến hóa hóa học là gì?", correctAnswer: "Sấm sét/Tia tử ngoại" },
        { question: "[Nhận biết] Trái Đất hình thành cách đây bao nhiêu tỷ năm?", correctAnswer: "4,6" },
        { question: "[Nhận biết] Đại địa chất nào tích lũy Oxy trong khí quyển?", correctAnswer: "Đại Nguyên sinh" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao sự sống không phát sinh tự phát ngày nay?", correctAnswer: "Do có Oxy và vi sinh vật phân hủy" },
        { question: "[Thông hiểu] Vai trò của màng sinh học là gì?", correctAnswer: "Cách li và trao đổi chất" },
        { question: "[Thông hiểu] Tại sao thực vật lên cạn được ở đại Cổ sinh?", correctAnswer: "Có tầng Ozone bảo vệ" },
        { question: "[Thông hiểu] Tại sao RNA có thể tự nhân đôi?", correctAnswer: "Nhờ tính chất xúc tác (ribozyme)" },
        { question: "[Thông hiểu] Ý nghĩa của hóa thạch là gì?", correctAnswer: "Bằng chứng lịch sử sinh giới" },
        { question: "[Thông hiểu] Tại sao bò sát khổng lồ tuyệt chủng?", correctAnswer: "Biến đổi khí hậu đột ngột" },
        { question: "[Thông hiểu] Tại sao thú phát triển mạnh ở đại Tân sinh?", correctAnswer: "Chiếm các ổ sinh thái trống" },
        { question: "[Thông hiểu] Trôi dạt lục địa gây ra hiện tượng gì cho sinh vật?", correctAnswer: "Cách li địa lí" },
        { question: "[Thông hiểu] Tại sao DNA thay thế RNA làm vật chất di truyền?", correctAnswer: "Bền vững và sao chép chính xác hơn" },
        { question: "[Thông hiểu] Vi khuẩn lam có vai trò gì ở đại Nguyên sinh?", correctAnswer: "Quang hợp tạo Oxy" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Ai đã thực hiện thí nghiệm tổng hợp acid amin từ khí quyển giả định?", correctAnswer: "Miller (và Urey)" },
        { question: "[Vận dụng] Kỉ nào thuộc đại Cổ sinh có rừng dương xỉ phát triển mạnh?", correctAnswer: "Kỉ Than đá (Carbon)" },
        { question: "[Vận dụng] Loài người hiện đại (Homo sapiens) thuộc kỉ nào?", correctAnswer: "Kỉ Đệ tứ" },
        { question: "[Vận dụng] Để xác định tuổi hóa thạch hàng tỷ năm, người ta dùng đồng vị nào?", correctAnswer: "Uranium-238" },
        { question: "[Vận dụng] Để xác định tuổi hóa thạch mới (dưới 50.000 năm), người ta dùng đồng vị nào?", correctAnswer: "Carbon-14" },
        { question: "[Vận dụng] Sự kiện 'Đại tuyệt chủng' lớn nhất lịch sử diễn ra cuối kỉ nào?", correctAnswer: "Kỉ Permi" },
        { question: "[Vận dụng] Nhóm thực vật nào thống trị đại Trung sinh?", correctAnswer: "Hạt trần" },
        { question: "[Vận dụng] Nhóm thực vật nào thống trị đại Tân sinh?", correctAnswer: "Hạt kín" },
        { question: "[Vận dụng] Sự xuất hiện của sinh vật nào làm thay đổi thành phần khí quyển Trái Đất?", correctAnswer: "Sinh vật quang hợp" },
        { question: "[Vận dụng] Hóa thạch 'Bọ ba thùy' là đặc trưng của đại nào?", correctAnswer: "Đại Cổ sinh" }
      ],
      essay: [
        { question: "Trình bày các giai đoạn chính trong quá trình phát sinh sự sống trên Trái Đất. Tại sao giai đoạn tiến hóa tiền sinh học được coi là bước ngoặt quan trọng?", suggestedAnswer: "1. Tiến hóa hóa học: Tổng hợp chất hữu cơ từ vô cơ. 2. Tiến hóa tiền sinh học: Hình thành các tế bào sơ khai (protobiont). 3. Tiến hóa sinh học: Hình thành các loài sinh vật. Bước ngoặt quan trọng là giai đoạn tiền sinh học vì nó hình thành nên màng sinh học và hệ thống di truyền sơ khai, giúp thực thể sống có khả năng tự duy trì, trao đổi chất và nhân lên, tách biệt với môi trường vô sinh, tạo tiền đề cho sự sống thực thụ xuất hiện." }
      ]
    }
  },
  {
    id: "12-22",
    title: "Bài 22: Môi trường và các nhân tố sinh thái",
    description: "Sự tương tác giữa sinh vật và môi trường sống.",
    content: "Nghiên cứu về các thành phần của môi trường và cách các nhân tố sinh thái tác động lên đời sống sinh vật. \n\n1. Môi trường sống: \n- Là tất cả những gì bao quanh sinh vật, tác động trực tiếp hoặc gián tiếp đến sự sinh trưởng, phát triển và các hoạt động sống của sinh vật. \n- Các loại môi trường: Môi trường cạn, môi trường nước, môi trường đất và môi trường sinh vật. \n\n2. Các nhân tố sinh thái: \n- Nhân tố vô sinh: Các yếu tố không sống (nhiệt độ, ánh sáng, độ ẩm, nồng độ oxy...). \n- Nhân tố hữu sinh: Thế giới hữu cơ của môi trường và mối quan hệ giữa sinh vật với sinh vật (con người là nhân tố hữu sinh đặc biệt). \n\n3. Giới hạn sinh thái và ổ sinh thái: \n- Giới hạn sinh thái: Khoảng giá trị xác định của một nhân tố sinh thái mà ở đó sinh vật có thể tồn tại và phát triển. Bao gồm: Khoảng thuận lợi, khoảng chống chịu và các điểm gây chết. \n- Ổ sinh thái: Là một 'không gian sinh thái' mà ở đó tất cả các nhân tố sinh thái của môi trường nằm trong giới hạn sinh thái cho phép loài đó tồn tại và phát triển lâu dài. Phân biệt với nơi ở (địa chỉ cư trú).",
    keyPoints: [
      "Môi trường sinh vật là môi trường sống của các loài ký sinh.",
      "Ổ sinh thái giúp giảm thiểu sự cạnh tranh giữa các loài.",
      "Giới hạn sinh thái quyết định vùng phân bố của loài."
    ],
    mindMap: {
      id: "root-12-22",
      label: "Môi trường & Nhân tố sinh thái",
      children: [
        { id: "mtnt1", label: "Môi trường", children: [
          { id: "mtnt1-1", label: "Cạn/Nước/Đất" },
          { id: "mtnt1-2", label: "Sinh vật" }
        ]},
        { id: "mtnt2", label: "Nhân tố sinh thái", children: [
          { id: "mtnt2-1", label: "Vô sinh (Lí, Hóa)" },
          { id: "mtnt2-2", label: "Hữu sinh (Sinh vật, Người)" }
        ]},
        { id: "mtnt3", label: "Giới hạn & Ổ sinh thái", children: [
          { id: "mtnt3-1", label: "Khoảng thuận lợi" },
          { id: "mtnt3-2", label: "Ổ sinh thái (Niche)" }
        ]}
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Môi trường sống của sinh vật bao gồm tất cả các nhân tố?", options: ["Xung quanh sinh vật", "Tác động trực tiếp lên sinh vật", "Tác động gián tiếp lên sinh vật", "Bao quanh và tác động trực tiếp hoặc gián tiếp lên sinh vật"], correctAnswer: 3 },
        { question: "[Nhận biết] Nhân tố sinh thái nào sau đây là nhân tố vô sinh?", options: ["Nhiệt độ", "Vi khuẩn", "Cây xanh", "Sâu ăn lá"], correctAnswer: 0 },
        { question: "[Nhận biết] Khoảng giá trị của một nhân tố sinh thái mà ở đó sinh vật có thể tồn tại và phát triển gọi là?", options: ["Ổ sinh thái", "Giới hạn sinh thái", "Khoảng thuận lợi", "Khoảng chống chịu"], correctAnswer: 1 },
        { question: "[Nhận biết] Nhân tố hữu sinh bao gồm?", options: ["Thế giới hữu cơ của môi trường và các mối quan hệ giữa sinh vật với sinh vật", "Chỉ các loài động vật", "Chỉ các loài thực vật", "Đất, nước, không khí"], correctAnswer: 0 },
        { question: "[Nhận biết] Nơi ở của sinh vật là?", options: ["Địa chỉ cư trú của loài", "Vai trò của loài trong hệ sinh thái", "Khoảng thuận lợi của loài", "Giới hạn sinh thái của loài"], correctAnswer: 0 },
        { question: "[Nhận biết] Môi trường nào là nơi sống của các loài giun sán ký sinh?", options: ["Môi trường nước", "Môi trường cạn", "Môi trường sinh vật", "Môi trường đất"], correctAnswer: 2 },
        { question: "[Nhận biết] Khoảng giá trị của nhân tố sinh thái gây ức chế hoạt động sinh lí của sinh vật nhưng chưa gây chết gọi là?", options: ["Khoảng thuận lợi", "Khoảng chống chịu", "Giới hạn sinh thái", "Ổ sinh thái"], correctAnswer: 1 },
        { question: "[Nhận biết] Nhân tố sinh thái nào sau đây được coi là nhân tố hữu sinh đặc biệt?", options: ["Động vật ăn thịt", "Cây chủ", "Con người", "Vi sinh vật phân hủy"], correctAnswer: 2 },
        { question: "[Nhận biết] Ổ sinh thái của một loài là?", options: ["Nơi ở của loài đó", "Một không gian sinh thái đảm bảo cho loài tồn tại và phát triển lâu dài", "Diện tích rừng loài đó sinh sống", "Tổ của loài đó"], correctAnswer: 1 },
        { question: "[Nhận biết] Giới hạn sinh thái về nhiệt độ của cá rô phi ở Việt Nam là?", options: ["5°C - 42°C", "2°C - 44°C", "10°C - 35°C", "0°C - 40°C"], correctAnswer: 0 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao các loài chim cùng sống trên một cây nhưng không cạnh tranh gay gắt?", options: ["Vì chúng có cùng nơi ở nhưng khác nhau về ổ sinh thái thức ăn", "Vì chúng nhường nhịn nhau", "Vì cây rất lớn", "Vì chúng không ăn thịt nhau"], correctAnswer: 0 },
        { question: "[Thông hiểu] Một loài sinh vật có giới hạn sinh thái rộng đối với nhiều nhân tố sẽ có vùng phân bố?", options: ["Hẹp", "Rộng", "Vừa phải", "Không xác định"], correctAnswer: 1 },
        { question: "[Thông hiểu] Khoảng thuận lợi là khoảng giá trị của nhân tố sinh thái mà ở đó sinh vật?", options: ["Có sức sống tốt nhất", "Bị ức chế", "Bắt đầu chết", "Không thể sinh sản"], correctAnswer: 0 },
        { question: "[Thông hiểu] Sự khác biệt cơ bản giữa nơi ở và ổ sinh thái là?", options: ["Nơi ở là địa chỉ, ổ sinh thái là cách sống (vai trò)", "Nơi ở rộng hơn ổ sinh thái", "Ổ sinh thái rộng hơn nơi ở", "Chúng là một"], correctAnswer: 0 },
        { question: "[Thông hiểu] Khi hai loài có ổ sinh thái trùng nhau hoàn toàn, kết quả sẽ là?", options: ["Chúng sống hòa bình", "Một loài sẽ thắng thế và loài kia bị tiêu diệt hoặc phải di cư", "Cả hai loài cùng phát triển mạnh", "Chúng sẽ lai với nhau"], correctAnswer: 1 },
        { question: "[Thông hiểu] Nhân tố ánh sáng ảnh hưởng đến thực vật chủ yếu qua quá trình?", options: ["Quang hợp", "Hô hấp", "Thoát hơi nước", "Hút nước"], correctAnswer: 0 },
        { question: "[Thông hiểu] Động vật biến nhiệt có đặc điểm gì?", options: ["Nhiệt độ cơ thể thay đổi theo nhiệt độ môi trường", "Nhiệt độ cơ thể luôn ổn định", "Chỉ sống ở nơi nóng", "Chỉ sống ở nơi lạnh"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao giới hạn sinh thái quyết định sự phân bố của sinh vật?", options: ["Vì sinh vật chỉ tồn tại được ở nơi có các nhân tố nằm trong giới hạn cho phép", "Vì sinh vật thích di cư", "Vì con người quy định", "Vì thức ăn quyết định"], correctAnswer: 0 },
        { question: "[Thông hiểu] Ổ sinh thái tầng nước của các loài cá trong ao giúp?", options: ["Tận dụng tối đa nguồn thức ăn và không gian sống", "Cá lớn nhanh hơn", "Nước ao sạch hơn", "Cá không bị bệnh"], correctAnswer: 0 },
        { question: "[Thông hiểu] Quy tắc về kích thước các bộ phận cơ thể (tai, đuôi, chi) của động vật hằng nhiệt ở vùng lạnh là?", options: ["Các bộ phận này thường nhỏ lại để giảm mất nhiệt", "Các bộ phận này thường to ra", "Không thay đổi", "Biến mất"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Cá rô phi Việt Nam chết ở nhiệt độ dưới 5,6°C và trên 42°C. Khoảng thuận lợi là 20°C - 35°C. Nếu nhiệt độ nước là 10°C, cá sẽ?", options: ["Sống tốt nhất", "Nằm trong khoảng chống chịu", "Chết ngay lập tức", "Sinh sản mạnh"], correctAnswer: 1 },
        { question: "[Vận dụng] Hai loài sâu cùng ăn lá một loài cây nhưng một loài ăn vào ban ngày, một loài ăn vào ban đêm. Đây là sự phân hóa về?", options: ["Ổ sinh thái thời gian", "Nơi ở", "Giới hạn sinh thái nhiệt độ", "Môi trường sống"], correctAnswer: 0 },
        { question: "[Vận dụng] Để tăng năng suất nuôi cá trong ao, người ta thường nuôi kết hợp nhiều loài cá sống ở các tầng nước khác nhau. Cơ sở khoa học của việc này là?", options: ["Tận dụng các ổ sinh thái khác nhau", "Làm cho ao đẹp hơn", "Để các loài cá bảo vệ nhau", "Giảm lượng oxy tiêu thụ"], correctAnswer: 0 },
        { question: "[Vận dụng] Cây ưa sáng thường có đặc điểm lá như thế nào so với cây ưa bóng?", options: ["Lá nhỏ, màu xanh nhạt, phiến lá dày", "Lá to, màu xanh đậm, phiến lá mỏng", "Lá không có gân", "Lá luôn có lông"], correctAnswer: 0 },
        { question: "[Vận dụng] Một loài cây chỉ sống được ở vùng nhiệt đới có nhiệt độ từ 15°C đến 40°C. Nếu đưa sang vùng ôn đới có nhiệt độ mùa đông 5°C, cây sẽ?", options: ["Chết", "Phát triển bình thường", "Chuyển sang ưa lạnh", "Ra hoa sớm"], correctAnswer: 0 },
        { question: "[Vận dụng] Trong một khu vườn, các loài cây cỏ, cây bụi và cây gỗ lớn cùng sinh sống. Đây là sự phân hóa về?", options: ["Ổ sinh thái tầng cây (ánh sáng)", "Nơi ở", "Môi trường đất", "Nhân tố hữu sinh"], correctAnswer: 0 },
        { question: "[Vận dụng] Khi nói về giới hạn sinh thái, phát biểu nào sau đây đúng?", options: ["Loài có giới hạn sinh thái rộng thường có vùng phân bố rộng", "Giới hạn sinh thái của mọi loài đối với cùng một nhân tố là như nhau", "Cá thể non có giới hạn sinh thái rộng hơn cá thể trưởng thành", "Ngoài giới hạn sinh thái sinh vật vẫn sống được"], correctAnswer: 0 },
        { question: "[Vận dụng] Hiện tượng các loài chim biển cùng làm tổ trên một vách đá nhưng mỗi loài chiếm một độ cao khác nhau là ví dụ về?", options: ["Sự phân hóa ổ sinh thái không gian", "Sự cạnh tranh cùng loài", "Sự hợp tác", "Sự thay đổi môi trường"], correctAnswer: 0 },
        { question: "[Vận dụng] Động vật hằng nhiệt (chim, thú) sống ở vùng lạnh thường có kích thước cơ thể lớn hơn đồng loại ở vùng nóng. Đây là quy tắc?", options: ["Bergman", "Allen", "Haldane", "Darwin"], correctAnswer: 0 },
        { question: "[Vận dụng] Việc trồng xen canh các loại cây trong nông nghiệp dựa trên nguyên lí?", options: ["Tận dụng tối đa các ổ sinh thái về ánh sáng và dinh dưỡng", "Tiết kiệm đất", "Giảm sâu bệnh", "Làm đẹp đồng ruộng"], correctAnswer: 0 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Môi trường cạn bao gồm mặt đất và lớp khí quyển.", correctAnswer: true },
        { question: "[Nhận biết] Nhiệt độ là nhân tố sinh thái hữu sinh.", correctAnswer: false },
        { question: "[Nhận biết] Giới hạn sinh thái là khoảng giá trị mà sinh vật có thể tồn tại.", correctAnswer: true },
        { question: "[Nhận biết] Con người là một nhân tố sinh thái hữu sinh.", correctAnswer: true },
        { question: "[Nhận biết] Ổ sinh thái và nơi ở là hai khái niệm hoàn toàn giống nhau.", correctAnswer: false },
        { question: "[Nhận biết] Khoảng thuận lợi nằm trong giới hạn sinh thái.", correctAnswer: true },
        { question: "[Nhận biết] Môi trường sinh vật là cơ thể của các sinh vật khác.", correctAnswer: true },
        { question: "[Nhận biết] Ánh sáng là nhân tố vô sinh.", correctAnswer: true },
        { question: "[Nhận biết] Điểm gây chết là giới hạn cao nhất hoặc thấp nhất của một nhân tố sinh thái.", correctAnswer: true },
        { question: "[Nhận biết] Thực vật không phải là nhân tố sinh thái của động vật.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Các nhân tố sinh thái tác động lên sinh vật một cách riêng rẽ, không liên quan đến nhau.", correctAnswer: false },
        { question: "[Thông hiểu] Sinh vật có giới hạn sinh thái rộng đối với nhiệt độ thường sống ở vùng nhiệt đới ổn định.", correctAnswer: false },
        { question: "[Thông hiểu] Ổ sinh thái giúp giảm bớt sự cạnh tranh giữa các loài trong quần xã.", correctAnswer: true },
        { question: "[Thông hiểu] Động vật hằng nhiệt có nhiệt độ cơ thể phụ thuộc vào môi trường.", correctAnswer: false },
        { question: "[Thông hiểu] Sự trùng lặp ổ sinh thái là nguyên nhân dẫn đến cạnh tranh.", correctAnswer: true },
        { question: "[Thông hiểu] Cây ưa bóng thường sống dưới tán của các cây khác.", correctAnswer: true },
        { question: "[Thông hiểu] Giới hạn sinh thái của một loài là cố định và không bao giờ thay đổi.", correctAnswer: false },
        { question: "[Thông hiểu] Nhân tố sinh thái hữu sinh bao gồm cả các chất hữu cơ đang phân hủy.", correctAnswer: false },
        { question: "[Thông hiểu] Khoảng chống chịu là khoảng mà sinh vật có sức sống mạnh nhất.", correctAnswer: false },
        { question: "[Thông hiểu] Môi trường đất bao gồm các lớp đất và nước ngầm.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nuôi cá rô phi ở nhiệt độ 43°C cá vẫn có thể sống được.", correctAnswer: false },
        { question: "[Vận dụng] Hai loài có cùng nơi ở có thể không cạnh tranh nếu ổ sinh thái của chúng khác nhau.", correctAnswer: true },
        { question: "[Vận dụng] Cây xương rồng có lá biến thành gai là để thích nghi với môi trường khô hạn.", correctAnswer: true },
        { question: "[Vận dụng] Động vật ở vùng cực thường có tai to để thoát nhiệt.", correctAnswer: false },
        { question: "[Vận dụng] Việc bón phân cho cây là tác động vào nhân tố sinh thái vô sinh.", correctAnswer: true },
        { question: "[Vận dụng] Các loài cá sống ở tầng đáy thường có giới hạn sinh thái về ánh sáng thấp.", correctAnswer: true },
        { question: "[Vận dụng] Sinh vật ký sinh trong ruột người sống trong môi trường sinh vật.", correctAnswer: true },
        { question: "[Vận dụng] Khi nhiệt độ môi trường quá cao, động vật biến nhiệt sẽ tăng cường hoạt động.", correctAnswer: false },
        { question: "[Vận dụng] Ổ sinh thái của một loài có thể thay đổi theo giai đoạn phát triển.", correctAnswer: true },
        { question: "[Vận dụng] Cạnh tranh giữa các loài sẽ gay gắt nhất khi ổ sinh thái của chúng trùng nhau hoàn toàn.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tên gọi các yếu tố môi trường tác động lên sinh vật là gì?", correctAnswer: "Nhân tố sinh thái" },
        { question: "[Nhận biết] Nhân tố sinh thái bao gồm nhân tố vô sinh và nhân tố gì?", correctAnswer: "Nhân tố hữu sinh" },
        { question: "[Nhận biết] Khoảng giá trị nhân tố sinh thái giúp sinh vật sống tốt nhất gọi là gì?", correctAnswer: "Khoảng thuận lợi" },
        { question: "[Nhận biết] Địa chỉ cư trú của một loài gọi là gì?", correctAnswer: "Nơi ở" },
        { question: "[Nhận biết] Không gian sinh thái đảm bảo sự tồn tại của loài gọi là gì?", correctAnswer: "Ổ sinh thái" },
        { question: "[Nhận biết] Môi trường của các loài ký sinh gọi là gì?", correctAnswer: "Môi trường sinh vật" },
        { question: "[Nhận biết] Nhiệt độ, ánh sáng thuộc nhóm nhân tố nào?", correctAnswer: "Nhân tố vô sinh" },
        { question: "[Nhận biết] Giới hạn sinh thái nhiệt độ của cá rô phi VN là bao nhiêu độ C?", correctAnswer: "5-42" },
        { question: "[Nhận biết] Nhân tố sinh thái nào có tác động ý thức đến môi trường?", correctAnswer: "Con người" },
        { question: "[Nhận biết] Khoảng giá trị gây ức chế sinh lí gọi là gì?", correctAnswer: "Khoảng chống chịu" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao con người là nhân tố sinh thái đặc biệt?", correctAnswer: "Có trí tuệ và tác động có ý thức" },
        { question: "[Thông hiểu] Ý nghĩa của sự phân hóa ổ sinh thái là gì?", correctAnswer: "Giảm cạnh tranh, tận dụng nguồn sống" },
        { question: "[Thông hiểu] Tại sao cây ưa sáng có lá dày?", correctAnswer: "Để chịu được cường độ ánh sáng mạnh" },
        { question: "[Thông hiểu] Động vật hằng nhiệt thích nghi với vùng lạnh như thế nào?", correctAnswer: "Kích thước lớn, lớp mỡ dày, chi nhỏ" },
        { question: "[Thông hiểu] Tại sao giới hạn sinh thái quyết định vùng phân bố?", correctAnswer: "Vì sinh vật chỉ sống được trong giới hạn đó" },
        { question: "[Thông hiểu] Mối quan hệ giữa nơi ở và ổ sinh thái là gì?", correctAnswer: "Nơi ở chứa các ổ sinh thái" },
        { question: "[Thông hiểu] Tại sao cá rô phi không sống được ở vùng cực?", correctAnswer: "Vượt quá giới hạn chịu lạnh (dưới 5 độ)" },
        { question: "[Thông hiểu] Nhân tố hữu sinh bao gồm những gì?", correctAnswer: "Sinh vật và mối quan hệ giữa chúng" },
        { question: "[Thông hiểu] Tại sao ổ sinh thái trùng nhau dẫn đến cạnh tranh?", correctAnswer: "Do tranh giành nguồn sống (thức ăn, chỗ ở)" },
        { question: "[Thông hiểu] Giới hạn sinh thái rộng có lợi gì cho loài?", correctAnswer: "Dễ thích nghi, phân bố rộng" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Tại sao trồng ngô xen đậu lại hiệu quả?", correctAnswer: "Tận dụng ổ sinh thái ánh sáng và dinh dưỡng" },
        { question: "[Vận dụng] Tại sao gấu Bắc Cực có tai nhỏ?", correctAnswer: "Giảm diện tích tỏa nhiệt" },
        { question: "[Vận dụng] Một loài sâu ăn lá, một loài ăn thân trên cùng một cây là phân hóa gì?", correctAnswer: "Ổ sinh thái thức ăn/không gian" },
        { question: "[Vận dụng] Tại sao mùa đông cá thường lặn xuống tầng nước sâu?", correctAnswer: "Nhiệt độ ở đó ấm và ổn định hơn" },
        { question: "[Vận dụng] Để diệt sâu hại mà không dùng hóa chất, ta dùng nhân tố nào?", correctAnswer: "Nhân tố hữu sinh (thiên địch)" },
        { question: "[Vận dụng] Tại sao cây trong rừng thường mọc vươn cao?", correctAnswer: "Cạnh tranh ánh sáng" },
        { question: "[Vận dụng] Tại sao không nên nuôi quá nhiều cá trong một diện tích nhỏ?", correctAnswer: "Gây trùng lặp ổ sinh thái, cạnh tranh gay gắt" },
        { question: "[Vận dụng] Tại sao lá cây ưa bóng thường có màu xanh đậm?", correctAnswer: "Chứa nhiều diệp lục để hấp thụ ánh sáng yếu" },
        { question: "[Vận dụng] Hiện tượng 'tỉa cành tự nhiên' ở thực vật là do nhân tố nào?", correctAnswer: "Ánh sáng" },
        { question: "[Vận dụng] Tại sao động vật biến nhiệt thường ngủ đông?", correctAnswer: "Để tránh nhiệt độ thấp vượt giới hạn" }
      ],
      essay: [
        { question: "Phân biệt khái niệm nơi ở và ổ sinh thái. Tại sao các loài có ổ sinh thái trùng nhau lại thường có xu hướng phân hóa ổ sinh thái?", suggestedAnswer: "Nơi ở là địa điểm cư trú, còn ổ sinh thái là cách sống, vai trò của loài trong hệ sinh thái (bao gồm giới hạn sinh thái của tất cả các nhân tố). Các loài trùng ổ sinh thái sẽ cạnh tranh gay gắt về nguồn sống. Để tồn tại cùng nhau, chúng có xu hướng phân hóa ổ sinh thái (thay đổi thức ăn, thời gian hoạt động, vị trí kiếm ăn...) nhằm giảm bớt sự cạnh tranh, giúp các loài cùng tồn tại và tận dụng tối đa nguồn sống của môi trường." }
      ]
    }
  },
  {
    id: "12-23",
    title: "Bài 23: Quần thể sinh vật",
    description: "Đặc điểm, cấu trúc và sự biến động của quần thể sinh vật.",
    content: "Nghiên cứu về các đặc trưng cơ bản của quần thể và các nhân tố ảnh hưởng đến sự biến động số lượng cá thể. \n\n1. Khái niệm quần thể: \n- Là tập hợp các cá thể cùng loài, cùng sinh sống trong một khoảng không gian xác định, vào một thời điểm nhất định, có khả năng sinh sản để duy trì nòi giống. \n\n2. Các mối quan hệ giữa các cá thể: \n- Quan hệ hỗ trợ: Giúp các cá thể khai thác tốt nguồn sống, tăng khả năng sống sót và sinh sản. \n- Quan hệ cạnh tranh: Xảy ra khi mật độ cá thể quá cao hoặc nguồn sống khan hiếm, giúp duy trì mật độ cá thể ở mức phù hợp. \n\n3. Các đặc trưng cơ bản của quần thể: \n- Tỉ lệ giới tính: Tỉ lệ giữa số lượng cá thể đực và cái. \n- Thành phần nhóm tuổi: Nhóm tuổi trước sinh sản, đang sinh sản và sau sinh sản. \n- Sự phân bố cá thể: Phân bố theo nhóm (phổ biến nhất), phân bố đồng đều và phân bố ngẫu nhiên. \n- Mật độ cá thể: Số lượng cá thể trên một đơn vị diện tích hoặc thể tích. \n- Kích thước quần thể: Số lượng cá thể (hoặc sinh khối, năng lượng) cực đại và cực tiểu. \n\n4. Sự biến động số lượng cá thể: \n- Biến động theo chu kì và không theo chu kì. \n- Cơ chế điều chỉnh số lượng cá thể: Thông qua các mối quan hệ hỗ trợ và cạnh tranh.",
    keyPoints: [
      "Mật độ là đặc trưng quan trọng nhất của quần thể.",
      "Phân bố theo nhóm giúp các cá thể hỗ trợ nhau chống lại điều kiện bất lợi.",
      "Kích thước quần thể phụ thuộc vào mức sinh sản, mức tử vong, mức nhập cư và xuất cư."
    ],
    mindMap: {
      id: "root-12-23",
      label: "Quần thể sinh vật",
      children: [
        { id: "qt1", label: "Khái niệm & Quan hệ", children: [
          { id: "qt1-1", label: "Cùng loài, cùng nơi, cùng thời điểm" },
          { id: "qt1-2", label: "Hỗ trợ & Cạnh tranh" }
        ]},
        { id: "qt2", label: "Các đặc trưng", children: [
          { id: "qt2-1", label: "Tỉ lệ giới tính & Nhóm tuổi" },
          { id: "qt2-2", label: "Phân bố (Nhóm, Đồng đều, Ngẫu nhiên)" },
          { id: "qt2-3", label: "Mật độ & Kích thước" }
        ]},
        { id: "qt3", label: "Biến động số lượng", children: [
          { id: "qt3-1", label: "Theo chu kì" },
          { id: "qt3-2", label: "Không theo chu kì" }
        ]}
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Quần thể sinh vật là tập hợp các cá thể?", options: ["Cùng loài, cùng sống trong một không gian và thời gian xác định", "Khác loài, sống chung một nơi", "Cùng loài, sống ở các nơi khác nhau", "Khác loài, có quan hệ hỗ trợ"], correctAnswer: 0 },
        { question: "[Nhận biết] Mối quan hệ nào giúp quần thể duy trì mật độ ở mức phù hợp với sức chứa của môi trường?", options: ["Quan hệ hỗ trợ", "Quan hệ cạnh tranh", "Quan hệ ký sinh", "Quan hệ hội sinh"], correctAnswer: 1 },
        { question: "[Nhận biết] Kiểu phân bố cá thể phổ biến nhất trong tự nhiên là?", options: ["Phân bố đồng đều", "Phân bố ngẫu nhiên", "Phân bố theo nhóm", "Phân bố theo tầng"], correctAnswer: 2 },
        { question: "[Nhận biết] Đặc trưng nào được coi là quan trọng nhất của quần thể?", options: ["Tỉ lệ giới tính", "Thành phần nhóm tuổi", "Mật độ cá thể", "Sự phân bố cá thể"], correctAnswer: 2 },
        { question: "[Nhận biết] Kích thước tối thiểu của quần thể là?", options: ["Số lượng cá thể ít nhất mà quần thể cần có để duy trì và phát triển", "Số lượng cá thể nhiều nhất môi trường có thể chứa", "Số lượng cá thể trung bình", "Số lượng cá thể khi có dịch bệnh"], correctAnswer: 0 },
        { question: "[Nhận biết] Tỉ lệ giới tính của quần thể thường xấp xỉ?", options: ["1:1", "2:1", "1:2", "3:1"], correctAnswer: 0 },
        { question: "[Nhận biết] Hiện tượng các cá thể tách ra khỏi quần thể khi mật độ quá cao gọi là?", options: ["Sự nhập cư", "Sự xuất cư", "Sự tử vong", "Sự sinh sản"], correctAnswer: 1 },
        { question: "[Nhận biết] Biến động số lượng cá thể của mèo rừng và thỏ ở Bắc Mỹ theo chu kì bao nhiêu năm?", options: ["1-2 năm", "3-4 năm", "9-10 năm", "20 năm"], correctAnswer: 2 },
        { question: "[Nhận biết] Nhóm tuổi nào có vai trò quyết định đến sự phát triển của quần thể trong tương lai?", options: ["Nhóm tuổi trước sinh sản", "Nhóm tuổi đang sinh sản", "Nhóm tuổi sau sinh sản", "Cả 3 nhóm như nhau"], correctAnswer: 0 },
        { question: "[Nhận biết] Đồ thị tăng trưởng của quần thể trong điều kiện môi trường bị giới hạn có hình?", options: ["Hình chữ J", "Hình chữ S", "Hình parabol", "Đường thẳng"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao quan hệ hỗ trợ giữa các cá thể trong quần thể lại quan trọng?", options: ["Giúp khai thác tốt nguồn sống và tăng khả năng chống chọi với kẻ thù", "Làm tăng sự cạnh tranh", "Làm giảm mật độ", "Làm tăng mức tử vong"], correctAnswer: 0 },
        { question: "[Thông hiểu] Kiểu phân bố đồng đều thường xuất hiện khi nào?", options: ["Khi điều kiện sống phân bố đồng đều và có sự cạnh tranh gay gắt giữa các cá thể", "Khi điều kiện sống tập trung ở một vài nơi", "Khi các cá thể không có mối liên hệ gì", "Khi nguồn sống dồi dào"], correctAnswer: 0 },
        { question: "[Thông hiểu] Nếu kích thước quần thể giảm xuống dưới mức tối thiểu, điều gì sẽ xảy ra?", options: ["Quần thể dễ bị diệt vong do suy giảm khả năng sinh sản và tác động của môi trường", "Quần thể sẽ phát triển mạnh hơn", "Quần thể sẽ không thay đổi", "Quần thể sẽ tự nhân đôi"], correctAnswer: 0 },
        { question: "[Thông hiểu] Mật độ cá thể của quần thể không cố định mà thay đổi theo?", options: ["Mùa, năm hoặc điều kiện sống của môi trường", "Chỉ thay đổi theo năm", "Chỉ thay đổi theo loài", "Không bao giờ thay đổi"], correctAnswer: 0 },
        { question: "[Thông hiểu] Sự biến động số lượng cá thể của quần thể cá cơm ở vùng biển Peru liên quan đến hiện tượng?", options: ["Dòng nước nóng El-Nino", "Núi lửa phun trào", "Thủy triều đỏ", "Sự đánh bắt của con người"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao tỉ lệ giới tính lại có ý nghĩa quan trọng đối với quần thể?", options: ["Đảm bảo hiệu quả sinh sản của quần thể", "Làm cho quần thể đẹp hơn", "Giúp phân biệt các loài", "Làm giảm cạnh tranh"], correctAnswer: 0 },
        { question: "[Thông hiểu] Phân bố theo nhóm có ý nghĩa sinh thái gì?", options: ["Các cá thể hỗ trợ nhau chống lại điều kiện bất lợi của môi trường", "Làm giảm sự cạnh tranh", "Làm tăng diện tích cư trú", "Giúp các cá thể dễ tìm bạn tình hơn"], correctAnswer: 0 },
        { question: "[Thông hiểu] Khi mật độ cá thể tăng quá cao, cạnh tranh cùng loài sẽ dẫn đến?", options: ["Tăng mức tử vong, giảm mức sinh sản và tăng sự xuất cư", "Tăng mức sinh sản", "Giảm mức tử vong", "Quần thể ổn định hơn"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tăng trưởng theo hình chữ J xảy ra trong điều kiện nào?", options: ["Môi trường không bị giới hạn (nguồn sống dồi dào, không có kẻ thù)", "Môi trường bị giới hạn", "Môi trường khắc nghiệt", "Môi trường có nhiều loài cạnh tranh"], correctAnswer: 0 },
        { question: "[Thông hiểu] Nhân tố nào sau đây là nhân tố điều chỉnh số lượng cá thể của quần thể một cách trực tiếp?", options: ["Mối quan hệ hỗ trợ và cạnh tranh cùng loài", "Nhiệt độ", "Ánh sáng", "Độ ẩm"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Một quần thể có 1000 cá thể, trong một năm có 200 cá thể sinh ra và 100 cá thể chết đi. Tỉ lệ tăng trưởng của quần thể là?", options: ["10%", "20%", "30%", "15%"], correctAnswer: 0 },
        { question: "[Vận dụng] Hiện tượng 'tự tỉa thưa' ở thực vật là kết quả của mối quan hệ nào?", options: ["Cạnh tranh cùng loài", "Hỗ trợ cùng loài", "Cạnh tranh khác loài", "Ký sinh"], correctAnswer: 0 },
        { question: "[Vận dụng] Trong chăn nuôi, người ta thường điều chỉnh tỉ lệ đực/cái ở gà là 1 trống/10 mái. Việc này dựa trên đặc trưng nào?", options: ["Tỉ lệ giới tính", "Mật độ", "Nhóm tuổi", "Kích thước quần thể"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu một quần thể chim có tỉ lệ cá thể trước sinh sản rất lớn, đang sinh sản vừa phải và sau sinh sản ít, đây là quần thể?", options: ["Đang phát triển (trẻ)", "Ổn định", "Đang suy thoái (già)", "Không xác định"], correctAnswer: 0 },
        { question: "[Vận dụng] Các loài sâu ăn lá thường có sự biến động số lượng cá thể theo?", options: ["Chu kì mùa", "Chu kì nhiều năm", "Không theo chu kì", "Chu kì ngày đêm"], correctAnswer: 0 },
        { question: "[Vận dụng] Khi đánh bắt cá, nếu ta bắt được nhiều cá con và ít cá lớn, điều đó chứng tỏ?", options: ["Quần thể đang bị khai thác quá mức", "Quần thể đang phát triển tốt", "Nguồn thức ăn dồi dào", "Nên tiếp tục đánh bắt mạnh hơn"], correctAnswer: 0 },
        { question: "[Vận dụng] Hiện tượng chim đại bàng có tập tính bảo vệ lãnh thổ dẫn đến kiểu phân bố nào?", options: ["Phân bố đồng đều", "Phân bố theo nhóm", "Phân bố ngẫu nhiên", "Phân bố theo tầng"], correctAnswer: 0 },
        { question: "[Vận dụng] Một quần thể vi khuẩn nuôi cấy trong phòng thí nghiệm với nguồn dinh dưỡng liên tục sẽ tăng trưởng theo hình?", options: ["Hình chữ J", "Hình chữ S", "Hình tròn", "Đường gấp khúc"], correctAnswer: 0 },
        { question: "[Vận dụng] Tại sao các loài cây gỗ trong rừng thường phân bố theo nhóm?", options: ["Do hạt rơi xuống quanh cây mẹ hoặc điều kiện đất đai không đồng đều", "Do chúng thích sống gần nhau", "Do gió thổi", "Do con người trồng"], correctAnswer: 0 },
        { question: "[Vận dụng] Khi nói về kích thước quần thể, phát biểu nào sau đây SAI?", options: ["Kích thước tối đa là số lượng cá thể lớn nhất mà quần thể có thể đạt được", "Kích thước tối thiểu luôn giống nhau ở mọi loài", "Kích thước quần thể thay đổi theo thời gian", "Kích thước quần thể ảnh hưởng đến khả năng sống sót"], correctAnswer: 1 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Quần thể là tập hợp các cá thể khác loài sống chung một nơi.", correctAnswer: false },
        { question: "[Nhận biết] Quan hệ hỗ trợ giúp quần thể tồn tại ổn định hơn.", correctAnswer: true },
        { question: "[Nhận biết] Phân bố theo nhóm là kiểu phân bố phổ biến nhất.", correctAnswer: true },
        { question: "[Nhận biết] Mật độ cá thể là số lượng cá thể trên một đơn vị diện tích.", correctAnswer: true },
        { question: "[Nhận biết] Tỉ lệ giới tính luôn luôn là 1:1 ở mọi giai đoạn.", correctAnswer: false },
        { question: "[Nhận biết] Kích thước tối đa là giới hạn lớn nhất về số lượng cá thể của quần thể.", correctAnswer: true },
        { question: "[Nhận biết] Biến động số lượng cá thể có thể theo chu kì hoặc không theo chu kì.", correctAnswer: true },
        { question: "[Nhận biết] Nhóm tuổi sau sinh sản không còn khả năng sinh sản.", correctAnswer: true },
        { question: "[Nhận biết] Tăng trưởng theo hình chữ S là tăng trưởng thực tế trong tự nhiên.", correctAnswer: true },
        { question: "[Nhận biết] Cạnh tranh cùng loài làm cho quần thể bị tiêu diệt hoàn toàn.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Quan hệ cạnh tranh chỉ xảy ra khi nguồn sống của môi trường dồi dào.", correctAnswer: false },
        { question: "[Thông hiểu] Phân bố ngẫu nhiên giúp sinh vật tận dụng được nguồn sống tiềm tàng trong môi trường.", correctAnswer: true },
        { question: "[Thông hiểu] Kích thước quần thể càng lớn thì khả năng xảy ra giao phối cận huyết càng cao.", correctAnswer: false },
        { question: "[Thông hiểu] Mật độ cá thể ảnh hưởng đến mức sinh sản và tử vong của quần thể.", correctAnswer: true },
        { question: "[Thông hiểu] Biến động không theo chu kì thường do các nhân tố ngẫu nhiên như thiên tai.", correctAnswer: true },
        { question: "[Thông hiểu] Tháp tuổi có đáy rộng thể hiện quần thể đang suy thoái.", correctAnswer: false },
        { question: "[Thông hiểu] Sự xuất cư làm giảm kích thước quần thể.", correctAnswer: true },
        { question: "[Thông hiểu] Tăng trưởng theo hình chữ J chỉ xảy ra khi nguồn sống không bị giới hạn.", correctAnswer: true },
        { question: "[Thông hiểu] Cạnh tranh cùng loài là nhân tố quan trọng để duy trì số lượng cá thể ở mức cân bằng.", correctAnswer: true },
        { question: "[Thông hiểu] Tỉ lệ giới tính có thể thay đổi tùy thuộc vào điều kiện môi trường.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Việc trồng rừng quá dày sẽ làm tăng năng suất gỗ do các cây hỗ trợ nhau.", correctAnswer: false },
        { question: "[Vận dụng] Khi đánh bắt cá, nếu tỉ lệ cá lớn chiếm đa số thì quần thể đang ở trạng thái ổn định.", correctAnswer: true },
        { question: "[Vận dụng] Các loài chim di cư vào mùa đông là một ví dụ về sự biến động số lượng theo chu kì.", correctAnswer: true },
        { question: "[Vận dụng] Quần thể có kích thước quá nhỏ sẽ dễ bị mất các allele quý do yếu tố ngẫu nhiên.", correctAnswer: true },
        { question: "[Vận dụng] Phân bố đồng đều giúp giảm bớt sự cạnh tranh gay gắt giữa các cá thể.", correctAnswer: true },
        { question: "[Vận dụng] Một quần thể có mức sinh sản bằng mức tử vong thì kích thước quần thể sẽ không đổi.", correctAnswer: true },
        { question: "[Vận dụng] Hiện tượng cá mập con ăn thịt lẫn nhau trong bụng mẹ là quan hệ cạnh tranh cùng loài.", correctAnswer: true },
        { question: "[Vận dụng] Trong tự nhiên, quần thể thường tăng trưởng theo hình chữ J mãi mãi.", correctAnswer: false },
        { question: "[Vận dụng] Việc tiêu diệt bớt cá thể đực trong đàn gia súc (như bò, gà) không làm ảnh hưởng đến khả năng tăng đàn.", correctAnswer: true },
        { question: "[Vận dụng] Mật độ cá thể quá cao sẽ làm tăng nguy cơ lây lan dịch bệnh.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tập hợp các cá thể cùng loài sống chung một nơi gọi là gì?", correctAnswer: "Quần thể" },
        { question: "[Nhận biết] Mối quan hệ giúp các cá thể bảo vệ nhau tốt hơn là gì?", correctAnswer: "Hỗ trợ" },
        { question: "[Nhận biết] Kiểu phân bố nào giúp sinh vật chống chọi tốt với môi trường?", correctAnswer: "Phân bố theo nhóm" },
        { question: "[Nhận biết] Số lượng cá thể trên một đơn vị diện tích gọi là gì?", correctAnswer: "Mật độ" },
        { question: "[Nhận biết] Tỉ lệ giữa số lượng đực và cái gọi là gì?", correctAnswer: "Tỉ lệ giới tính" },
        { question: "[Nhận biết] Số lượng cá thể ít nhất để quần thể tồn tại gọi là gì?", correctAnswer: "Kích thước tối thiểu" },
        { question: "[Nhận biết] Biến động số lượng cá thể do thiên tai gọi là biến động gì?", correctAnswer: "Không theo chu kì" },
        { question: "[Nhận biết] Đồ thị tăng trưởng thực tế của quần thể có hình gì?", correctAnswer: "Hình chữ S" },
        { question: "[Nhận biết] Hiện tượng cá thể rời bỏ quần thể gọi là gì?", correctAnswer: "Xuất cư" },
        { question: "[Nhận biết] Nhóm tuổi nào bao gồm các cá thể chưa có khả năng sinh sản?", correctAnswer: "Nhóm tuổi trước sinh sản" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao mật độ là đặc trưng quan trọng nhất?", correctAnswer: "Ảnh hưởng đến mức sinh sản, tử vong và nguồn sống" },
        { question: "[Thông hiểu] Ý nghĩa của phân bố đồng đều là gì?", correctAnswer: "Giảm cạnh tranh gay gắt" },
        { question: "[Thông hiểu] Tại sao kích thước quần thể không thể tăng mãi mãi?", correctAnswer: "Do giới hạn về nguồn sống và kẻ thù" },
        { question: "[Thông hiểu] Kết quả của cạnh tranh cùng loài là gì?", correctAnswer: "Duy trì mật độ phù hợp, thúc đẩy tiến hóa" },
        { question: "[Thông hiểu] Tại sao quần thể nhỏ dễ bị diệt vong?", correctAnswer: "Dễ mất allele, khó gặp gỡ bạn tình, giao phối gần" },
        { question: "[Thông hiểu] Nhân tố nào làm tăng kích thước quần thể?", correctAnswer: "Sinh sản và nhập cư" },
        { question: "[Thông hiểu] Nhân tố nào làm giảm kích thước quần thể?", correctAnswer: "Tử vong và xuất cư" },
        { question: "[Thông hiểu] Tại sao tháp tuổi đáy rộng là quần thể trẻ?", correctAnswer: "Tỉ lệ cá thể con nhiều, hứa hẹn tăng trưởng nhanh" },
        { question: "[Thông hiểu] Biến động theo chu kì 10 năm ở thỏ liên quan đến loài nào?", correctAnswer: "Mèo rừng (Linh miêu)" },
        { question: "[Thông hiểu] Trạng thái cân bằng của quần thể đạt được khi nào?", correctAnswer: "Số lượng cá thể ổn định quanh sức chứa môi trường" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Tại sao khi đánh bắt cá không nên bắt hết cá lớn?", correctAnswer: "Để duy trì khả năng sinh sản của quần thể" },
        { question: "[Vận dụng] Tại sao trồng cây quá dày lại làm giảm năng suất?", correctAnswer: "Cạnh tranh ánh sáng và dinh dưỡng gay gắt" },
        { question: "[Vận dụng] Hiện tượng 'hiệu ứng nhóm' ở chim cánh cụt giúp ích gì?", correctAnswer: "Giữ ấm và chống kẻ thù" },
        { question: "[Vận dụng] Tại sao trong chăn nuôi cần chú ý đến mật độ?", correctAnswer: "Để tránh dịch bệnh và cạnh tranh thức ăn" },
        { question: "[Vận dụng] Một quần thể có 500 cá thể, sau 1 năm tăng lên 600. Tỉ lệ tăng trưởng là?", correctAnswer: "20%" },
        { question: "[Vận dụng] Tại sao sâu hại thường bùng phát số lượng vào mùa xuân?", correctAnswer: "Nguồn thức ăn dồi dào, khí hậu ấm áp" },
        { question: "[Vận dụng] Tại sao các loài thú lớn thường có kích thước quần thể nhỏ?", correctAnswer: "Cần không gian sống lớn và nguồn thức ăn nhiều" },
        { question: "[Vận dụng] Việc thả thêm cá giống vào ao là tác động vào nhân tố nào?", correctAnswer: "Nhập cư" },
        { question: "[Vận dụng] Tại sao quần thể suy thoái lại có tháp tuổi đáy hẹp?", correctAnswer: "Tỉ lệ sinh thấp, số lượng cá thể con ít" },
        { question: "[Vận dụng] Tại sao cạnh tranh cùng loài lại có lợi cho sự tiến hóa?", correctAnswer: "Loại bỏ cá thể yếu, giữ lại cá thể thích nghi" }
      ],
      essay: [
        { question: "Phân tích các đặc trưng cơ bản của quần thể sinh vật. Tại sao mật độ cá thể lại được coi là đặc trưng quan trọng nhất?", suggestedAnswer: "Các đặc trưng cơ bản bao gồm: Tỉ lệ giới tính, thành phần nhóm tuổi, sự phân bố cá thể, mật độ cá thể và kích thước quần thể. Mật độ cá thể là quan trọng nhất vì nó ảnh hưởng trực tiếp đến mức độ sử dụng nguồn sống, tần số gặp gỡ giữa các cá thể, mức sinh sản, mức tử vong và sự biến động số lượng cá thể. Khi mật độ thay đổi, các đặc trưng khác cũng sẽ biến đổi theo để điều chỉnh quần thể về trạng thái cân bằng." }
      ]
    }
  },
  {
    id: "12-24",
    title: "Bài 24: Quần xã sinh vật",
    description: "Cấu trúc, mối quan hệ giữa các loài và sự biến đổi của quần xã.",
    content: "Nghiên cứu về các đặc trưng cơ bản của quần xã, các mối quan hệ sinh thái và quá trình diễn thế sinh thái. \n\n1. Khái niệm quần xã: \n- Là tập hợp các quần thể sinh vật thuộc nhiều loài khác nhau, cùng sống trong một không gian và thời gian xác định. Các sinh vật trong quần xã có mối quan hệ gắn bó với nhau như một thể thống nhất. \n\n2. Các đặc trưng cơ bản của quần xã: \n- Đặc trưng về thành phần loài: Độ đa dạng (số lượng loài và số lượng cá thể của mỗi loài), loài ưu thế (đóng vai trò quan trọng), loài đặc trưng (chỉ có ở một quần xã hoặc có số lượng vượt trội). \n- Đặc trưng về cấu trúc không gian: Phân tầng thẳng đứng (như trong rừng mưa) và phân bố theo chiều ngang (như từ bờ biển vào đất liền). \n\n3. Các mối quan hệ giữa các loài: \n- Quan hệ hỗ trợ: Cộng sinh (nhất thiết phải có nhau), Hợp tác (không nhất thiết), Hội sinh (một bên có lợi, bên kia không hại). \n- Quan hệ đối kháng: Cạnh tranh (tranh giành nguồn sống), Ký sinh (một bên có lợi, bên kia bị hại), Ức chế - cảm nhiễm (một bên vô tình gây hại cho bên kia), Sinh vật này ăn sinh vật khác. \n\n4. Diễn thế sinh thái: \n- Là quá trình biến đổi tuần tự của quần xã qua các giai đoạn tương ứng với sự thay đổi của môi trường. \n- Diễn thế nguyên sinh: Bắt đầu từ môi trường trống trơn (đảo mới, núi lửa...). \n- Diễn thế thứ sinh: Bắt đầu từ môi trường đã có quần xã nhưng bị hủy diệt (cháy rừng, chặt phá...).",
    keyPoints: [
      "Độ đa dạng càng cao, quần xã càng ổn định.",
      "Khống chế sinh học giúp duy trì sự cân bằng sinh thái.",
      "Diễn thế sinh thái có thể dẫn đến quần xã ổn định (đỉnh cực) hoặc quần xã suy thoái."
    ],
    mindMap: {
      id: "root-12-24",
      label: "Quần xã sinh vật",
      children: [
        { id: "qx1", label: "Đặc trưng", children: [
          { id: "qx1-1", label: "Thành phần loài (Đa dạng, Ưu thế, Đặc trưng)" },
          { id: "qx1-2", label: "Cấu trúc không gian (Phân tầng)" }
        ]},
        { id: "qx2", label: "Quan hệ giữa các loài", children: [
          { id: "qx2-1", label: "Hỗ trợ (Cộng sinh, Hợp tác, Hội sinh)" },
          { id: "qx2-2", label: "Đối kháng (Cạnh tranh, Ký sinh, Ăn thịt, Ức chế)" }
        ]},
        { id: "qx3", label: "Diễn thế sinh thái", children: [
          { id: "qx3-1", label: "Nguyên sinh (Từ số 0)" },
          { id: "qx3-2", label: "Thứ sinh (Phục hồi/Suy thoái)" }
        ]}
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Quần xã sinh vật là tập hợp các?", options: ["Quần thể cùng loài", "Quần thể khác loài sống chung một nơi", "Cá thể cùng loài sống ở các nơi khác nhau", "Hệ sinh thái"], correctAnswer: 1 },
        { question: "[Nhận biết] Đặc trưng nào thể hiện mức độ đa dạng của quần xã?", options: ["Số lượng loài và số lượng cá thể mỗi loài", "Tỉ lệ giới tính", "Mật độ cá thể", "Kiểu phân bố"], correctAnswer: 0 },
        { question: "[Nhận biết] Loài đóng vai trò quan trọng trong quần xã do có số lượng nhiều hoặc hoạt động mạnh gọi là?", options: ["Loài đặc trưng", "Loài ưu thế", "Loài ngẫu nhiên", "Loài chủ chốt"], correctAnswer: 1 },
        { question: "[Nhận biết] Loài chỉ có ở một quần xã nhất định gọi là?", options: ["Loài ưu thế", "Loài đặc trưng", "Loài phổ biến", "Loài ngẫu nhiên"], correctAnswer: 1 },
        { question: "[Nhận biết] Mối quan hệ giữa nấm và tảo trong địa y là?", options: ["Cộng sinh", "Hợp tác", "Hội sinh", "Ký sinh"], correctAnswer: 0 },
        { question: "[Nhận biết] Mối quan hệ giữa cá ép và cá mập là?", options: ["Cộng sinh", "Hội sinh", "Hợp tác", "Cạnh tranh"], correctAnswer: 1 },
        { question: "[Nhận biết] Sự phân tầng trong quần xã giúp sinh vật?", options: ["Tăng sự cạnh tranh", "Giảm sự cạnh tranh và tận dụng tối đa nguồn sống", "Dễ bị kẻ thù phát hiện", "Giảm độ đa dạng"], correctAnswer: 1 },
        { question: "[Nhận biết] Diễn thế bắt đầu từ môi trường chưa có sinh vật gọi là?", options: ["Diễn thế nguyên sinh", "Diễn thế thứ sinh", "Diễn thế liên tục", "Diễn thế suy thoái"], correctAnswer: 0 },
        { question: "[Nhận biết] Hiện tượng số lượng cá thể của loài này bị kìm hãm bởi loài khác gọi là?", options: ["Cạnh tranh", "Khống chế sinh học", "Hội sinh", "Cộng sinh"], correctAnswer: 1 },
        { question: "[Nhận biết] Kết quả cuối cùng của diễn thế nguyên sinh thường là hình thành?", options: ["Quần xã đỉnh cực (ổn định)", "Quần xã suy thoái", "Sa mạc", "Vùng đất trống"], correctAnswer: 0 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao quần xã ở vùng nhiệt đới thường có độ đa dạng cao hơn vùng ôn đới?", options: ["Do điều kiện khí hậu thuận lợi và ổn định", "Do diện tích rộng hơn", "Do không có con người", "Do sinh vật ở đó thông minh hơn"], correctAnswer: 0 },
        { question: "[Thông hiểu] Phân biệt loài ưu thế và loài đặc trưng?", options: ["Loài ưu thế có số lượng nhiều, loài đặc trưng chỉ có ở một nơi", "Loài đặc trưng có số lượng nhiều hơn loài ưu thế", "Chúng là một", "Loài ưu thế chỉ có ở một nơi"], correctAnswer: 0 },
        { question: "[Thông hiểu] Mối quan hệ cộng sinh khác hợp tác ở điểm nào?", options: ["Cộng sinh là bắt buộc, hợp tác không bắt buộc", "Hợp tác là bắt buộc", "Cộng sinh một bên có lợi", "Hợp tác cả hai cùng hại"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao cạnh tranh khác loài lại dẫn đến sự phân hóa ổ sinh thái?", options: ["Để giảm bớt sự tranh giành nguồn sống, giúp các loài cùng tồn tại", "Để tiêu diệt loài kia", "Để tăng mật độ", "Để thay đổi môi trường"], correctAnswer: 0 },
        { question: "[Thông hiểu] Diễn thế thứ sinh có thể dẫn đến kết quả nào?", options: ["Hình thành quần xã ổn định hoặc quần xã suy thoái", "Luôn hình thành quần xã ổn định", "Luôn làm quần xã biến mất", "Chỉ xảy ra ở đảo mới"], correctAnswer: 0 },
        { question: "[Thông hiểu] Mối quan hệ ký sinh khác với quan hệ vật ăn thịt - con mồi ở chỗ?", options: ["Vật ký sinh thường không giết chết vật chủ ngay lập tức", "Vật ký sinh lớn hơn vật chủ", "Vật ăn thịt sống nhờ vật chủ", "Vật ký sinh có lợi, vật chủ cũng có lợi"], correctAnswer: 0 },
        { question: "[Thông hiểu] Hiện tượng 'khống chế sinh học' có ý nghĩa gì trong nông nghiệp?", options: ["Dùng thiên địch để tiêu diệt sâu hại thay cho hóa chất", "Làm tăng số lượng sâu hại", "Làm giảm độ đa dạng", "Làm đất bạc màu"], correctAnswer: 0 },
        { question: "[Thông hiểu] Nguyên nhân bên ngoài dẫn đến diễn thế sinh thái là?", options: ["Sự thay đổi của điều kiện tự nhiên, khí hậu", "Sự cạnh tranh giữa các loài", "Sự thay đổi của chính quần xã", "Do đột biến gen"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao sự phân tầng lại rõ rệt nhất ở rừng mưa nhiệt đới?", options: ["Do sự cạnh tranh gay gắt về ánh sáng giữa các loài thực vật", "Do có nhiều loài động vật", "Do mưa nhiều", "Do đất tốt"], correctAnswer: 0 },
        { question: "[Thông hiểu] Quần xã càng đa dạng thì?", options: ["Lưới thức ăn càng phức tạp và quần xã càng ổn định", "Càng dễ bị suy thoái", "Càng ít mối quan hệ", "Càng ít loài ưu thế"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Mối quan hệ giữa chim sáo và trâu rừng là?", options: ["Hợp tác", "Cộng sinh", "Hội sinh", "Ký sinh"], correctAnswer: 0 },
        { question: "[Vận dụng] Một khu rừng bị chặt phá hoàn toàn, sau một thời gian cỏ dại mọc lên, rồi đến cây bụi. Đây là?", options: ["Diễn thế thứ sinh", "Diễn thế nguyên sinh", "Sự tiến hóa", "Sự phân hóa"], correctAnswer: 0 },
        { question: "[Vận dụng] Mối quan hệ giữa cây tầm gửi và cây gỗ là?", options: ["Ký sinh", "Cộng sinh", "Hội sinh", "Cạnh tranh"], correctAnswer: 0 },
        { question: "[Vận dụng] Tảo giáp nở hoa gây độc cho cá là ví dụ về mối quan hệ?", options: ["Ức chế - cảm nhiễm", "Cạnh tranh", "Ký sinh", "Ăn thịt"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu loài ưu thế trong quần xã bị biến mất đột ngột, điều gì dễ xảy ra nhất?", options: ["Cấu trúc quần xã bị thay đổi mạnh mẽ", "Quần xã sẽ ổn định hơn", "Không có thay đổi gì", "Các loài khác sẽ chết hết"], correctAnswer: 0 },
        { question: "[Vận dụng] Mối quan hệ giữa vi khuẩn lam và nấm tạo thành địa y là?", options: ["Cộng sinh", "Hợp tác", "Hội sinh", "Ký sinh"], correctAnswer: 0 },
        { question: "[Vận dụng] Hiện tượng các loài chim cùng ăn sâu trên một cây nhưng ở các vị trí khác nhau là kết quả của?", options: ["Sự phân hóa ổ sinh thái để giảm cạnh tranh", "Sự hỗ trợ", "Sự ký sinh", "Sự ngẫu nhiên"], correctAnswer: 0 },
        { question: "[Vận dụng] Việc thả cá cỏ vào ao để diệt cỏ dại là ứng dụng của?", options: ["Mối quan hệ sinh vật ăn sinh vật khác", "Cộng sinh", "Hội sinh", "Cạnh tranh"], correctAnswer: 0 },
        { question: "[Vận dụng] Một đầm nước nông dần bị lấp đầy bởi mùn bã hữu cơ, sau đó cây cỏ mọc lên thành bãi lầy. Đây là?", options: ["Diễn thế sinh thái", "Sự ô nhiễm", "Sự tiến hóa", "Sự phân tầng"], correctAnswer: 0 },
        { question: "[Vận dụng] Mối quan hệ giữa hải quỳ và cua ẩn sĩ là?", options: ["Hợp tác", "Cộng sinh", "Hội sinh", "Ký sinh"], correctAnswer: 0 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Quần xã là tập hợp các cá thể cùng loài sống chung một nơi.", correctAnswer: false },
        { question: "[Nhận biết] Độ đa dạng của quần xã phụ thuộc vào số lượng loài.", correctAnswer: true },
        { question: "[Nhận biết] Loài ưu thế là loài chỉ có ở một quần xã nhất định.", correctAnswer: false },
        { question: "[Nhận biết] Cộng sinh là mối quan hệ cả hai bên cùng có lợi và bắt buộc.", correctAnswer: true },
        { question: "[Nhận biết] Hội sinh là mối quan hệ một bên có lợi, bên kia bị hại.", correctAnswer: false },
        { question: "[Nhận biết] Phân tầng giúp sinh vật tận dụng tốt nguồn sống ánh sáng.", correctAnswer: true },
        { question: "[Nhận biết] Diễn thế nguyên sinh bắt đầu từ môi trường đã có quần xã sinh vật.", correctAnswer: false },
        { question: "[Nhận biết] Khống chế sinh học giúp duy trì sự cân bằng của quần xã.", correctAnswer: true },
        { question: "[Nhận biết] Cạnh tranh khác loài xảy ra khi các loài có ổ sinh thái trùng nhau.", correctAnswer: true },
        { question: "[Nhận biết] Diễn thế sinh thái là quá trình biến đổi không có quy luật.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Quần xã sinh vật ở vùng cực có độ đa dạng cao hơn vùng nhiệt đới.", correctAnswer: false },
        { question: "[Thông hiểu] Loài đặc trưng có thể là loài ưu thế nếu nó có số lượng rất nhiều.", correctAnswer: true },
        { question: "[Thông hiểu] Mối quan hệ hợp tác không mang tính bắt buộc như cộng sinh.", correctAnswer: true },
        { question: "[Thông hiểu] Cạnh tranh là động lực thúc đẩy sự tiến hóa của các loài trong quần xã.", correctAnswer: true },
        { question: "[Thông hiểu] Diễn thế thứ sinh luôn dẫn đến quần xã đỉnh cực.", correctAnswer: false },
        { question: "[Thông hiểu] Vật ký sinh thường có kích thước nhỏ hơn vật chủ.", correctAnswer: true },
        { question: "[Thông hiểu] Sự phân tầng ở động vật phụ thuộc vào sự phân tầng của thực vật.", correctAnswer: true },
        { question: "[Thông hiểu] Nguyên nhân chính của diễn thế sinh thái là do sự thay đổi của môi trường.", correctAnswer: true },
        { question: "[Thông hiểu] Khống chế sinh học là dùng hóa chất để diệt sâu hại.", correctAnswer: false },
        { question: "[Thông hiểu] Quan hệ ức chế - cảm nhiễm là một bên vô tình gây hại cho bên kia.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Mối quan hệ giữa cây nắp ấm và côn trùng là quan hệ ký sinh.", correctAnswer: false },
        { question: "[Vận dụng] Diễn thế xảy ra trên một hòn đảo mới hình thành từ núi lửa là diễn thế nguyên sinh.", correctAnswer: true },
        { question: "[Vận dụng] Chim sáo đậu trên lưng trâu bắt chấy rận là quan hệ hội sinh.", correctAnswer: false },
        { question: "[Vận dụng] Vi khuẩn Rhizobium trong nốt sần cây họ Đậu là cộng sinh.", correctAnswer: true },
        { question: "[Vận dụng] Việc con người khai thác rừng quá mức sẽ gây ra diễn thế thứ sinh suy thoái.", correctAnswer: true },
        { question: "[Vận dụng] Tầm gửi là thực vật nửa ký sinh.", correctAnswer: true },
        { question: "[Vận dụng] Các loài cá sống ở các tầng nước khác nhau trong ao là để giảm cạnh tranh.", correctAnswer: true },
        { question: "[Vận dụng] Diễn thế sinh thái không bao giờ xảy ra ở các vực nước.", correctAnswer: false },
        { question: "[Vận dụng] Mối quan hệ giữa mèo và chuột là cạnh tranh khác loài.", correctAnswer: false },
        { question: "[Vận dụng] Sự xuất hiện của loài người đã làm thay đổi tốc độ diễn thế sinh thái.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Tập hợp các quần thể khác loài sống chung gọi là gì?", correctAnswer: "Quần xã" },
        { question: "[Nhận biết] Đặc trưng nào thể hiện số lượng loài trong quần xã?", correctAnswer: "Độ đa dạng" },
        { question: "[Nhận biết] Loài có vai trò quan trọng nhất trong quần xã gọi là gì?", correctAnswer: "Loài ưu thế" },
        { question: "[Nhận biết] Loài chỉ có ở một quần xã gọi là gì?", correctAnswer: "Loài đặc trưng" },
        { question: "[Nhận biết] Mối quan hệ nấm và tảo trong địa y gọi là gì?", correctAnswer: "Cộng sinh" },
        { question: "[Nhận biết] Mối quan hệ cá ép và cá mập gọi là gì?", correctAnswer: "Hội sinh" },
        { question: "[Nhận biết] Quá trình biến đổi tuần tự của quần xã gọi là gì?", correctAnswer: "Diễn thế sinh thái" },
        { question: "[Nhận biết] Diễn thế bắt đầu từ đảo mới gọi là diễn thế gì?", correctAnswer: "Diễn thế nguyên sinh" },
        { question: "[Nhận biết] Hiện tượng loài này kìm hãm loài kia gọi là gì?", correctAnswer: "Khống chế sinh học" },
        { question: "[Nhận biết] Sự phân chia không gian theo chiều dọc gọi là gì?", correctAnswer: "Phân tầng" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao quần xã đa dạng lại ổn định?", correctAnswer: "Lưới thức ăn phức tạp, dễ tự điều chỉnh" },
        { question: "[Thông hiểu] Tại sao phân tầng giúp giảm cạnh tranh?", correctAnswer: "Tận dụng nguồn sống ở các mức độ khác nhau" },
        { question: "[Thông hiểu] Phân biệt cộng sinh và hợp tác?", correctAnswer: "Cộng sinh là bắt buộc, hợp tác thì không" },
        { question: "[Thông hiểu] Tại sao cạnh tranh dẫn đến phân hóa ổ sinh thái?", correctAnswer: "Để các loài có thể cùng tồn tại" },
        { question: "[Thông hiểu] Nguyên nhân của diễn thế thứ sinh là gì?", correctAnswer: "Do tác động mạnh của môi trường hoặc con người" },
        { question: "[Thông hiểu] Tại sao vật ký sinh không giết chết vật chủ ngay?", correctAnswer: "Để duy trì nguồn thức ăn lâu dài" },
        { question: "[Thông hiểu] Ý nghĩa của loài đặc trưng là gì?", correctAnswer: "Xác định bản sắc của quần xã" },
        { question: "[Thông hiểu] Diễn thế nguyên sinh kết thúc ở đâu?", correctAnswer: "Quần xã đỉnh cực" },
        { question: "[Thông hiểu] Tại sao con người tác động mạnh đến diễn thế?", correctAnswer: "Khai thác quá mức hoặc cải tạo môi trường" },
        { question: "[Thông hiểu] Quan hệ ức chế - cảm nhiễm khác cạnh tranh như thế nào?", correctAnswer: "Một bên không có ý định tranh giành nhưng vẫn gây hại" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Mối quan hệ giữa kiến và cây kiến là gì?", correctAnswer: "Cộng sinh (hoặc hợp tác)" },
        { question: "[Vận dụng] Diễn thế sau khi cháy rừng gọi là gì?", correctAnswer: "Diễn thế thứ sinh" },
        { question: "[Vận dụng] Dùng ong mắt đỏ diệt sâu đục thân là ứng dụng gì?", correctAnswer: "Khống chế sinh học" },
        { question: "[Vận dụng] Mối quan hệ giữa dây tơ hồng và cây chủ là gì?", correctAnswer: "Ký sinh" },
        { question: "[Vận dụng] Tại sao không nên nuôi cá trắm cỏ và cá trắm đen cùng ổ sinh thái?", correctAnswer: "Tránh cạnh tranh thức ăn gay gắt" },
        { question: "[Vận dụng] Một bãi bồi ven sông dần thành rừng cây là diễn thế gì?", correctAnswer: "Diễn thế nguyên sinh" },
        { question: "[Vận dụng] Mối quan hệ giữa hổ và nai là gì?", correctAnswer: "Sinh vật này ăn sinh vật khác" },
        { question: "[Vận dụng] Tại sao phong lan sống trên cây gỗ không gây hại cho cây?", correctAnswer: "Vì nó chỉ bám nhờ (hội sinh)" },
        { question: "[Vận dụng] Diễn thế dẫn đến sa mạc hóa gọi là gì?", correctAnswer: "Diễn thế suy thoái" },
        { question: "[Vận dụng] Mối quan hệ giữa lúa và cỏ dại là gì?", correctAnswer: "Cạnh tranh khác loài" }
      ],
      essay: [
        { question: "Phân tích các mối quan hệ hỗ trợ và đối kháng giữa các loài trong quần xã. Tại sao hiện tượng khống chế sinh học lại có ý nghĩa quan trọng trong việc duy trì sự cân bằng của quần xã?", suggestedAnswer: "Các mối quan hệ hỗ trợ (cộng sinh, hợp tác, hội sinh) giúp các loài cùng tồn tại và phát triển. Các mối quan hệ đối kháng (cạnh tranh, ký sinh, ăn thịt, ức chế) kìm hãm sự phát triển của các loài. Khống chế sinh học là hiện tượng số lượng cá thể của một loài bị khống chế ở một mức độ nhất định bởi loài khác (thiên địch). Điều này giúp ngăn chặn sự bùng nổ của một loài nào đó, đảm bảo sự đa dạng và ổn định của quần xã, tránh làm mất cân bằng hệ sinh thái." }
      ]
    }
  },
  {
    id: "12-25",
    title: "Bài 25: Hệ sinh thái, chu trình sinh địa hóa và dòng năng lượng",
    description: "Cấu trúc hệ sinh thái, sự vận động của vật chất và dòng năng lượng.",
    content: "Nghiên cứu về cấu trúc của hệ sinh thái, các chu trình sinh địa hóa quan trọng và nguyên lý dòng năng lượng qua các bậc dinh dưỡng. \n\n1. Hệ sinh thái: \n- Bao gồm quần xã sinh vật và môi trường vô sinh (sinh cảnh). \n- Thành phần vô sinh: Ánh sáng, khí hậu, đất, nước, xác sinh vật... \n- Thành phần hữu sinh: Sinh vật sản xuất (thực vật, tảo), sinh vật tiêu thụ (động vật), sinh vật phân giải (vi khuẩn, nấm). \n\n2. Trao đổi vật chất trong quần xã: \n- Chuỗi thức ăn: Một dãy các loài sinh vật có quan hệ dinh dưỡng với nhau. \n- Lưới thức ăn: Tập hợp các chuỗi thức ăn có chung các mắt xích. \n- Bậc dinh dưỡng: Các loài trong lưới thức ăn có cùng mức dinh dưỡng. \n\n3. Tháp sinh thái: \n- Tháp số lượng, tháp sinh khối và tháp năng lượng (luôn có đáy rộng ở dưới). \n\n4. Chu trình sinh địa hóa: \n- Chu trình Carbon: Carbon đi từ môi trường vào sinh vật qua quang hợp và trở lại môi trường qua hô hấp, phân giải. \n- Chu trình Nitơ: Nitơ trong không khí được vi khuẩn cố định nitơ chuyển hóa thành dạng cây hấp thụ được. \n- Chu trình nước: Nước luân chuyển giữa đất, đại dương và khí quyển. \n\n5. Dòng năng lượng trong hệ sinh thái: \n- Năng lượng ánh sáng mặt trời là nguồn sơ cấp. \n- Năng lượng truyền qua các bậc dinh dưỡng và mất mát dần (khoảng 90%) qua hô hấp, chất thải.",
    keyPoints: [
      "Hệ sinh thái là một hệ thống mở và tự điều chỉnh.",
      "Vật chất được tuần hoàn, nhưng năng lượng thì truyền theo dòng một chiều.",
      "Hiệu suất sinh thái là tỉ lệ phần trăm chuyển hóa năng lượng giữa các bậc dinh dưỡng."
    ],
    mindMap: {
      id: "root-12-25",
      label: "Hệ sinh thái & Năng lượng",
      children: [
        { id: "hst1", label: "Cấu trúc HST", children: [
          { id: "hst1-1", label: "Vô sinh (Sinh cảnh)" },
          { id: "hst1-2", label: "Hữu sinh (Sản xuất, Tiêu thụ, Phân giải)" }
        ]},
        { id: "hst2", label: "Trao đổi vật chất", children: [
          { id: "hst2-1", label: "Chuỗi & Lưới thức ăn" },
          { id: "hst2-2", label: "Chu trình (C, N, H2O)" }
        ]},
        { id: "hst3", label: "Dòng năng lượng", children: [
          { id: "hst3-1", label: "Truyền một chiều" },
          { id: "hst3-2", label: "Tháp năng lượng" }
        ]}
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Hệ sinh thái bao gồm?", options: ["Quần thể và môi trường", "Quần xã và sinh cảnh", "Các loài động vật", "Thực vật và đất"], correctAnswer: 1 },
        { question: "[Nhận biết] Sinh vật nào sau đây là sinh vật sản xuất?", options: ["Nấm", "Vi khuẩn phân giải", "Cây xanh", "Hổ"], correctAnswer: 2 },
        { question: "[Nhận biết] Một dãy các loài sinh vật có quan hệ dinh dưỡng với nhau gọi là?", options: ["Lưới thức ăn", "Chuỗi thức ăn", "Bậc dinh dưỡng", "Tháp sinh thái"], correctAnswer: 1 },
        { question: "[Nhận biết] Nguồn năng lượng sơ cấp cung cấp cho hầu hết các hệ sinh thái trên Trái Đất là?", options: ["Năng lượng hóa học", "Năng lượng nhiệt", "Năng lượng ánh sáng mặt trời", "Năng lượng điện"], correctAnswer: 2 },
        { question: "[Nhận biết] Chu trình sinh địa hóa là chu trình trao đổi?", options: ["Năng lượng", "Vật chất", "Thông tin", "Nhiệt độ"], correctAnswer: 1 },
        { question: "[Nhận biết] Vi khuẩn cố định nitơ có vai trò chuyển hóa?", options: ["N2 thành NH4+", "NH4+ thành NO3-", "NO3- thành N2", "Chất hữu cơ thành vô cơ"], correctAnswer: 0 },
        { question: "[Nhận biết] Tháp sinh thái nào sau đây luôn có dạng đáy rộng, đỉnh hẹp?", options: ["Tháp số lượng", "Tháp sinh khối", "Tháp năng lượng", "Tháp tuổi"], correctAnswer: 2 },
        { question: "[Nhận biết] Bậc dinh dưỡng cấp 1 luôn là?", options: ["Sinh vật sản xuất", "Sinh vật tiêu thụ bậc 1", "Sinh vật tiêu thụ bậc 2", "Sinh vật phân giải"], correctAnswer: 0 },
        { question: "[Nhận biết] Hiện tượng nóng lên toàn cầu liên quan chủ yếu đến chu trình của nguyên tố nào?", options: ["Nitơ", "Carbon", "Phốt pho", "Lưu huỳnh"], correctAnswer: 1 },
        { question: "[Nhận biết] Sinh vật phân giải bao gồm chủ yếu là?", options: ["Thực vật", "Động vật ăn cỏ", "Vi khuẩn và nấm", "Động vật ăn thịt"], correctAnswer: 2 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao năng lượng trong hệ sinh thái lại truyền theo dòng một chiều?", options: ["Vì năng lượng mất mát qua hô hấp và chất thải không thể quay lại", "Vì sinh vật sản xuất không cần năng lượng", "Vì năng lượng được tái tạo liên tục", "Vì tháp năng lượng quá cao"], correctAnswer: 0 },
        { question: "[Thông hiểu] Lưới thức ăn càng phức tạp khi nào?", options: ["Khi quần xã có độ đa dạng loài càng cao", "Khi môi trường khắc nghiệt", "Khi chỉ có một loài ưu thế", "Khi không có sinh vật phân giải"], correctAnswer: 0 },
        { question: "[Thông hiểu] Vai trò của sinh vật phân giải trong hệ sinh thái là?", options: ["Chuyển hóa chất hữu cơ thành chất vô cơ cho sinh vật sản xuất", "Cung cấp năng lượng cho hệ", "Tiêu thụ các loài động vật", "Làm sạch môi trường"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao chuỗi thức ăn trong tự nhiên thường không quá dài (thường dưới 5-6 mắt xích)?", options: ["Do năng lượng bị mất mát quá nhiều qua mỗi bậc dinh dưỡng", "Do sinh vật ở bậc cao quá to lớn", "Do thiếu thức ăn", "Do sinh vật ở bậc cao dễ bị chết"], correctAnswer: 0 },
        { question: "[Thông hiểu] Hiệu suất sinh thái là gì?", options: ["Tỉ lệ phần trăm chuyển hóa năng lượng giữa hai bậc dinh dưỡng kế tiếp", "Tổng năng lượng của một bậc dinh dưỡng", "Năng lượng mất đi qua hô hấp", "Năng lượng ánh sáng mặt trời"], correctAnswer: 0 },
        { question: "[Thông hiểu] Trong chu trình Carbon, Carbon trở lại môi trường vô cơ qua con đường nào?", options: ["Hô hấp, phân giải và đốt cháy nhiên liệu", "Quang hợp", "Lắng đọng trầm tích", "Sự nhập cư"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao tháp sinh khối của sinh vật nổi ở đại dương đôi khi bị đảo ngược?", options: ["Do sinh vật sản xuất có kích thước nhỏ và tốc độ sinh sản rất nhanh", "Do cá quá nhiều", "Do nước biển mặn", "Do tháp năng lượng bị sai"], correctAnswer: 0 },
        { question: "[Thông hiểu] Hệ sinh thái tự nhiên khác hệ sinh thái nhân tạo ở điểm nào?", options: ["Hệ sinh thái tự nhiên có khả năng tự điều chỉnh cao hơn", "Hệ sinh thái nhân tạo đa dạng hơn", "Hệ sinh thái tự nhiên cần nhiều phân bón hơn", "Hệ sinh thái nhân tạo không có sinh vật phân giải"], correctAnswer: 0 },
        { question: "[Thông hiểu] Sự thất thoát năng lượng lớn nhất trong hệ sinh thái là qua?", options: ["Hô hấp và tỏa nhiệt", "Chất thải", "Sự rơi rụng các bộ phận", "Sự đánh bắt của con người"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao việc bảo vệ rừng lại quan trọng đối với chu trình Carbon?", options: ["Vì rừng là kho dự trữ Carbon lớn và giúp hấp thụ CO2 qua quang hợp", "Vì rừng làm tăng nhiệt độ", "Vì rừng cung cấp gỗ", "Vì rừng ngăn cản mưa"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Cho chuỗi thức ăn: Cỏ -> Sâu -> Chim -> Rắn. Nếu năng lượng ở bậc cỏ là 10^6 kcal, hiệu suất sinh thái là 10%. Năng lượng ở bậc rắn là?", options: ["1000 kcal", "100 kcal", "10000 kcal", "10 kcal"], correctAnswer: 0 },
        { question: "[Vận dụng] Trong một ao nuôi cá, để thu được năng lượng tối đa, người ta nên nuôi loài cá ăn gì?", options: ["Ăn thực vật (tảo, cỏ)", "Ăn động vật", "Ăn thịt", "Ăn mùn bã hữu cơ"], correctAnswer: 0 },
        { question: "[Vận dụng] Hiện tượng 'thủy triều đỏ' là kết quả của sự dư thừa nguyên tố nào trong nước?", options: ["Nitơ và Phốt pho", "Carbon", "Oxy", "Sắt"], correctAnswer: 0 },
        { question: "[Vận dụng] Việc bón phân đạm cho cây trồng là tác động vào chu trình nào?", options: ["Chu trình Nitơ", "Chu trình Carbon", "Chu trình Nước", "Chu trình Lưu huỳnh"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu một loài chim ăn sâu bị tiêu diệt hoàn toàn, lưới thức ăn sẽ bị ảnh hưởng như thế nào?", options: ["Số lượng sâu sẽ bùng phát, gây hại cho thực vật", "Thực vật sẽ phát triển tốt hơn", "Không có thay đổi gì", "Rắn sẽ tăng số lượng"], correctAnswer: 0 },
        { question: "[Vận dụng] Tại sao thịt của các loài động vật ở bậc dinh dưỡng cao (như cá mập, đại bàng) thường chứa nhiều chất độc tích tụ hơn?", options: ["Do hiện tượng khuếch đại sinh học qua chuỗi thức ăn", "Do chúng ăn nhiều", "Do chúng sống lâu", "Do chất độc tự sinh ra"], correctAnswer: 0 },
        { question: "[Vận dụng] Một hệ sinh thái có các loài: A (cỏ), B (thỏ), C (cáo), D (vi khuẩn). Sơ đồ dòng năng lượng đúng là?", options: ["A -> B -> C -> D", "D -> A -> B -> C", "A -> C -> B -> D", "B -> A -> C -> D"], correctAnswer: 0 },
        { question: "[Vận dụng] Để giảm hiệu ứng nhà kính, biện pháp nào sau đây là hiệu quả nhất?", options: ["Trồng thêm rừng và giảm sử dụng nhiên liệu hóa thạch", "Tăng cường chăn nuôi", "Xây dựng thêm nhà máy nhiệt điện", "Phá rừng lấy đất canh tác"], correctAnswer: 0 },
        { question: "[Vận dụng] Tại sao tháp năng lượng không bao giờ bị đảo ngược?", options: ["Vì năng lượng luôn bị thất thoát khi truyền qua các bậc dinh dưỡng", "Vì sinh vật sản xuất luôn lớn nhất", "Vì đó là quy luật của toán học", "Vì năng lượng mặt trời là vô tận"], correctAnswer: 0 },
        { question: "[Vận dụng] Trong chu trình nước, việc phá rừng đầu nguồn sẽ dẫn đến hậu quả gì trực tiếp nhất?", options: ["Làm mất khả năng giữ nước của đất, gây lũ lụt và hạn hán", "Làm nước biển dâng cao", "Làm tăng lượng mưa", "Làm nước sạch hơn"], correctAnswer: 0 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Hệ sinh thái là một hệ thống kín hoàn toàn.", correctAnswer: false },
        { question: "[Nhận biết] Sinh vật sản xuất luôn đứng đầu chuỗi thức ăn.", correctAnswer: true },
        { question: "[Nhận biết] Chu trình sinh địa hóa giúp duy trì sự cân bằng vật chất.", correctAnswer: true },
        { question: "[Nhận biết] Năng lượng trong hệ sinh thái được tuần hoàn liên tục.", correctAnswer: false },
        { question: "[Nhận biết] Tháp năng lượng phản ánh chính xác nhất dòng năng lượng.", correctAnswer: true },
        { question: "[Nhận biết] Vi khuẩn phân giải giúp khép kín chu trình vật chất.", correctAnswer: true },
        { question: "[Nhận biết] Carbon đi vào quần xã chủ yếu qua quá trình hô hấp.", correctAnswer: false },
        { question: "[Nhận biết] Lưới thức ăn gồm nhiều chuỗi thức ăn có mắt xích chung.", correctAnswer: true },
        { question: "[Nhận biết] Bậc dinh dưỡng cấp 2 là các loài ăn thực vật.", correctAnswer: true },
        { question: "[Nhận biết] Hiệu suất sinh thái thường đạt khoảng 90%.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Hệ sinh thái nhân tạo thường có lưới thức ăn đơn giản hơn hệ tự nhiên.", correctAnswer: true },
        { question: "[Thông hiểu] Sinh vật tiêu thụ bậc 1 thuộc bậc dinh dưỡng cấp 1.", correctAnswer: false },
        { question: "[Thông hiểu] Chu trình Nitơ phụ thuộc rất lớn vào hoạt động của vi sinh vật đất.", correctAnswer: true },
        { question: "[Thông hiểu] Năng lượng mất đi chủ yếu qua con đường hô hấp của sinh vật.", correctAnswer: true },
        { question: "[Thông hiểu] Tháp sinh khối luôn luôn có dạng chuẩn (đáy rộng).", correctAnswer: false },
        { question: "[Thông hiểu] Quang hợp là mắt xích quan trọng nhất đưa Carbon vào chu trình sinh học.", correctAnswer: true },
        { question: "[Thông hiểu] Lưới thức ăn càng phức tạp thì quần xã càng dễ bị mất cân bằng.", correctAnswer: false },
        { question: "[Thông hiểu] Năng lượng ánh sáng mặt trời được sinh vật sản xuất biến đổi thành năng lượng hóa học.", correctAnswer: true },
        { question: "[Thông hiểu] Chu trình nước không có sự tham gia của sinh vật.", correctAnswer: false },
        { question: "[Thông hiểu] Hiệu suất sinh thái giữa các bậc dinh dưỡng thường rất thấp (khoảng 10%).", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Việc nuôi cá trong ruộng lúa giúp khép kín chu trình vật chất tốt hơn.", correctAnswer: true },
        { question: "[Vận dụng] Sử dụng thuốc trừ sâu hóa học làm mất cân bằng lưới thức ăn.", correctAnswer: true },
        { question: "[Vận dụng] Tháp năng lượng có thể bị đảo ngược ở các hệ sinh thái dưới nước.", correctAnswer: false },
        { question: "[Vận dụng] Trồng cây họ Đậu giúp làm giàu nguồn Nitơ cho đất.", correctAnswer: true },
        { question: "[Vận dụng] Ăn thực vật trực tiếp giúp tiết kiệm năng lượng hơn ăn động vật.", correctAnswer: true },
        { question: "[Vận dụng] Sự gia tăng nồng độ CO2 trong khí quyển là nguyên nhân chính gây hiệu ứng nhà kính.", correctAnswer: true },
        { question: "[Vận dụng] Một chuỗi thức ăn có 10 mắt xích là rất phổ biến trong tự nhiên.", correctAnswer: false },
        { question: "[Vận dụng] Sinh vật phân giải không có vai trò gì trong dòng năng lượng.", correctAnswer: false },
        { question: "[Vận dụng] Hiệu suất sinh thái càng cao thì bậc dinh dưỡng càng nhiều.", correctAnswer: true },
        { question: "[Vận dụng] Ô nhiễm môi trường có thể làm đứt gãy các chu trình sinh địa hóa.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Hệ thống bao gồm quần xã và sinh cảnh gọi là gì?", correctAnswer: "Hệ sinh thái" },
        { question: "[Nhận biết] Sinh vật tự tổng hợp chất hữu cơ gọi là sinh vật gì?", correctAnswer: "Sinh vật sản xuất" },
        { question: "[Nhận biết] Tập hợp các chuỗi thức ăn có mắt xích chung gọi là gì?", correctAnswer: "Lưới thức ăn" },
        { question: "[Nhận biết] Nguồn năng lượng đầu vào của hệ sinh thái là gì?", correctAnswer: "Ánh sáng mặt trời" },
        { question: "[Nhận biết] Chu trình trao đổi vật chất giữa môi trường và sinh vật gọi là gì?", correctAnswer: "Chu trình sinh địa hóa" },
        { question: "[Nhận biết] Loại tháp sinh thái nào không bao giờ bị đảo ngược?", correctAnswer: "Tháp năng lượng" },
        { question: "[Nhận biết] Vi khuẩn chuyển hóa N2 thành NH4+ gọi là vi khuẩn gì?", correctAnswer: "Vi khuẩn cố định nitơ" },
        { question: "[Nhận biết] Quá trình đưa Carbon từ khí quyển vào sinh vật là gì?", correctAnswer: "Quang hợp" },
        { question: "[Nhận biết] Tỉ lệ năng lượng chuyển hóa giữa các bậc dinh dưỡng gọi là gì?", correctAnswer: "Hiệu suất sinh thái" },
        { question: "[Nhận biết] Sinh vật ăn mùn bã hữu cơ thuộc nhóm sinh vật nào?", correctAnswer: "Sinh vật phân giải" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao năng lượng không được tuần hoàn?", correctAnswer: "Vì nó bị mất mát dưới dạng nhiệt qua hô hấp" },
        { question: "[Thông hiểu] Vai trò của sinh vật tiêu thụ là gì?", correctAnswer: "Truyền năng lượng và vật chất qua các bậc dinh dưỡng" },
        { question: "[Thông hiểu] Tại sao lưới thức ăn ở nhiệt đới phức tạp hơn?", correctAnswer: "Do độ đa dạng loài cao hơn" },
        { question: "[Thông hiểu] Carbon thoát ra khỏi chu trình sinh học qua con đường nào?", correctAnswer: "Hô hấp và phân giải" },
        { question: "[Thông hiểu] Tại sao tháp sinh khối đại dương có thể đảo ngược?", correctAnswer: "Do sinh vật sản xuất sinh sản rất nhanh" },
        { question: "[Thông hiểu] Mối quan hệ giữa bậc dinh dưỡng và năng lượng là gì?", correctAnswer: "Bậc càng cao năng lượng càng ít" },
        { question: "[Thông hiểu] Tại sao cần vi khuẩn phân giải trong hệ sinh thái?", correctAnswer: "Để tái tạo chất vô cơ cho cây xanh" },
        { question: "[Thông hiểu] Hiệu suất sinh thái 10% nghĩa là gì?", correctAnswer: "90% năng lượng bị mất mát ở mỗi bậc" },
        { question: "[Thông hiểu] Tại sao hệ sinh thái nhân tạo kém ổn định?", correctAnswer: "Do ít loài, lưới thức ăn đơn giản" },
        { question: "[Thông hiểu] Tác động của việc đốt rừng đến chu trình Carbon là gì?", correctAnswer: "Tăng nồng độ CO2 trong khí quyển" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Tại sao nên ăn nhiều rau xanh hơn thịt về mặt năng lượng?", correctAnswer: "Vì rau ở bậc dinh dưỡng thấp, ít mất mát năng lượng hơn" },
        { question: "[Vận dụng] Tại sao ao nuôi cá cần được bón phân hữu cơ?", correctAnswer: "Cung cấp dinh dưỡng cho tảo (sinh vật sản xuất)" },
        { question: "[Vận dụng] Hậu quả của việc lạm dụng phân đạm hóa học là gì?", correctAnswer: "Ô nhiễm nguồn nước, gây hiện tượng phú dưỡng" },
        { question: "[Vận dụng] Tại sao các loài thú ăn thịt đầu bảng thường có số lượng ít?", correctAnswer: "Do năng lượng ở bậc cuối cùng rất thấp" },
        { question: "[Vận dụng] Một chuỗi thức ăn: Lúa -> Chuột -> Rắn -> Diều hâu. Bậc dinh dưỡng cấp 3 là loài nào?", correctAnswer: "Rắn" },
        { question: "[Vận dụng] Tại sao trồng rừng giúp giảm lũ lụt?", correctAnswer: "Rừng giữ nước và điều tiết chu trình nước" },
        { question: "[Vận dụng] Cách tính hiệu suất sinh thái giữa bậc 2 và bậc 1?", correctAnswer: "(Năng lượng bậc 2 / Năng lượng bậc 1) * 100%" },
        { question: "[Vận dụng] Tại sao chất độc DDT lại tích tụ nhiều ở chim đại bàng?", correctAnswer: "Do khuếch đại sinh học qua chuỗi thức ăn" },
        { question: "[Vận dụng] Việc ủ phân xanh là ứng dụng của nhóm sinh vật nào?", correctAnswer: "Sinh vật phân giải" },
        { question: "[Vận dụng] Tại sao trái đất không bị cạn kiệt vật chất?", correctAnswer: "Nhờ các chu trình sinh địa hóa tuần hoàn vật chất" }
      ],
      essay: [
        { question: "Phân tích dòng năng lượng trong hệ sinh thái. Tại sao năng lượng lại truyền theo dòng một chiều và mất mát dần qua các bậc dinh dưỡng?", suggestedAnswer: "Năng lượng đi vào hệ sinh thái qua sinh vật sản xuất (quang hợp) và truyền qua các bậc dinh dưỡng. Nó truyền theo dòng một chiều vì năng lượng khi đã biến thành nhiệt năng qua quá trình hô hấp của sinh vật thì không thể được sinh vật sử dụng lại. Ở mỗi bậc dinh dưỡng, chỉ có khoảng 10% năng lượng được truyền lên bậc kế tiếp, 90% còn lại bị mất mát do: hô hấp (chiếm phần lớn), chất thải, các bộ phận rơi rụng. Do đó, tháp năng lượng luôn có dạng chuẩn và chuỗi thức ăn không thể quá dài." }
      ]
    }
  },
  {
    id: "12-26",
    title: "Bài 26: Sinh quyển, khu sinh học và bảo tồn đa dạng sinh học",
    description: "Các cấp độ tổ chức lớn nhất của sự sống và chiến lược bảo tồn.",
    content: "Nghiên cứu về sinh quyển, các khu sinh học trên toàn cầu và các biện pháp bảo tồn đa dạng sinh học. \n\n1. Sinh quyển: \n- Là cấp độ tổ chức cao nhất của sự sống, bao gồm toàn bộ sinh vật và môi trường vô sinh trên Trái Đất. \n- Giới hạn: Cao khoảng 20km (khí quyển), sâu khoảng 10-11km (thủy quyển) và lớp bề mặt thạch quyển. \n\n2. Các khu sinh học (Biomes): \n- Khu sinh học trên cạn: Phân bố theo vĩ độ và độ cao. \n  + Đồng rêu đới lạnh (Tundra): Lạnh giá, đất đóng băng vĩnh cửu. \n  + Rừng lá kim phương Bắc (Taiga): Mùa đông dài, cây lá kim chiếm ưu thế. \n  + Rừng lá rộng ôn đới: Bốn mùa rõ rệt, cây rụng lá theo mùa. \n  + Thảo nguyên: Lượng mưa trung bình, chủ yếu là cỏ. \n  + Sa mạc: Khô hạn, sinh vật có đặc điểm thích nghi chống mất nước. \n  + Rừng mưa nhiệt đới: Độ đa dạng cao nhất, nóng ẩm quanh năm. \n- Khu sinh học dưới nước: \n  + Nước ngọt: Vực nước đứng (ao, hồ) và vực nước chảy (sông, suối). \n  + Nước mặn: Vùng ven bờ và vùng khơi xa. \n\n3. Bảo tồn đa dạng sinh học: \n- Các cấp độ đa dạng: Đa dạng di truyền, đa dạng loài và đa dạng hệ sinh thái. \n- Vai trò: Cung cấp nguồn tài nguyên, điều hòa khí hậu, duy trì cân bằng sinh thái. \n- Biện pháp bảo tồn: Thiết lập vườn quốc gia, khu bảo tồn thiên nhiên; bảo tồn chuyển chỗ (vườn thú, ngân hàng gen); luật pháp và giáo dục cộng đồng.",
    keyPoints: [
      "Sinh quyển là hệ sinh thái lớn nhất.",
      "Sự phân bố các khu sinh học phụ thuộc chủ yếu vào nhiệt độ và lượng mưa.",
      "Bảo tồn đa dạng sinh học là nhiệm vụ cấp bách để duy trì sự sống trên Trái Đất."
    ],
    mindMap: {
      id: "root-12-26",
      label: "Sinh quyển & Bảo tồn",
      children: [
        { id: "sq1", label: "Sinh quyển", children: [
          { id: "sq1-1", label: "Khí quyển, Thủy quyển, Thạch quyển" },
          { id: "sq1-2", label: "Giới hạn của sự sống" }
        ]},
        { id: "sq2", label: "Khu sinh học (Biomes)", children: [
          { id: "sq2-1", label: "Trên cạn (Tundra, Taiga, Rừng nhiệt đới...)" },
          { id: "sq2-2", label: "Dưới nước (Nước ngọt, Nước mặn)" }
        ]},
        { id: "sq3", label: "Bảo tồn đa dạng SH", children: [
          { id: "sq3-1", label: "Đa dạng di truyền, loài, HST" },
          { id: "sq3-2", label: "Vườn quốc gia, Khu bảo tồn" }
        ]}
      ]
    },
    quizzes: {
      multipleChoice: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Cấp độ tổ chức sống lớn nhất trên Trái Đất là?", options: ["Hệ sinh thái", "Quần xã", "Sinh quyển", "Khu sinh học"], correctAnswer: 2 },
        { question: "[Nhận biết] Giới hạn phía trên của sinh quyển nằm ở lớp nào của khí quyển?", options: ["Lớp đối lưu", "Lớp bình lưu (tầng ozone)", "Lớp giữa", "Lớp nhiệt"], correctAnswer: 1 },
        { question: "[Nhận biết] Khu sinh học nào có đất bị đóng băng vĩnh cửu?", options: ["Đồng rêu đới lạnh", "Rừng lá kim", "Thảo nguyên", "Sa mạc"], correctAnswer: 0 },
        { question: "[Nhận biết] Rừng Taiga là tên gọi khác của khu sinh học nào?", options: ["Rừng lá rộng ôn đới", "Rừng lá kim phương Bắc", "Rừng mưa nhiệt đới", "Thảo nguyên"], correctAnswer: 1 },
        { question: "[Nhận biết] Khu sinh học nào có độ đa dạng sinh học cao nhất?", options: ["Rừng lá rộng ôn đới", "Rừng mưa nhiệt đới", "Thảo nguyên", "Đồng rêu"], correctAnswer: 1 },
        { question: "[Nhận biết] Khu sinh học nước ngọt được chia thành hai nhóm chính là?", options: ["Nước đứng và nước chảy", "Nước mặn và nước lợ", "Nước bề mặt và nước ngầm", "Nước sạch và nước ô nhiễm"], correctAnswer: 0 },
        { question: "[Nhận biết] Đa dạng sinh học bao gồm mấy cấp độ chính?", options: ["1", "2", "3", "4"], correctAnswer: 2 },
        { question: "[Nhận biết] Việc xây dựng các vườn quốc gia là hình thức bảo tồn nào?", options: ["Bảo tồn tại chỗ (In-situ)", "Bảo tồn chuyển chỗ (Ex-situ)", "Bảo tồn nhân tạo", "Bảo tồn tạm thời"], correctAnswer: 0 },
        { question: "[Nhận biết] Sinh quyển bao gồm các phần nào của Trái Đất?", options: ["Chỉ thạch quyển", "Chỉ thủy quyển", "Khí quyển, thủy quyển và thạch quyển", "Chỉ khí quyển"], correctAnswer: 2 },
        { question: "[Nhận biết] Khu sinh học nào đặc trưng bởi các loài cây cỏ thấp và lượng mưa trung bình?", options: ["Rừng lá rộng", "Thảo nguyên", "Sa mạc", "Đồng rêu"], correctAnswer: 1 },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao sinh vật không thể sống quá cao trong khí quyển?", options: ["Do thiếu oxy và áp suất quá thấp", "Do quá nóng", "Do quá nhiều ánh sáng", "Do không có thức ăn"], correctAnswer: 0 },
        { question: "[Thông hiểu] Sự phân bố các khu sinh học trên cạn phụ thuộc chủ yếu vào?", options: ["Nhiệt độ và lượng mưa", "Độ pH của đất", "Gió", "Áp suất khí quyển"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao thực vật ở sa mạc thường có lá biến thành gai?", options: ["Để chống lại kẻ thù", "Để giảm sự thoát hơi nước", "Để quang hợp tốt hơn", "Để dự trữ nước"], correctAnswer: 1 },
        { question: "[Thông hiểu] Đa dạng di truyền có ý nghĩa gì đối với loài?", options: ["Giúp loài có khả năng thích nghi cao với môi trường biến đổi", "Làm cho loài đẹp hơn", "Giúp loài di cư nhanh hơn", "Làm tăng kích thước cá thể"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao cần phải bảo tồn đa dạng hệ sinh thái?", options: ["Để duy trì các dịch vụ sinh thái và sự ổn định của sinh quyển", "Để lấy gỗ", "Để làm du lịch", "Để tăng diện tích đất canh tác"], correctAnswer: 0 },
        { question: "[Thông hiểu] Sự khác biệt cơ bản giữa diễn thế nguyên sinh và diễn thế thứ sinh là?", options: ["Môi trường bắt đầu", "Thời gian diễn ra", "Kết quả cuối cùng", "Số lượng loài"], correctAnswer: 0 },
        { question: "[Thông hiểu] Tại sao vùng ven bờ biển lại có độ đa dạng sinh học cao hơn vùng khơi xa?", options: ["Do giàu chất dinh dưỡng và ánh sáng xuyên tới đáy", "Do nước ấm hơn", "Do ít sóng", "Do có nhiều tàu thuyền"], correctAnswer: 0 },
        { question: "[Thông hiểu] Việc lưu giữ tinh trùng, trứng trong các ngân hàng gen là hình thức?", options: ["Bảo tồn tại chỗ", "Bảo tồn chuyển chỗ", "Bảo tồn tự nhiên", "Bảo tồn hệ sinh thái"], correctAnswer: 1 },
        { question: "[Thông hiểu] Tại sao rừng mưa nhiệt đới được ví là 'lá phổi xanh' của Trái Đất?", options: ["Vì nó hấp thụ lượng lớn CO2 và giải phóng O2 qua quang hợp", "Vì nó có màu xanh", "Vì nó gây ra mưa", "Vì nó có nhiều động vật"], correctAnswer: 0 },
        { question: "[Thông hiểu] Mất đa dạng sinh học sẽ dẫn đến hậu quả gì trực tiếp nhất?", options: ["Mất cân bằng sinh thái và suy giảm nguồn tài nguyên cho con người", "Trái đất quay chậm lại", "Mưa nhiều hơn", "Con người thông minh hơn"], correctAnswer: 0 },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Nếu nhiệt độ Trái Đất tăng lên, ranh giới các khu sinh học sẽ thay đổi như thế nào?", options: ["Dịch chuyển về phía hai cực và lên cao hơn", "Dịch chuyển về phía xích đạo", "Không thay đổi", "Biến mất hoàn toàn"], correctAnswer: 0 },
        { question: "[Vận dụng] Việc đưa các loài sinh vật ngoại lai vào một hệ sinh thái có thể gây ra?", options: ["Sự mất cân bằng sinh thái và đe dọa các loài bản địa", "Tăng độ đa dạng sinh học bền vững", "Làm giàu thêm nguồn gen", "Không có ảnh hưởng gì"], correctAnswer: 0 },
        { question: "[Vận dụng] Tại sao các loài thú ở vùng cực thường có kích thước lớn và lớp mỡ dày?", options: ["Để giữ nhiệt và dự trữ năng lượng", "Để bơi giỏi hơn", "Để dọa kẻ thù", "Do thức ăn ở đó quá nhiều"], correctAnswer: 0 },
        { question: "[Vận dụng] Biện pháp nào sau đây là hiệu quả nhất để bảo vệ loài hổ trong tự nhiên?", options: ["Bảo vệ sinh cảnh sống và cấm săn bắn trái phép", "Nuôi hổ trong vườn bách thú", "Cho hổ ăn thức ăn nhân tạo", "Nhân bản vô tính hổ"], correctAnswer: 0 },
        { question: "[Vận dụng] Tại sao việc phá rừng ngập mặn lại gây hại cho đa dạng sinh học biển ven bờ?", options: ["Vì rừng ngập mặn là nơi đẻ trứng và nuôi dưỡng con non của nhiều loài biển", "Vì rừng ngập mặn làm nước biển mặn hơn", "Vì rừng ngập mặn cung cấp gỗ", "Vì rừng ngập mặn cản gió"], correctAnswer: 0 },
        { question: "[Vận dụng] Một quần thể có đa dạng di truyền thấp sẽ?", options: ["Dễ bị tiêu diệt khi môi trường thay đổi hoặc có dịch bệnh", "Phát triển nhanh hơn", "Không bị ảnh hưởng bởi môi trường", "Có khả năng tiến hóa mạnh"], correctAnswer: 0 },
        { question: "[Vận dụng] Tại sao các khu bảo tồn thiên nhiên cần có các 'hành lang xanh' kết nối với nhau?", options: ["Để các loài có thể di chuyển, trao đổi gen giữa các quần thể", "Để làm đường cho con người đi", "Để ngăn chặn cháy rừng", "Để trồng thêm cây"], correctAnswer: 0 },
        { question: "[Vận dụng] Việc sử dụng thuốc trừ sâu hóa học quá mức ảnh hưởng đến đa dạng sinh học như thế nào?", options: ["Làm chết các loài thiên địch và gây ô nhiễm chuỗi thức ăn", "Làm tăng số lượng loài", "Giúp cây trồng khỏe hơn", "Không ảnh hưởng đến quần xã"], correctAnswer: 0 },
        { question: "[Vận dụng] Tại sao bảo tồn đa dạng sinh học lại liên quan đến phát triển bền vững?", options: ["Vì nó đảm bảo nguồn tài nguyên cho thế hệ mai sau", "Vì nó tốn ít chi phí", "Vì nó làm tăng GDP nhanh chóng", "Vì nó chỉ dành cho người giàu"], correctAnswer: 0 },
        { question: "[Vận dụng] Nếu một khu sinh học thảo nguyên bị biến thành đất canh tác thuần nhất, độ ổn định của nó sẽ?", options: ["Giảm mạnh do lưới thức ăn bị đơn giản hóa", "Tăng lên", "Không thay đổi", "Phụ thuộc vào loại cây trồng"], correctAnswer: 0 }
      ],
      trueFalse: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Sinh quyển là tập hợp tất cả các hệ sinh thái trên Trái Đất.", correctAnswer: true },
        { question: "[Nhận biết] Giới hạn của sinh quyển bao gồm cả tầng đối lưu.", correctAnswer: true },
        { question: "[Nhận biết] Khu sinh học đồng rêu có khí hậu nóng ẩm.", correctAnswer: false },
        { question: "[Nhận biết] Rừng mưa nhiệt đới có cấu trúc phân tầng phức tạp.", correctAnswer: true },
        { question: "[Nhận biết] Đa dạng sinh học chỉ bao gồm đa dạng về số lượng loài.", correctAnswer: false },
        { question: "[Nhận biết] Vườn quốc gia Cúc Phương là một ví dụ về bảo tồn tại chỗ.", correctAnswer: true },
        { question: "[Nhận biết] Sa mạc là khu sinh học có lượng mưa rất thấp.", correctAnswer: true },
        { question: "[Nhận biết] Sinh quyển không bao gồm phần thạch quyển.", correctAnswer: false },
        { question: "[Nhận biết] Khu sinh học nước mặn bao gồm vùng ven bờ và khơi xa.", correctAnswer: true },
        { question: "[Nhận biết] Bảo tồn chuyển chỗ là nuôi sinh vật trong môi trường tự nhiên của chúng.", correctAnswer: false },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Sự phân bố các khu sinh học phụ thuộc vào vĩ độ địa lý.", correctAnswer: true },
        { question: "[Thông hiểu] Cây lá kim chiếm ưu thế ở rừng Taiga do thích nghi với mùa đông dài.", correctAnswer: true },
        { question: "[Thông hiểu] Đa dạng hệ sinh thái không quan trọng bằng đa dạng loài.", correctAnswer: false },
        { question: "[Thông hiểu] Ô nhiễm môi trường là một trong những nguyên nhân gây mất đa dạng sinh học.", correctAnswer: true },
        { question: "[Thông hiểu] Diễn thế sinh thái có thể làm thay đổi thành phần loài của khu sinh học.", correctAnswer: true },
        { question: "[Thông hiểu] Các loài sinh vật ở vùng khơi xa thường có mật độ rất cao.", correctAnswer: false },
        { question: "[Thông hiểu] Bảo tồn đa dạng sinh học giúp duy trì các chu trình sinh địa hóa.", correctAnswer: true },
        { question: "[Thông hiểu] Sinh quyển là một hệ thống tự điều chỉnh ở quy mô toàn cầu.", correctAnswer: true },
        { question: "[Thông hiểu] Khu sinh học thảo nguyên thường có nhiều cây gỗ lớn.", correctAnswer: false },
        { question: "[Thông hiểu] Việc khai thác tài nguyên quá mức làm suy giảm đa dạng di truyền.", correctAnswer: true },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Biến đổi khí hậu có thể làm thu hẹp diện tích của khu sinh học đồng rêu.", correctAnswer: true },
        { question: "[Vận dụng] Việc săn bắt động vật hoang dã làm đứt gãy các mắt xích trong lưới thức ăn.", correctAnswer: true },
        { question: "[Vận dụng] Trồng rừng thuần loài (chỉ một loại cây) giúp phục hồi đa dạng sinh học tốt nhất.", correctAnswer: false },
        { question: "[Vận dụng] Các loài đặc hữu thường có nguy cơ tuyệt chủng cao hơn.", correctAnswer: true },
        { question: "[Vận dụng] Bảo tồn đa dạng sinh học chỉ là trách nhiệm của các nhà khoa học.", correctAnswer: false },
        { question: "[Vận dụng] Việc phục hồi các vùng đất ngập nước giúp bảo vệ đa dạng sinh học nước ngọt.", correctAnswer: true },
        { question: "[Vận dụng] Sử dụng năng lượng tái tạo gián tiếp giúp bảo vệ sinh quyển.", correctAnswer: true },
        { question: "[Vận dụng] Các loài sinh vật ở sa mạc thường hoạt động mạnh vào ban ngày để lấy ánh sáng.", correctAnswer: false },
        { question: "[Vận dụng] Đa dạng sinh học cao giúp hệ sinh thái chống chịu tốt hơn với thiên tai.", correctAnswer: true },
        { question: "[Vận dụng] Việc giáo dục cộng đồng là biện pháp bảo tồn mang tính bền vững lâu dài.", correctAnswer: true }
      ],
      shortAnswer: [
        // Nhận biết (10 câu)
        { question: "[Nhận biết] Cấp độ tổ chức sống cao nhất là gì?", correctAnswer: "Sinh quyển" },
        { question: "[Nhận biết] Khu sinh học đới lạnh có đất đóng băng gọi là gì?", correctAnswer: "Đồng rêu (Tundra)" },
        { question: "[Nhận biết] Rừng lá kim phương Bắc còn gọi là rừng gì?", correctAnswer: "Taiga" },
        { question: "[Nhận biết] Khu sinh học nào đa dạng nhất?", correctAnswer: "Rừng mưa nhiệt đới" },
        { question: "[Nhận biết] Có mấy cấp độ đa dạng sinh học?", correctAnswer: "3" },
        { question: "[Nhận biết] Bảo tồn loài trong vườn quốc gia gọi là bảo tồn gì?", correctAnswer: "Bảo tồn tại chỗ (In-situ)" },
        { question: "[Nhận biết] Khu sinh học nước ngọt chảy gọi là gì?", correctAnswer: "Sông, suối" },
        { question: "[Nhận biết] Giới hạn dưới của sinh quyển ở thạch quyển sâu bao nhiêu?", correctAnswer: "Vài chục mét (hoặc đến lớp vỏ phong hóa)" },
        { question: "[Nhận biết] Khu sinh học nào chủ yếu là cỏ và thú ăn cỏ lớn?", correctAnswer: "Thảo nguyên (Savanna)" },
        { question: "[Nhận biết] Việc nuôi thú trong thảo cầm viên là bảo tồn gì?", correctAnswer: "Bảo tồn chuyển chỗ (Ex-situ)" },
        // Thông hiểu (10 câu)
        { question: "[Thông hiểu] Tại sao sinh quyển là hệ sinh thái lớn nhất?", correctAnswer: "Vì nó bao trùm toàn bộ sinh vật và môi trường sống trên Trái Đất" },
        { question: "[Thông hiểu] Yếu tố nào quyết định sự phân bố các khu sinh học?", correctAnswer: "Khí hậu (Nhiệt độ và lượng mưa)" },
        { question: "[Thông hiểu] Tại sao đa dạng loài giúp quần xã ổn định?", correctAnswer: "Tạo ra lưới thức ăn phức tạp, có khả năng tự điều chỉnh" },
        { question: "[Thông hiểu] Hậu quả của việc phá rừng nhiệt đới là gì?", correctAnswer: "Mất đa dạng sinh học, biến đổi khí hậu, xói mòn đất" },
        { question: "[Thông hiểu] Tại sao cần bảo tồn đa dạng di truyền?", correctAnswer: "Để duy trì tiềm năng thích nghi và tiến hóa của loài" },
        { question: "[Thông hiểu] Sự khác biệt giữa ao và sông về mặt sinh thái là gì?", correctAnswer: "Ao là nước đứng, sông là nước chảy" },
        { question: "[Thông hiểu] Tại sao vùng khơi xa ít sinh vật hơn ven bờ?", correctAnswer: "Thiếu chất dinh dưỡng (do lắng đọng xuống đáy sâu)" },
        { question: "[Thông hiểu] Vai trò của tầng ozone đối với sinh quyển là gì?", correctAnswer: "Ngăn chặn tia cực tím có hại" },
        { question: "[Thông hiểu] Tại sao sa mạc lại có ít sinh vật?", correctAnswer: "Do điều kiện cực kỳ khô hạn và nhiệt độ khắc nghiệt" },
        { question: "[Thông hiểu] Mục tiêu của phát triển bền vững là gì?", correctAnswer: "Phát triển kinh tế đi đôi với bảo vệ môi trường và đa dạng sinh học" },
        // Vận dụng (10 câu)
        { question: "[Vận dụng] Tại sao việc bảo vệ các loài 'chìa khóa' lại quan trọng?", correctAnswer: "Vì sự mất đi của chúng sẽ làm sụp đổ cả hệ sinh thái" },
        { question: "[Vận dụng] Tại sao không nên phóng sinh các loài ngoại lai?", correctAnswer: "Chúng có thể trở thành loài xâm lấn, tiêu diệt loài bản địa" },
        { question: "[Vận dụng] Cách tốt nhất để bảo tồn đa dạng sinh học ở Việt Nam là gì?", correctAnswer: "Bảo vệ rừng đặc dụng và thực thi nghiêm luật bảo vệ động vật" },
        { question: "[Vận dụng] Tại sao biến đổi khí hậu lại đe dọa các loài ở vùng cực?", correctAnswer: "Làm tan băng, mất nơi ở và nguồn thức ăn" },
        { question: "[Vận dụng] Việc trồng cây xanh trong đô thị có ý nghĩa gì về sinh thái?", correctAnswer: "Điều hòa vi khí hậu và tạo sinh cảnh cho một số loài nhỏ" },
        { question: "[Vận dụng] Tại sao đa dạng sinh học lại là 'ngân hàng' cho tương lai?", correctAnswer: "Cung cấp nguồn gen quý cho y học và nông nghiệp" },
        { question: "[Vận dụng] Tại sao các loài thú ở sa mạc thường có tai lớn?", correctAnswer: "Để tỏa nhiệt hiệu quả hơn" },
        { question: "[Vận dụng] Hậu quả của việc đánh bắt cá bằng thuốc nổ là gì?", correctAnswer: "Hủy diệt toàn bộ quần xã và rạn san hô" },
        { question: "[Vận dụng] Tại sao cần có sự hợp tác quốc tế trong bảo tồn?", correctAnswer: "Vì sinh quyển là chung và nhiều loài có tập tính di cư xuyên quốc gia" },
        { question: "[Vận dụng] Việc tái chế rác thải giúp ích gì cho đa dạng sinh học?", correctAnswer: "Giảm khai thác tài nguyên và giảm ô nhiễm môi trường sống" }
      ],
      essay: [
        { question: "Trình bày khái niệm sinh quyển và các khu sinh học chính trên Trái Đất. Tại sao việc bảo tồn đa dạng sinh học lại được coi là vấn đề sống còn của nhân loại?", suggestedAnswer: "Sinh quyển là toàn bộ sinh vật và môi trường vô sinh bao quanh chúng trên Trái Đất. Các khu sinh học chính bao gồm: Đồng rêu, Rừng lá kim, Rừng lá rộng ôn đới, Thảo nguyên, Sa mạc, Rừng mưa nhiệt đới và các khu sinh học dưới nước. Bảo tồn đa dạng sinh học là vấn đề sống còn vì: 1. Duy trì các dịch vụ hệ sinh thái (cung cấp oxy, nước sạch, điều hòa khí hậu). 2. Cung cấp nguồn tài nguyên (thực phẩm, thuốc men, nguyên liệu). 3. Đảm bảo sự ổn định của sinh quyển trước những biến động môi trường. 4. Giá trị đạo đức và thẩm mỹ. Mất đa dạng sinh học sẽ dẫn đến sự sụp đổ của các hệ thống hỗ trợ sự sống trên hành tinh." }
      ]
    }
  }
];

const biologyData = {
  "10": { grade: 10, title: "Sinh học 10: Kết nối tri thức với cuộc sống", topics: grade10Topics },
  "11": { grade: 11, title: "Sinh học 11: Trao đổi chất, Cảm ứng, Sinh trưởng và Sinh sản", topics: grade11Topics },
  "12": { grade: 12, title: "Sinh học 12: Di truyền học, Tiến hóa và Sinh thái học", topics: grade12Topics },
  "HSG": { grade: 13, title: "Bồi dưỡng học sinh giỏi", topics: [] },
  "THPT": { grade: 14, title: "Ôn thi THPT Quốc gia", topics: [] }
};

const fileContent = `import { GradeContent, GradeLevel } from "./types";

export const BIOLOGY_DATA: Record<GradeLevel, GradeContent> = ${JSON.stringify(biologyData, null, 2)};
`;

fs.writeFileSync('src/constants.ts', fileContent);
console.log('Successfully rebuilt constants.ts');
