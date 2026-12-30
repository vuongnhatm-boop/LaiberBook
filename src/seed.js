'use strict';

const SEED_USERS = [
  {
    "id": "u-admin",
    "name": "Thu Hằng",
    "pen": "Ban Biên Tập",
    "email": "bientap@gacsachnho.vn",
    "pass": "gacsach",
    "role": "admin",
    "bio": "Phụ trách chăm sóc kệ sách và đồng hành cùng những trang viết đầu tay của học sinh toàn trường."
  },
  {
    "id": "u-nhatminh",
    "name": "Vương Nhật Minh",
    "pen": "Vương Nhật Minh",
    "email": "nhatminh@hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Tác giả tập thơ Kiếp Người — ghi lại những lát cắt đời thường bình dị từ năm giờ sáng, chuyến đò ngang, căn trọ cuối hẻm đến mâm cơm tối và ánh đèn cuối chiều."
  },
  {
    "id": "u-giangchautuyet",
    "name": "Giàng Thị Chứ",
    "pen": "Giang Châu Tuyết",
    "email": "giangchautuyet@hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Tác giả tập thơ mang bút danh Giang Châu Tuyết — viết về những tượng đài lịch sử, hoa nở trong tuyết, khát vọng tuổi trẻ và tình yêu thiên nhiên."
  },
  {
    "id": "u-tranthutrang",
    "name": "Trần Thu Trang",
    "pen": "Trần Thu Trang",
    "email": "tranthutrang@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-trinhtuanhung",
    "name": "Trịnh Tuấn Hùng",
    "pen": "Trịnh Tuấn Hùng",
    "email": "trinhtuanhung@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-caongocanh",
    "name": "Cao Ngọc Ánh",
    "pen": "Cao Ngọc Ánh",
    "email": "caongocanh@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-vichile",
    "name": "Vi Chi Lê",
    "pen": "Vi Chi Lê",
    "email": "vichile@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-phamhavi",
    "name": "Phạm Hà Vi",
    "pen": "Phạm Hà Vi",
    "email": "phamhavi@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-hoangkhanhlinh",
    "name": "Hoàng Khánh Linh",
    "pen": "Hoàng Khánh Linh",
    "email": "hoangkhanhlinh@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-nguyenducvan",
    "name": "Nguyễn Đức Văn",
    "pen": "Nguyễn Đức Văn",
    "email": "nguyenducvan@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-lephuonganh",
    "name": "Lê Phương Anh",
    "pen": "Lê Phương Anh",
    "email": "lephuonganh@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-laithuyduong",
    "name": "Lại Thùy Dương",
    "pen": "Lại Thùy Dương",
    "email": "laithuyduong@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-vuhoaithuong",
    "name": "Vũ Hoài Thương",
    "pen": "Vũ Hoài Thương",
    "email": "vuhoaithuong@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-luanhduc",
    "name": "Lự Anh Đức",
    "pen": "Lự Anh Đức",
    "email": "luanhduc@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-giangthikhanhly",
    "name": "Giàng Thị Khánh Ly",
    "pen": "Giàng Thị Khánh Ly",
    "email": "giangthikhanhly@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-nguyenngocvanha",
    "name": "Nguyễn Ngọc Vân Hà",
    "pen": "Nguyễn Ngọc Vân Hà",
    "email": "nguyenngocvanha@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-hoangquoccuong",
    "name": "Hoàng Quốc Cường",
    "pen": "Hoàng Quốc Cường",
    "email": "hoangquoccuong@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-tranhalinh",
    "name": "Trần Hà Linh",
    "pen": "Trần Hà Linh",
    "email": "tranhalinh@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-vungocdiep",
    "name": "Vũ Ngọc Diệp",
    "pen": "Vũ Ngọc Diệp",
    "email": "vungocdiep@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-lehoangthien",
    "name": "Lê Hoàng Thiện",
    "pen": "Lê Hoàng Thiện",
    "email": "lehoangthien@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-nguyenson",
    "name": "Nguyễn Sơn",
    "pen": "Nguyễn Sơn",
    "email": "nguyenson@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-vuhoangduy",
    "name": "Vũ Hoàng Duy",
    "pen": "Vũ Hoàng Duy",
    "email": "vuhoangduy@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-hoangthuhuong",
    "name": "Hoàng Thu Hương",
    "pen": "Hoàng Thu Hương",
    "email": "hoangthuhuong@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-hoangthinhuong",
    "name": "Hoàng Thị Nhường",
    "pen": "Hoàng Thị Nhường",
    "email": "hoangthinhuong@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-lungphambaongoc",
    "name": "Lùng Phạm Bảo Ngọc",
    "pen": "Lùng Phạm Bảo Ngọc",
    "email": "lungphambaongoc@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-luthiquynhnhu",
    "name": "Lù Thị Quỳnh Như",
    "pen": "Lù Thị Quỳnh Như",
    "email": "luthiquynhnhu@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-nguyenhoangtu",
    "name": "Nguyễn Hoàng Tú",
    "pen": "Nguyễn Hoàng Tú",
    "email": "nguyenhoangtu@11a1.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Cộng tác viên văn học lớp 11A1 — Trường PTDTNT THPT Lào Cai."
  },
  {
    "id": "u-vangthitang",
    "name": "Vàng Thị Tàng",
    "pen": "Vàng Thị Tàng",
    "email": "vangthitang@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh lớp 12C1, Trường PT Dân tộc Nội trú THPT Lào Cai."
  },
  {
    "id": "u-luubichly",
    "name": "Lưu Bích Ly",
    "pen": "Lưu Bích Ly",
    "email": "luubichly@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh lớp 12C1, Trường PT Dân tộc Nội trú THPT Lào Cai."
  },
  {
    "id": "u-nguyenquynhdiep",
    "name": "Nguyễn Quỳnh Diệp",
    "pen": "Nguyễn Quỳnh Diệp",
    "email": "nguyenquynhdiep@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh lớp 10C1, Trường PT Dân tộc Nội trú THPT Lào Cai."
  },
  {
    "id": "u-nguyenlinhdan",
    "name": "Nguyễn Linh Đan",
    "pen": "Nguyễn Linh Đan",
    "email": "nguyenlinhdan@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh lớp 10C2, Trường PT Dân tộc Nội trú THPT Lào Cai."
  },
  {
    "id": "u-giangthiva",
    "name": "Giàng Thị Vá",
    "pen": "Giàng Thị Vá",
    "email": "giangthiva@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh lớp 11C1, Trường PT Dân tộc Nội trú THPT Lào Cai."
  },
  {
    "id": "u-hangthimai",
    "name": "Hạng Thị Mai",
    "pen": "Hạng Thị Mai",
    "email": "hangthimai@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh lớp 11C2, Trường PT Dân tộc Nội trú THPT Lào Cai."
  },
  {
    "id": "u-halinhngoc",
    "name": "Hà Linh Ngọc",
    "pen": "Hà Linh Ngọc",
    "email": "halinhngoc@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh lớp 10C1, Trường PT Dân tộc Nội trú THPT Lào Cai."
  },
  {
    "id": "u-nguyenthiphuclinh",
    "name": "Nguyễn Thị Phúc Linh",
    "pen": "Nguyễn Thị Phúc Linh",
    "email": "nguyenthiphuclinh@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh lớp 10C2, Trường PT Dân tộc Nội trú THPT Lào Cai."
  },
  {
    "id": "u-sungthiminhthu",
    "name": "Sủng Thị Minh Thư",
    "pen": "Sủng Thị Minh Thư",
    "email": "sungthiminhthu@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh lớp 10A3, Trường PT Dân tộc Nội trú THPT Lào Cai."
  },
  {
    "id": "u-lythiphiyen",
    "name": "Lý Thị Phi Yến",
    "pen": "Lý Thị Phi Yến",
    "email": "lythiphiyen@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh lớp 11C1, Trường PT Dân tộc Nội trú THPT Lào Cai."
  },
  {
    "id": "u-hoangthikimsieu",
    "name": "Hoàng Thị Kim Siếu",
    "pen": "Hoàng Thị Kim Siếu",
    "email": "hoangthikimsieu@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh lớp 10C1, Trường PT Dân tộc Nội trú THPT Lào Cai."
  },
  {
    "id": "u-trangthipa",
    "name": "Tráng Thị Pà",
    "pen": "Tráng Thị Pà",
    "email": "trangthipa@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh lớp 10C1, Trường PT Dân tộc Nội trú THPT Lào Cai."
  },
  {
    "id": "u-lauthisinh",
    "name": "Lầu Thị Sinh",
    "pen": "Lầu Thị Sinh",
    "email": "lauthisinh@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh lớp 12C1, Trường PT Dân tộc Nội trú THPT Lào Cai."
  },
  {
    "id": "u-vangphuongthao",
    "name": "Vàng Phương Thảo",
    "pen": "Vàng Phương Thảo",
    "email": "vangphuongthao@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh Trường PT Dân tộc Nội trú THPT Lào Cai."
  },
  {
    "id": "u-nguyenthuhuyen",
    "name": "Nguyễn Thu Huyền",
    "pen": "Nguyễn Thu Huyền",
    "email": "nguyenthuhuyen@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh lớp 10C1, Trường PT Dân tộc Nội trú THPT Lào Cai."
  },
  {
    "id": "u-sungthikieutrang",
    "name": "Sùng Thị Kiều Trang",
    "pen": "Sùng Thị Kiều Trang",
    "email": "sungthikieutrang@dtnt.hocsinh.vn",
    "pass": "gacsach",
    "role": "author",
    "bio": "Học sinh lớp 10C2, Trường PT Dân tộc Nội trú THPT Lào Cai."
  }
];

const SEED_BOOKS = [
  {
    "id": "bk-bua-com-doi-cho",
    "slug": "bua-com-doi-cho",
    "title": "Bữa Cơm Đợi Chờ",
    "genre": "Truyện ngắn",
    "authorId": "u-vichile",
    "coverTemplate": "phuong-do",
    "coverImage": "",
    "effect": "rainbow",
    "hearts": 44,
    "status": "published",
    "createdAt": "2026-12-26",
    "reviewNote": "",
    "synopsis": "Tôi về nhà vào một buổi chiều cuối tháng mười. Xe khách thả tôi xuống đầu ngõ rồi đi tiếp, để lại một đám bụi mỏng. Tôi kéo chiếc vali cũ qua con đường quen thuộc. Hai bên vẫn là những bức tường thấp…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Tôi về nhà vào một buổi chiều cuối tháng mười."
      },
      {
        "type": "para",
        "text": "Xe khách thả tôi xuống đầu ngõ rồi đi tiếp, để lại một đám bụi mỏng. Tôi kéo chiếc vali cũ qua con đường quen thuộc. Hai bên vẫn là những bức tường thấp, những giàn hoa giấy, cây xoài nhà bác Tư nghiêng sang tận bên này."
      },
      {
        "type": "para",
        "text": "Mọi thứ gần như không thay đổi."
      },
      {
        "type": "para",
        "text": "Chỉ có tôi là đã ở xa ba tháng."
      },
      {
        "type": "para",
        "text": "Cánh cổng nhà vẫn kêu ken két khi tôi đẩy vào."
      },
      {
        "type": "para",
        "text": "Mẹ đang quét sân."
      },
      {
        "type": "para",
        "text": "Bà không chạy ra đón. Chỉ ngẩng lên nhìn tôi một lúc rồi dựng cây chổi vào góc tường."
      },
      {
        "type": "para",
        "text": "Tôi xách vali vào nhà."
      },
      {
        "type": "para",
        "text": "Trên bàn đã có một nồi cơm điện đang bật giữ ấm."
      },
      {
        "type": "para",
        "text": "Mẹ bảo tôi rửa mặt rồi ăn cơm."
      },
      {
        "type": "para",
        "text": "Tôi mở nắp nồi."
      },
      {
        "type": "para",
        "text": "Cơm vẫn còn nóng."
      },
      {
        "type": "para",
        "text": "Tôi chợt nhớ ra một điều: mẹ vẫn luôn nấu cơm trước khi tôi về, dù chẳng bao giờ biết chính xác tôi sẽ về lúc nào."
      },
      {
        "type": "para",
        "text": "Ba tháng ở thành phố, tôi đã quen với những bữa ăn không có giờ giấc. Khi thì một hộp cơm mua vội, khi thì ổ bánh mì ăn trên đường, có hôm mười một giờ đêm mới nhớ ra mình chưa ăn tối."
      },
      {
        "type": "para",
        "text": "Ở đó, chẳng ai chờ tôi về để dọn cơm."
      },
      {
        "type": "para",
        "text": "Tôi ngồi xuống."
      },
      {
        "type": "para",
        "text": "Mẹ đặt trước mặt tôi một bát canh rau."
      },
      {
        "type": "para",
        "text": "Tôi ăn miếng đầu tiên."
      },
      {
        "type": "para",
        "text": "Vị canh nhạt."
      },
      {
        "type": "para",
        "text": "Tôi định thêm nước mắm, nhưng nhìn sang mẹ, lại thôi."
      },
      {
        "type": "para",
        "text": "Bữa cơm chỉ có hai người."
      },
      {
        "type": "para",
        "text": "Cái ghế đối diện bỏ trống."
      },
      {
        "type": "para",
        "text": "Tôi không hiểu vì sao mình cứ nhìn nó."
      },
      {
        "type": "para",
        "text": "Ngày bé, đó là chỗ bố ngồi."
      },
      {
        "type": "para",
        "text": "Sau khi bố mất, mẹ vẫn để nguyên chiếc ghế ấy. Có lần tôi bảo mẹ cất đi cho rộng, mẹ chỉ im lặng."
      },
      {
        "type": "para",
        "text": "Bây giờ, chiếc ghế đã có một lớp bụi rất mỏng ở chân."
      },
      {
        "type": "para",
        "text": "Tôi đưa tay lau."
      },
      {
        "type": "para",
        "text": "Một vệt sáng hiện ra trên nền gỗ."
      },
      {
        "type": "para",
        "text": "Mẹ nhìn thấy nhưng không nói gì."
      },
      {
        "type": "para",
        "text": "Buổi tối, tôi lấy quần áo trong vali ra."
      },
      {
        "type": "para",
        "text": "Chiếc tủ vẫn còn một ngăn trống dành cho tôi."
      },
      {
        "type": "para",
        "text": "Tôi mở ngăn kéo bàn học."
      },
      {
        "type": "para",
        "text": "Mấy quyển vở cũ vẫn nằm nguyên ở đó. Một chiếc bút bi hết mực. Một tấm ảnh chụp cả nhà từ nhiều năm trước."
      },
      {
        "type": "para",
        "text": "Tôi cầm tấm ảnh lên."
      },
      {
        "type": "para",
        "text": "Trong ảnh, bố đang cười. Mẹ đứng cạnh. Tôi lúc ấy còn bé, hai tay ôm quả bóng trước ngực."
      },
      {
        "type": "para",
        "text": "Tôi không nhớ lần cuối cùng cả nhà chụp ảnh là khi nào."
      },
      {
        "type": "para",
        "text": "Đặt tấm ảnh xuống, tôi nhìn thấy một phong thư dưới đáy ngăn kéo."
      },
      {
        "type": "para",
        "text": "Trên phong thư là tên tôi."
      },
      {
        "type": "para",
        "text": "Tôi mở ra."
      },
      {
        "type": "para",
        "text": "Bên trong chỉ có một tờ giấy ngắn."
      },
      {
        "type": "para",
        "text": "“Nếu con về mà mẹ chưa ở nhà thì cơm mẹ để trong nồi. Cá kho ở ngăn dưới. Nhớ ăn.”"
      },
      {
        "type": "para",
        "text": "Không có ngày tháng."
      },
      {
        "type": "para",
        "text": "Không có chữ kí."
      },
      {
        "type": "para",
        "text": "Chữ của mẹ."
      },
      {
        "type": "para",
        "text": "Tôi đọc lại lần thứ hai."
      },
      {
        "type": "para",
        "text": "Rồi gấp tờ giấy lại."
      },
      {
        "type": "para",
        "text": "Tôi không biết mẹ viết nó từ bao giờ."
      },
      {
        "type": "para",
        "text": "Có thể đã rất lâu."
      },
      {
        "type": "para",
        "text": "Tôi đặt lá thư vào đúng chỗ cũ."
      },
      {
        "type": "para",
        "text": "Sáng hôm sau, tôi thức dậy vì tiếng mưa."
      },
      {
        "type": "para",
        "text": "Mưa đầu mùa đập lộp bộp lên mái tôn."
      },
      {
        "type": "para",
        "text": "Mẹ vẫn chưa dậy."
      },
      {
        "type": "para",
        "text": "Tôi đi ngang qua phòng, thấy bà nằm quay mặt vào tường."
      },
      {
        "type": "para",
        "text": "Tôi định gọi, nhưng nhìn thấy bàn tay bà đặt ngoài chăn."
      },
      {
        "type": "para",
        "text": "Những ngón tay gầy hơn tôi nhớ."
      },
      {
        "type": "para",
        "text": "Tôi đứng một lúc rồi đi xuống bếp."
      },
      {
        "type": "para",
        "text": "Trên bàn có một rổ rau đã nhặt."
      },
      {
        "type": "para",
        "text": "Bên cạnh là con cá."
      },
      {
        "type": "para",
        "text": "Tôi tự nhiên muốn làm cơm."
      },
      {
        "type": "para",
        "text": "Không phải vì mẹ bảo."
      },
      {
        "type": "para",
        "text": "Chỉ là sau ba tháng ở ngoài, lần đầu tiên tôi thấy mình muốn nấu một bữa cơm cho người đang ở trong căn nhà này."
      },
      {
        "type": "para",
        "text": "Tôi bật bếp."
      },
      {
        "type": "para",
        "text": "Dầu nóng quá, giọt nước từ miếng cá rơi xuống làm chảo bắn tung tóe."
      },
      {
        "type": "para",
        "text": "Tôi giật mình lùi lại."
      },
      {
        "type": "para",
        "text": "Một vệt dầu nhỏ rơi lên mu bàn tay."
      },
      {
        "type": "para",
        "text": "Rát."
      },
      {
        "type": "para",
        "text": "Tôi cắn môi, tắt bếp."
      },
      {
        "type": "para",
        "text": "Mẹ nghe tiếng động nên đi xuống."
      },
      {
        "type": "para",
        "text": "Bà nhìn tay tôi, rồi nhìn con cá chưa chiên."
      },
      {
        "type": "para",
        "text": "Không nói gì, mẹ lấy khăn lạnh đưa cho tôi."
      },
      {
        "type": "para",
        "text": "Sau đó bà tự làm nốt."
      },
      {
        "type": "para",
        "text": "Tôi đứng bên cạnh."
      },
      {
        "type": "para",
        "text": "Lần đầu tiên tôi để ý mẹ làm mọi việc chậm hơn trước."
      },
      {
        "type": "para",
        "text": "Rửa rau chậm."
      },
      {
        "type": "para",
        "text": "Cắt cá chậm."
      },
      {
        "type": "para",
        "text": "Nhấc nồi cũng phải chống tay vào thành bếp."
      },
      {
        "type": "para",
        "text": "Tôi muốn hỏi mẹ có đau ở đâu không."
      },
      {
        "type": "para",
        "text": "Nhưng câu hỏi cứ mắc lại."
      },
      {
        "type": "para",
        "text": "Tôi bỗng thấy mình đã đi xa đến mức không còn biết phải hỏi mẹ những điều đơn giản nhất."
      },
      {
        "type": "para",
        "text": "Trưa hôm ấy, cơm đang ăn dở thì điện mất."
      },
      {
        "type": "para",
        "text": "Căn nhà tối đi."
      },
      {
        "type": "para",
        "text": "Mẹ mở cửa sổ."
      },
      {
        "type": "para",
        "text": "Ánh sáng ngoài trời tràn vào, rơi lên mâm cơm."
      },
      {
        "type": "para",
        "text": "Không có tiếng tivi."
      },
      {
        "type": "para",
        "text": "Không có tiếng quạt."
      },
      {
        "type": "para",
        "text": "Không ai nói gì."
      },
      {
        "type": "para",
        "text": "Tôi nghe rõ tiếng mưa ngoài hiên."
      },
      {
        "type": "para",
        "text": "Rồi một giọt nước từ mái nhà rơi xuống chiếc thau đặt ở góc bếp."
      },
      {
        "type": "para",
        "text": "Tách."
      },
      {
        "type": "para",
        "text": "Một lúc sau lại:"
      },
      {
        "type": "para",
        "text": "Tách."
      },
      {
        "type": "para",
        "text": "Tôi nhìn lên."
      },
      {
        "type": "para",
        "text": "Mái nhà dột."
      },
      {
        "type": "para",
        "text": "Tôi hỏi mẹ từ bao giờ."
      },
      {
        "type": "para",
        "text": "Mẹ bảo đã lâu."
      },
      {
        "type": "para",
        "text": "Tôi thấy khó chịu."
      },
      {
        "type": "para",
        "text": "Không hiểu sao một chuyện nhỏ như vậy lại khiến tôi bực."
      },
      {
        "type": "para",
        "text": "Ba tháng."
      },
      {
        "type": "para",
        "text": "Chỉ ba tháng thôi mà."
      },
      {
        "type": "para",
        "text": "Mái nhà đã dột."
      },
      {
        "type": "para",
        "text": "Mẹ đã gầy đi."
      },
      {
        "type": "para",
        "text": "Tóc đã bạc thêm."
      },
      {
        "type": "para",
        "text": "Cái ghế của bố phủ bụi."
      },
      {
        "type": "para",
        "text": "Còn tôi thì chẳng biết gì."
      },
      {
        "type": "para",
        "text": "Tôi đặt bát xuống."
      },
      {
        "type": "para",
        "text": "Lần đầu tiên trong ba tháng, tôi thấy khoảng cách từ thành phố về nhà không phải là mấy trăm cây số."
      },
      {
        "type": "para",
        "text": "Nó nằm trong chính những chuyện nhỏ mà tôi đã bỏ lỡ."
      },
      {
        "type": "para",
        "text": "Chiều hôm đó, tôi leo lên mái cùng bác thợ sửa nhà."
      },
      {
        "type": "para",
        "text": "Mẹ đứng dưới sân."
      },
      {
        "type": "para",
        "text": "Tôi thay mấy viên ngói vỡ."
      },
      {
        "type": "para",
        "text": "Một viên ngói trượt khỏi tay, rơi xuống sân."
      },
      {
        "type": "para",
        "text": "Choang."
      },
      {
        "type": "para",
        "text": "Mẹ giật mình."
      },
      {
        "type": "para",
        "text": "Tôi nhìn xuống."
      },
      {
        "type": "para",
        "text": "Bà vẫn đứng đó."
      },
      {
        "type": "para",
        "text": "Tôi bỗng nhớ ngày bé mình từng trèo lên mái nhà bắt con mèo mắc kẹt. Mẹ cũng đứng dưới sân như thế, vừa lo vừa cáu."
      },
      {
        "type": "para",
        "text": "Ngày ấy, tôi nghĩ mẹ sẽ luôn đứng ở đó."
      },
      {
        "type": "para",
        "text": "Bây giờ, lần đầu tiên tôi hiểu: chẳng có ai đứng ở một chỗ mãi mãi."
      },
      {
        "type": "para",
        "text": "Tối đến, tôi nấu cơm."
      },
      {
        "type": "para",
        "text": "Cơm hơi nhão."
      },
      {
        "type": "para",
        "text": "Canh hơi mặn."
      },
      {
        "type": "para",
        "text": "Cá kho cháy cạnh."
      },
      {
        "type": "para",
        "text": "Mẹ ăn rất chậm."
      },
      {
        "type": "para",
        "text": "Tôi ngồi đối diện."
      },
      {
        "type": "para",
        "text": "Chiếc ghế trống bên cạnh vẫn ở đó."
      },
      {
        "type": "para",
        "text": "Tôi nhìn nó."
      },
      {
        "type": "para",
        "text": "Rồi nhìn mẹ."
      },
      {
        "type": "para",
        "text": "Bỗng nhiên tôi kéo chiếc ghế ấy ra, lau sạch bụi và đặt sát vào bàn."
      },
      {
        "type": "para",
        "text": "Mẹ nhìn tôi."
      },
      {
        "type": "para",
        "text": "Tôi không giải thích."
      },
      {
        "type": "para",
        "text": "Mẹ cũng không hỏi."
      },
      {
        "type": "para",
        "text": "Bữa cơm tiếp tục."
      },
      {
        "type": "para",
        "text": "Ngoài trời, mưa đã tạnh."
      },
      {
        "type": "para",
        "text": "Một lúc sau, mẹ gắp cho tôi miếng cá."
      },
      {
        "type": "para",
        "text": "Tôi không từ chối."
      },
      {
        "type": "para",
        "text": "Tôi ở nhà thêm hai ngày."
      },
      {
        "type": "para",
        "text": "Ngày thứ ba, tôi phải trở lại thành phố."
      },
      {
        "type": "para",
        "text": "Mẹ dậy từ rất sớm."
      },
      {
        "type": "para",
        "text": "Khi tôi kéo vali ra cổng, trời còn chưa sáng hẳn."
      },
      {
        "type": "para",
        "text": "Mẹ đưa cho tôi một túi đồ ăn."
      },
      {
        "type": "para",
        "text": "Tôi nhận lấy."
      },
      {
        "type": "para",
        "text": "Lần này, tôi không nói rằng mình có thể tự mua."
      },
      {
        "type": "para",
        "text": "Tôi cũng không bảo mẹ đừng chuẩn bị nhiều."
      },
      {
        "type": "para",
        "text": "Tôi chỉ cầm lấy."
      },
      {
        "type": "para",
        "text": "Ra đến đầu ngõ, tôi quay lại."
      },
      {
        "type": "para",
        "text": "Mẹ vẫn đứng ở cổng."
      },
      {
        "type": "para",
        "text": "Cánh cổng màu xanh."
      },
      {
        "type": "para",
        "text": "Mái nhà vừa sửa."
      },
      {
        "type": "para",
        "text": "Cây chổi dựng bên tường."
      },
      {
        "type": "para",
        "text": "Tất cả đều nhỏ bé."
      },
      {
        "type": "para",
        "text": "Tôi bỗng nhớ căn phòng trọ ở thành phố, nơi tôi đã từng nghĩ mình có mọi thứ mình cần."
      },
      {
        "type": "para",
        "text": "Một chiếc giường."
      },
      {
        "type": "para",
        "text": "Một cái bàn."
      },
      {
        "type": "para",
        "text": "Một chiếc điện thoại."
      },
      {
        "type": "para",
        "text": "Một công việc."
      },
      {
        "type": "para",
        "text": "Chỉ thiếu một người chờ mình về ăn cơm."
      },
      {
        "type": "para",
        "text": "Tôi quay người đi tiếp."
      },
      {
        "type": "para",
        "text": "Trong túi là mấy quả cam mẹ đưa."
      },
      {
        "type": "para",
        "text": "Đi được một đoạn, tôi lấy điện thoại ra."
      },
      {
        "type": "para",
        "text": "Màn hình hiện lên tên mẹ."
      },
      {
        "type": "para",
        "text": "Tôi chưa gọi."
      },
      {
        "type": "para",
        "text": "Nhưng mẹ đã nhắn:"
      },
      {
        "type": "para",
        "text": "“Đến nơi thì báo mẹ.”"
      },
      {
        "type": "para",
        "text": "Tôi nhìn dòng chữ rất lâu."
      },
      {
        "type": "para",
        "text": "Rồi nhắn lại:"
      },
      {
        "type": "para",
        "text": "“Vâng. Tối con gọi.”"
      },
      {
        "type": "para",
        "text": "Lần này, tôi không biết mình có giữ được lời hứa ấy suốt đời hay không."
      },
      {
        "type": "para",
        "text": "Nhưng tôi biết tối nay mình sẽ gọi."
      },
      {
        "type": "para",
        "text": "Và lần sau khi về nhà, tôi sẽ không đợi mẹ nấu cơm xong mới bước vào bếp."
      }
    ]
  },
  {
    "id": "bk-bo-anh-dep-nhat",
    "slug": "bo-anh-dep-nhat",
    "title": "Bộ ảnh đẹp nhất",
    "genre": "Truyện ngắn",
    "synopsis": "Lâm sinh ra ở Lào Cai- một tỉnh thuộc miền núi phía Bắc của Việt Nam, nhưng càng lớn, anh lại càng cảm thấy cái tên ấy mờ nhạt trong tâm trí, như thuộc về một ai khác. Nó…",
    "coverTemplate": "hong-dao",
    "coverImage": "",
    "effect": "petals",
    "hearts": 67,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-luubichly",
    "createdAt": "2026-12-25",
    "blocks": [
      {
        "type": "heading",
        "text": "Bộ ảnh đẹp nhất"
      },
      {
        "type": "dropcap",
        "text": "Lâm sinh ra ở Lào Cai- một tỉnh thuộc miền núi phía Bắc của Việt Nam, nhưng càng lớn, anh lại càng cảm thấy cái tên ấy mờ nhạt trong tâm trí, như thuộc về một ai khác. Nó chỉ còn là một dòng chữ điền cho đủ vào những tờ khai, vài hình ảnh vụn vặt: bùn đất đỏ quạch sau mưa, tiếng khèn rơi xuống như tro tàn trong đêm lạnh, và bàn tay chai của bố khi dắt anh qua những bậc đá trơn. Tất cả nhạt dần khi gia đình chuyển xuống Hà Nội, nơi đường xá đông đúc, hiện đại và những dãy nhà cao tầng giấu đi mọi ký ức về miền núi. Phố thị nhiều ánh đèn quá, mà ký ức thì vốn nhút nhát cứ thế bị ánh sáng làm cho co lại."
      },
      {
        "type": "para",
        "text": "Năm cuối đại học, Lâm nhận đề tài ảnh báo chí về một vùng đất xinh đẹp đang trong quá trình phát triển. Hầu như không suy nghĩ, anh chọn Đà Lạt, một nơi mà chỉ cần đưa máy lên là có ảnh đẹp, nơi an toàn, dễ chịu, không thể thất bại. Nhưng rồi Khá, người bạn thân của anh từ khi chuyển ra Hà Nội, người có cái nhìn sắc sảo đến mức đôi khi làm Lâm cảm thấy khó chịu chỉ khẽ nhíu mày: \"Đà Lạt là nơi ai cũng từng thấy, từng nghe qua, như thế chẳng phải thiếu tính mới mẻ à. Sao cậu không về Lào Cai, nơi mà cậu đã được sinh ra? Không phải chỉ là để chụp mà còn để xem nó giờ đã thay đổi ra sao, khác với trong trí nhớ cũ của cậu bao nhiêu thôi.\" Lâm chỉ cười, ai mà biết được chứ, nhưng câu nói ấy như viên sỏi rơi xuống mặt hồ, tạo những vòng sóng lặng mà sâu. Đêm đó, anh không ngủ được. Lần đầu tiên sau nhiều năm, anh tự hỏi: quê hương mình… bây giờ ra sao?"
      },
      {
        "type": "para",
        "text": "Chiều muộn, Lâm bắt chuyến xe đi Lào Cai. Khi bước xuống bến, luồng khí lạnh vùng cao vào tháng Mười Hai khiến anh rùng mình. Nhưng sự ngỡ ngàng đến ngay sau đó: Lào Cai đã biến đổi đến mức anh tưởng như lạc vào một thành phố khác. Những tòa nhà kính sáng lấp lóa, đại lộ rộng mở, quán xá hiện đại nối nhau chạy dài. Lâm đứng chôn chân tại chỗ, dù bên ngoài anh vẫn đang im lặng nhưng trong lòng đã cuộn trào một làn sóng lớn, cảm giác như ký ức tuổi thơ trong anh bị ai đó lén thay bằng một bức ảnh hoàn toàn mới. Tầm nhìn xung quanh anh như mờ đi, nhiều hơn sự kinh ngạc là sự hứng thú chưa từng thấy. Anh bật máy, và lần đầu tiên sau một khảng thời gian dài bí ý tưởng, anh chụp bằng cảm xúc thật."
      },
      {
        "type": "para",
        "text": "Thế rồi khi anh rẽ vào con ngõ dẫn tới khu chợ Cốc Lếu, một hơi ấm bất ngờ chạm vào lòng. Những gian hàng gỗ, thổ cẩm phấp phới trong gió, nhìn về phía xa xa là dăm ba hàng hoa quả, đặc sản như bánh chưng gù, bánh gai, bánh khảo... và cả cốm nữa. Tiếng mấy cô, mấy bác gọi hàng sang sảng sao mà thân thuộc, Lâm cảm giác một phần ký ức đã mất đi nay đã dần tìm đường mà trở lại. Tất cả khiến anh nhận ra: giữa thay đổi, vẫn có những thứ không chịu lùi lại. Vẫn có một Lào Cai cũ nhưng không hề cũ, mềm mại, bền bỉ, âm thầm giữ lấy phần hồn của mình trong quá trình phát triển. Và dường như có thứ gì đấy trong anh đã nhen nhóm và nổi lên một tầng nhỏ, nó khiến anh hào hứng giơ máy ra chụp lia lịa."
      },
      {
        "type": "para",
        "text": "Buổi chiều, anh được một nhóm thanh niên Dao đỏ mời vào homestay. Họ không chỉ nói tiếng phổ thông rất \" sõi\" mà trình độ nói tiếng Anh cũng rất trôi chảy. Họ cười giòn và hồ hởi kể về dự án du lịch cộng đồng mà họ đang xây dựng: \"Ngày trước tụi em bỏ làng, bỏ bản đi làm thuê ở mấy khu công nghiệp ở Bắc Ninh đây. Giờ thì không. Bố em bảo quê hương giờ đang phát triển lắm, mình phải về cùng xây dựng nó chứ.\" Lâm chụp họ giữa ánh nắng xiên qua mái hiên; trong mắt họ, anh thấy niềm tin vào mãnh liệt vào tương lai. Điều đó khiến nhận thức của anh lần nữa được đổi mới."
      },
      {
        "type": "para",
        "text": "Hôm sau, Lâm thức dậy với sự khoan khoái, anh đã không chờ nổi mà muốn lao ra ngoài ngay. Không khí ở đây thật trong lành biết bao, không như trên Hà Nội đông đúc đến nghẹt thở. Phải chăng cứ ở mãi như này thì còn gì bằng. Nhưng không, chỉ còn hôm nay nữa thôi, mai anh lại phải trở về trường rồi. Nào, hãy để anh dùng quãng thời gian còn lại để hết mình với mảnh đất này đây."
      },
      {
        "type": "para",
        "text": "Anh đi đến Y Tý - mảnh đất nổi tiếng với những nét đẹp truyền thống đậm đà bản sắc dân tộc. Tại đây Lâm gặp một người thiếu nữ mặc trang phục Hmông có vô số hoa văn cầu kì và phức tạp ấy mà lại vô cùng hài hoà với người mặc lên nó. Cô có đôi mắt trong đến lạ, nhìn vào ấy, trong lòng anh giật mình thốt lên: \" Đây rồi! Chính là đây\". Thứ nghệ thuật mang nét mộc mạc khiến anh khó lòng rời mắt nổi. Lâm nhanh chóng tiến lên phía trước"
      },
      {
        "type": "para",
        "text": "\" Em ơi, em có thể làm mẫu ảnh cho anh được chứ?\""
      },
      {
        "type": "para",
        "text": "\" Dạ? Em á?\" Vẻ mặt cô tràn ngập sự kinh ngạc nhưng rất nhanh biểu cảm trên khuôn mặt đã thay thế bằng một nụ cười tươi.\" Dạ được ạ!\""
      },
      {
        "type": "para",
        "text": "Ánh nắng vàng chiếu rọi trên đỉnh đầu, từ dâu tới một vài cơn gió nhẹ lặng lẽ lay động mái tóc em. Tất cả đều tạo nên một khung cảnh tuyệt đẹp, chưa bao giờ Lâm thấy cảm hứng trong mình dâng trào bất tận như khi anh về với quê hương Lào Cai này."
      },
      {
        "type": "para",
        "text": "Đêm cuối, anh nghỉ lại ở một nhà tốt bụng, giữa cái lạnh thấu xương anh cùng gia đình ấy ngồi quây bên đống lửa, bên dưới lớp than đỏ rực là những tầng tro đang bao lấy mấy củ khoai. Họ nói về đủ thứ chuyện, thật mới mẻ và độc đáo làm sao, điều đó khiến anh cười không ngớt. Không những thế, anh còn được trải nghiệm cảm giác rùng rợn và sợ hãi khi nghe họ kể về chuyện ma của dân tộc. \"Tất cả đều vô cùng đáng giá\" đó là suy nghĩ của anh trong chuyến thăm lần này. Đêm nay, Lâm trằn trọc không sao chợp mắt nổi, lần đầu tiên anh thấy quyết định của mình bị lung lay. Những hình ảnh của mảnh đất, khung cảnh và con người của Lào Cai cứ thi nhau hiện ra trước mắt anh. Như có một giọng nói trong lòng nhắc anh đừng bao giờ quên đi cội nguồn của mình."
      },
      {
        "type": "para",
        "text": "Sáng hôm sau, dù có mang trong mình sự tiếc nuối vô hạn, Lâm vẫn phải lên đường. Bầu trời như rộng hơn. Anh mang theo vài món đặc sản trong ba lô định bụng sẽ chia sẻ cho những bạn trên đó để họ cùng biết thêm về đặc sắc vùng cao, không nặng, nhưng khiến anh thấy mình có gốc, có rễ. Và có một nơi anh nhớ đủ nhiều để giữ lại một chút gì đó cho riêng mình."
      },
      {
        "type": "para",
        "text": "Bộ ảnh của Lâm hoàn thành với tên gọi: \"Giữa những tầng mây quê nhà.\" Trong buổi triển lãm, khi những bức ảnh về Lào Cai của anh được trưng lên, cả khán phòng tràn ngập tiếng tán thưởng. Thầy hướng dẫn chỉ nói một câu:"
      },
      {
        "type": "para",
        "text": "- \"Rất tốt! Em không chỉ ghi lại sự phát triển, em đã chụp được chính mình.\""
      },
      {
        "type": "para",
        "text": "- \"Thầy ơi, em quyết định sau khi tốt nghiệp sẽ quay trở về Lào Cai ạ.\""
      },
      {
        "type": "para",
        "text": "Thầy vỗ vai anh, mỉm cười: \"Được rồi, thầy tôn trọng quyết định của em.\" Dù phía trước còn nhiều hành trình, Lâm biết rằng ở cuối mỗi đoạn đường, khi ngẩng đầu nhìn những tầng mây, anh sẽ nhớ về nơi bắt đầu. Một vùng đất đã chứng kiến anh được sinh ra, đợi anh đủ trưởng thành để trở lại."
      }
    ]
  },
  {
    "id": "bk-van-doi",
    "slug": "van-doi",
    "title": "Vẫn đợi",
    "genre": "Truyện ngắn",
    "authorId": "u-vuhoaithuong",
    "coverTemplate": "xanh-ngoc",
    "coverImage": "",
    "effect": "petals",
    "hearts": 28,
    "status": "published",
    "createdAt": "2026-12-25",
    "reviewNote": "",
    "synopsis": "“Nếu câu nói ‘anh yêu em’ biến mất khỏi thế giới này, anh sẽ bày tỏ tình yêu như thế nào?” “Anh sẽ gọi tên em.”",
    "blocks": [
      {
        "type": "para",
        "text": "“Nếu câu nói ‘anh yêu em’ biến mất khỏi thế giới này, anh sẽ bày tỏ tình yêu như thế nào?”"
      },
      {
        "type": "para",
        "text": "“Anh sẽ gọi tên em.”"
      },
      {
        "type": "para",
        "text": "Năm mười sáu tuổi, cái tuổi mà một ánh mắt cũng đủ gọi tên một người trong tim, và một lời hứa ngây ngô cũng có thể theo ta đến tận những năm tháng sau này."
      },
      {
        "type": "para",
        "text": "Hôm ấy trời mưa."
      },
      {
        "type": "para",
        "text": "Tôi trú dưới mái hiên của một hiệu sách cũ trên con phố nhỏ gần bờ sông. Mưa cuối chiều không lớn, nhưng đủ dai dẳng để những người đang đi trên đường phải tìm chỗ trú. Tôi vốn không định vào hiệu sách. Chỉ là chiếc xe buýt vừa chạy qua, để lại một vũng nước bẩn trên vỉa hè, còn tôi thì chẳng có ô. Tôi đứng nép vào một bên, ôm chiếc túi trước ngực, chờ mưa ngớt."
      },
      {
        "type": "para",
        "text": "Rồi Mạnh Tiến xuất hiện."
      },
      {
        "type": "para",
        "text": "Cậu cũng trú mưa dưới mái hiên ấy, trên tay cầm một quyển sách. Hai chúng tôi đứng cách nhau chưa đến một mét, nhưng chẳng ai nhận ra ai ngay lập tức. Cho đến khi Tiến quay sang."
      },
      {
        "type": "para",
        "text": "- “Hương?”"
      },
      {
        "type": "para",
        "text": "Tôi nhìn cậu."
      },
      {
        "type": "para",
        "text": "- “Tiến?”"
      },
      {
        "type": "para",
        "text": "Cậu cười."
      },
      {
        "type": "para",
        "text": "Đó là lần đầu tiên chúng tôi gặp lại nhau sau gần một năm, không có gì đặc biệt xảy ra. Chỉ là hai người từng quen biết tình cờ đứng cạnh nhau dưới một mái hiên trong một buổi chiều mưa. Nhưng từ hôm ấy, tôi bắt đầu nhận ra rằng có những thứ bước vào cuộc sống của mình bằng những cách rất giản đơn."
      },
      {
        "type": "para",
        "text": "Và rồi chẳng hiểu từ lúc nào, sự xuất hiện ấy dần trở thành một thói quen."
      },
      {
        "type": "stage",
        "text": "* * *"
      },
      {
        "type": "para",
        "text": "Tiến hay đến hiệu sách ấy."
      },
      {
        "type": "para",
        "text": "Tôi cũng vậy."
      },
      {
        "type": "para",
        "text": "Ban đầu chúng tôi chỉ tình cờ gặp nhau, sau đó thành cố ý. Nhưng cả hai đều giả vờ như không, có những chiều tôi đến trước, chọn một chỗ gần cửa sổ rồi đọc sách. Khoảng hai mươi phút sau, Tiến sẽ xuất hiện, gọi một cốc nước lọc rồi ngồi vào chiếc bàn đối diện."
      },
      {
        "type": "para",
        "text": "Có hôm cậu không nói gì."
      },
      {
        "type": "para",
        "text": "Tôi cũng không, thầm nghĩ."
      },
      {
        "type": "para",
        "text": "- \"Đôi khi chỉ thế thôi cũng thích thật.\""
      },
      {
        "type": "para",
        "text": "Ngoài cửa kính, người qua đường vội vã dưới những hàng cây. Trong quán, tiếng lật sách xen lẫn tiếng nhạc rất nhỏ. Tôi thích những buổi chiều như thế, không cần phải có chuyện gì xảy ra. Chỉ cần ngẩng lên là thấy Tiến vẫn ở đó."
      },
      {
        "type": "para",
        "text": "Một lần, Tiến đưa tôi chiếc tai nghe bên trái."
      },
      {
        "type": "para",
        "text": "- “Nghe thử không?”"
      },
      {
        "type": "para",
        "text": "Tôi nhận lấy."
      },
      {
        "type": "para",
        "text": "Bài nhạc không có gì đặc biệt. Nhưng đến tận bây giờ, tôi vẫn nhớ như in giai điệu của buổi chiều hôm ấy. Có lẽ, tôi đã bắt đầu nhận ra mình mong những cuộc gặp này nhiều hơn mức một người bạn nên mong. Tôi không nói điều đó, Tiến cũng không."
      },
      {
        "type": "para",
        "text": "Chúng tôi cứ thế đi qua những ngày tháng mà chẳng ai hỏi mình đang là gì của nhau."
      },
      {
        "type": "stage",
        "text": "* * *"
      },
      {
        "type": "para",
        "text": "Có lần, hai đứa đi bộ dọc bờ sông sau khi rời hiệu sách."
      },
      {
        "type": "para",
        "text": "Trời vừa tạnh mưa. Mặt đường còn ướt, phản chiếu những ánh đèn vàng kéo thành từng vệt dài. Tiến đi bên cạnh tôi, hai tay đút trong túi áo. Tôi nhớ hôm ấy mình đã hỏi một câu rất ngớ ngẩn."
      },
      {
        "type": "para",
        "text": "- “Này.”"
      },
      {
        "type": "para",
        "text": "- “Sao?”"
      },
      {
        "type": "para",
        "text": "- “Nếu một ngày người ta không thể nói ‘anh yêu em’ nữa thì sao?”"
      },
      {
        "type": "para",
        "text": "Tiến nhìn tôi."
      },
      {
        "type": "para",
        "text": "Tôi cũng không hiểu tại sao mình lại hỏi câu đó. Có lẽ vì khi ấy tôi muốn biết một điều gì đó nhưng lại không đủ can đảm nói thẳng."
      },
      {
        "type": "para",
        "text": "Cậu suy nghĩ khá lâu."
      },
      {
        "type": "para",
        "text": "Rồi nói:"
      },
      {
        "type": "para",
        "text": "- “Thì gọi tên người đó.”"
      },
      {
        "type": "para",
        "text": "Tôi cười."
      },
      {
        "type": "para",
        "text": "- “Chỉ thế thôi?”."
      },
      {
        "type": "para",
        "text": "Tiến nhún vai."
      },
      {
        "type": "para",
        "text": "- “Chứ cậu muốn thế nào?”."
      },
      {
        "type": "para",
        "text": "Tôi không trả lời, hai đứa tiếp tục đi. Nhìn hình bóng chúng tôi kéo dài trên mặt đường. Có những câu nói nghe qua tưởng nhẹ tênh, nhưng lại in sâu trong lòng lâu hơn tôi nghĩ. Tôi bắt đầu để ý mỗi khi Tiến gọi tên mình."
      },
      {
        "type": "para",
        "text": "- “Hương.”"
      },
      {
        "type": "para",
        "text": "Chỉ một tiếng."
      },
      {
        "type": "para",
        "text": "Đôi khi là lúc cậu muốn hỏi tôi có đói không, đôi khi là lúc tôi đi quá nhanh. Đôi khi chẳng có lý do gì cả…"
      },
      {
        "type": "para",
        "text": "Nhưng mỗi lần nghe thấy, tôi đều quay lại."
      },
      {
        "type": "stage",
        "text": "* * *"
      },
      {
        "type": "para",
        "text": "Mùa hè năm đó, Tiến chuyển đi."
      },
      {
        "type": "para",
        "text": "Cậu không đi quá xa, nhưng cũng đủ xa để những cuộc gặp bất chợt trở thành điều khó xảy ra. Ngày cuối cùng trước khi đi, chúng tôi ngồi ở băng ghế gần bờ sông. Tiến đưa cho tôi một quyển sách. Tôi mở ra, giữa trang có một mảnh giấy nhỏ."
      },
      {
        "type": "para",
        "text": "Không có lời nhắn."
      },
      {
        "type": "para",
        "text": "Chỉ có dãy số được viết bằng nét chữ của cậu. Ngày chúng tôi gặp nhau dưới mái hiên hiệu sách, tôi nhìn con số ấy rất lâu. Tôi muốn hỏi tại sao cậu lại ghi nó, nhưng cuối cùng lại không hỏi. Tiến cũng chẳng giải thích. Chiều hôm đó, chúng tôi tạm biệt như mọi ngày. Không có lời hứa hẹn, không có câu nói nào đủ để khiến người ta phải nhớ."
      },
      {
        "type": "para",
        "text": "Chỉ là trước khi đi, Tiến gọi:"
      },
      {
        "type": "para",
        "text": "- “Hương.”"
      },
      {
        "type": "para",
        "text": "Tôi quay lại."
      },
      {
        "type": "para",
        "text": "Cậu đứng cách tôi vài bước."
      },
      {
        "type": "para",
        "text": "- “Không có gì.”"
      },
      {
        "type": "para",
        "text": "Tôi bật cười."
      },
      {
        "type": "para",
        "text": "- “Ừ, đi mạnh giỏi.”"
      },
      {
        "type": "para",
        "text": "Rồi cậu đi."
      },
      {
        "type": "para",
        "text": "Tôi đứng lại nhìn theo đến khi hình bóng cậu khuất dần, tôi đã nghĩ khi mình đủ quan trọng với một người, ít nhất người ấy sẽ nói ra. Sau này mới hiểu, có những thú càng quan trọng lại càng khó để nói ra."
      },
      {
        "type": "stage",
        "text": "* * *"
      },
      {
        "type": "para",
        "text": "Tôi từng nghĩ Hương biết, biết rằng tôi cố tình đến hiệu sách vào những buổi chiều cô hay đến. Biết rằng tôi nhớ ngày chúng tôi gặp nhau. Biết rằng mỗi lần gọi tên Hương, tôi đều muốn cậu quay lại."
      },
      {
        "type": "para",
        "text": "Nhưng Hương chưa bao giờ hỏi, tôi cũng chưa bao giờ nói. Tôi sợ chỉ một câu nói rõ ràng sẽ làm những ngày tháng giữa chúng tôi biến thành một thứ gì đó phải có câu trả lời. Tôi chưa chắc mình muốn một câu trả lời rõ ràng. Chỉ muốn cậu ấy vẫn ở đó, có lẽ đó là sự ích kỷ của tuổi trẻ."
      },
      {
        "type": "para",
        "text": "Hoặc cũng có thể, đó chính là cách tôi thích một người mà chưa đủ can đảm gọi tên tình cảm ấy."
      },
      {
        "type": "stage",
        "text": "* * *"
      },
      {
        "type": "para",
        "text": "Sau ngày Tiến chuyển đi, tôi vẫn thường đến hiệu sách, ban đầu là vì thói quen. Sau đó, tôi cũng chẳng biết nữa, chẳng vì lý do gì. Chiếc bàn gần cửa sổ vẫn còn đó, cốc nước lọc vẫn được đặt ở vị trí cũ. Nhưng chiếc ghế đối diện luôn trống, tôi từng nghĩ mình sẽ nhanh chóng quen. Rồi một buổi chiều, tôi bắt gặp một bóng dáng quen thuộc đứng bên kia đường."
      },
      {
        "type": "para",
        "text": "Tôi gần như chạy ra."
      },
      {
        "type": "para",
        "text": "- “Tiến…”"
      },
      {
        "type": "para",
        "text": "Nhưng không phải."
      },
      {
        "type": "para",
        "text": "Tôi đứng giữa dòng người, tự thấy buồn cười. Hóa ra tôi đã nhớ một người đến mức chỉ một dáng lưng cũng có thể khiến mình nhận nhầm. Tôi quay lại hiệu sách, trên bàn vẫn là quyển sách cũ. Mảnh giấy có ngày tháng năm ấy vẫn nằm giữa trang. Tôi gấp nó lại, cất vào túi."
      },
      {
        "type": "stage",
        "text": "* * *"
      },
      {
        "type": "para",
        "text": "Một năm sau, vẫn là cơn mưa rào như ngày ấy, tôi gặp lại Tiến."
      },
      {
        "type": "para",
        "text": "Vẫn là hiệu sách ấy, vẫn một buổi chiều có mưa. Tôi đang đứng trước kệ sách thì nghe giọng nói quen thuộc phía sau."
      },
      {
        "type": "para",
        "text": "- “Hương.”"
      },
      {
        "type": "para",
        "text": "Tôi quay lại."
      },
      {
        "type": "para",
        "text": "Tiến đứng đó."
      },
      {
        "type": "para",
        "text": "Không biết từ lúc nào, cậu đã cao hơn một chút, tóc ngắn hơn trước, gương mặt cũng khác đi. Nhưng giọng nói thì vẫn vậy, tôi nhìn cậu vài giây rồi bật cười."
      },
      {
        "type": "para",
        "text": "- “Đã lâu rồi.”"
      },
      {
        "type": "para",
        "text": "- “Ừ.” Chỉ hai tiếng."
      },
      {
        "type": "para",
        "text": "Chúng tôi cùng đi bộ ra bờ sông, không ai hỏi vì sao người kia vẫn nhớ, không ai nhắc đến mảnh giấy cũ. Chỉ đến khi đi ngang qua chiếc ghế năm nào, Tiến mới dừng lại."
      },
      {
        "type": "para",
        "text": "Cậu nhìn tôi."
      },
      {
        "type": "para",
        "text": "Tôi cũng nhìn cậu."
      },
      {
        "type": "para",
        "text": "Có rất nhiều điều tôi muốn hỏi. Nhưng cuối cùng, tôi chỉ nói:"
      },
      {
        "type": "para",
        "text": "- “Cậu còn nhớ câu nói hồi đó không?”"
      },
      {
        "type": "para",
        "text": "Tiến im lặng một lúc, rồi cười."
      },
      {
        "type": "para",
        "text": "- “Nhớ.”"
      },
      {
        "type": "para",
        "text": "Tôi không hỏi cậu có còn nghĩ như vậy không, cậu cũng không nói thêm. Mưa bắt đầu rơi, lách tách, lách tách… Tiến mở ô, tôi đứng dưới mái hiên chưa bước ra ngay, cậu đi trước vài bước rồi dừng lại."
      },
      {
        "type": "para",
        "text": "- “Hương.”"
      },
      {
        "type": "para",
        "text": "Tôi nhìn lên, Tiến không nói gì nữa chỉ đứng đó chờ. Nhìn chiếc ô trong tay cậu, rồi nhìn con đường phía trước. Cuối cùng, tôi bước ra khỏi mái hiên. Không biết chúng tôi sẽ đi đến đâu, không biết sau ngày hôm đó, chúng tôi sẽ gọi tên mối quan hệ này là gì."
      },
      {
        "type": "para",
        "text": "Có lẽ chẳng cần gọi."
      },
      {
        "type": "para",
        "text": "Tôi chỉ biết, giữa tiếng mưa rơi và ánh đèn kéo dài trên mặt đường, tôi nghe Tiến gọi tên mình thêm một lần nữa. Và lần này, tôi không còn vờ như không nghe thấy. Tôi quay lại."
      },
      {
        "type": "para",
        "text": "\"Có những tình cảm không cần bắt đầu bằng lời yêu. Đôi khi, chúng chỉ bắt đầu bằng việc gọi tên người kia và người ấy vẫn quay đầu lại.\""
      }
    ]
  },
  {
    "id": "bk-mai-truong-va-nang-ha",
    "slug": "mai-truong-va-nang-ha",
    "title": "Mái trường và nắng hạ",
    "genre": "Thơ",
    "authorId": "u-nguyenson",
    "coverTemplate": "kem-nang",
    "coverImage": "",
    "effect": "fireflies",
    "hearts": 55,
    "status": "published",
    "createdAt": "2026-12-24",
    "reviewNote": "",
    "synopsis": "Nắng len qua từng kẽ lá bàng, Tiếng ve gọi hè bới xôn xao. Góc sân trường cũ vương niềm nhớ, Nét chữ vội vàng trên trang giấy thơm.",
    "blocks": [
      {
        "type": "heading",
        "text": "Mái trường và nắng hạ"
      },
      {
        "type": "poem",
        "text": "Nắng len qua từng kẽ lá bàng,\nTiếng ve gọi hè bới xôn xao.\nGóc sân trường cũ vương niềm nhớ,\nNét chữ vội vàng trên trang giấy thơm.\n\nBàn gỗ hằn ghi bao ước mơ,\nLời thầy cô giảng ấm chiều thu.\nGiờ ra chơi rộn tiếng cười nói,\nChân bước tung tăng dưới khoảng trời xanh.\n\nNhững buổi chiều mưa đùa giỡn nhau,\nVai tựa vai tìm chút ấm êm.\nÁo trắng ngây thơ ngập sắc nắng,\nTháng năm đong đầy tình bạn thân.\n\nRồi mai tung cánh khắp muôn phương,\nKỷ niệm còn nguyên ở chốn này.\nTuổi trẻ gửi lại nơi góc lớp,\nTheo cùng ta suốt chuyến hành trình."
      }
    ]
  },
  {
    "id": "bk-bat-com-lang-le",
    "slug": "bat-com-lang-le",
    "title": "Bát cơm lặng lẽ",
    "genre": "Truyện ngắn",
    "authorId": "u-trinhtuanhung",
    "coverTemplate": "troi-som",
    "coverImage": "",
    "effect": "birds",
    "hearts": 20,
    "status": "published",
    "createdAt": "2026-12-22",
    "reviewNote": "",
    "synopsis": "Bốn mươi chín ngày kể từ khi anh nằm lại dưới gầm xe tải, căn bếp nhà tôi chưa từng có một câu nói trọn vẹn. Nó chỉ tồn tại sự ngột ngạt đến nghẹt thở, gặm nhấm từng chút sống còn lại của những người ở…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Bốn mươi chín ngày kể từ khi anh nằm lại dưới gầm xe tải, căn bếp nhà tôi chưa từng có một câu nói trọn vẹn. Nó chỉ tồn tại sự ngột ngạt đến nghẹt thở, gặm nhấm từng chút sống còn lại của những người ở lại."
      },
      {
        "type": "para",
        "text": "Bố ngồi đối diện tôi, hai gò má hóp sâu, lớp da mặt xám xịt bám chặt lấy khung xương hàm đang gồ lên từng vệt vì gồng siết. Đôi mắt bố đỏ ngầu, đờ đẫn dán chặt vào chiếc bát sứ viền xanh đặt trống trọi ở góc bàn. Chiếc bát của anh. Bố không khóc. Suốt từ ngày nhận xác anh về, bố chưa rơi một giọt nước mắt nào. Sự im lặng của bố tàn khốc đến mức khiến người ta khiếp sợ – một đống tàn tro trơ trọi, nơi mọi cảm xúc đã bị đốt cháy rụi, chỉ còn lại sự trơ lì kiệt cùng."
      },
      {
        "type": "para",
        "text": "Mẹ bước ra từ góc bếp, dáng đi xiêu vẹo như một chiếc bóng. Nét mặt mẹ phẳng lặng một cách dị thường—thứ sự phẳng lặng tàn nhẫn của một tâm trí đã sụp đổ. Mẹ xới cơm cho bố, xới cho tôi, rồi bằng một động tác chầm chậm, mộng mị, mẹ múc một vá cơm đầy vun, đặt đúng vào vị trí chiếc bát trống của anh."
      },
      {
        "type": "para",
        "text": "\"Ăn đi con, cơm hôm nay mẹ nấu dẻo lắm...\" Mẹ thì thầm, đôi môi tím tái khẽ run lên. Mẹ không nhìn ai, mà xoáy sâu vào khoảng không khí trống rỗng phía trên chiếc ghế trống."
      },
      {
        "type": "para",
        "text": "Bố dừng khựng đũa. Cơ mặt bố giật mạnh, nếp nhăn giữa hai lông mày nhíu chặt lại đến dị dạng. Bố hít một hơi thật sâu, tiếng khí quản rít lên ken két trong cổ họng."
      },
      {
        "type": "para",
        "text": "\"Thu cái bát đó lại,\" giọng bố đục ngầu, khàn đục như hai hòn đá thô ráp gạt vào nhau."
      },
      {
        "type": "para",
        "text": "Mẹ không dừng lại, vẫn tiếp tục gắp một miếng cá đặt lên bát cơm đầy ấy. \"Nó đi làm về mệt, phải để nó ăn chứ...\""
      },
      {
        "type": "para",
        "text": "\"Tôi bảo bà thu cái bát đó lại!\" Bố gào lên, giật phắt chiếc đũa đập mạnh xuống mâm."
      },
      {
        "type": "para",
        "text": "Chiếc bát sứ chao đảo, vài hạt cơm rơi vãi ra ngoài. Mẹ khựng người. Toàn bộ cơ thể mẹ đóng cứng. Rồi rất chậm, mẹ ngẩng đầu lên. Đôi mắt mẹ trợn ngược, dại cuồng, đầm đìa nước mắt nhưng khuôn mặt co quắp lại trong một cơn đau đớn tột cùng."
      },
      {
        "type": "para",
        "text": "\"Nó chết rồi! Bà có hiểu không?!\" Bố gào lên, nhưng âm thanh ấy vỡ vụn ngay trong cổ họng, biến thành một tiếng khè khè đau đớn. \"Nó không về nữa đâu! Bà định hành hạ cái nhà này đến bao giờ nữa?!\""
      },
      {
        "type": "para",
        "text": "Sao bố lại phải thốt ra những lời tàn nhẫn ấy? Sao mẹ không thể chấp nhận sự thật? Anh đi rồi, tại sao lại kéo theo cả sự sống của những người ở lại? Căn nhà này không còn là nhà nữa, nó chỉ là một ngôi mộ lớn chứa đựng ba cái xác biết thở."
      },
      {
        "type": "para",
        "text": "Dòng suy nghĩ ấy gào xé trong đầu tôi, nhưng môi tôi hoàn toàn đóng chặt. Lồng ngực tôi thắt lại, cảm giác bất lực biến tôi thành một kẻ vô hình ngay trong bi kịch của chính gia đình mình."
      },
      {
        "type": "para",
        "text": "Mẹ không đáp lại. Mẹ chỉ nhìn bố—một cái nhìn đăm đắm, trừng trừng nhưng hoàn toàn trống rỗng. Giọt nước mắt lớn lăn qua vệt mép co giật của mẹ, rơi tõm vào tô canh nguội ngắt. Mẹ chậm rãi đứng dậy, quay lưng bước chầm chậm vào căn phòng tối om của anh, đóng sầm cửa lại. Tiếng khóa cửa vang lên lạnh ngắt."
      },
      {
        "type": "para",
        "text": "Chỉ còn tôi và bố giữa sự vụn vỡ."
      },
      {
        "type": "para",
        "text": "Bố gục đầu xuống, hai tay bấu chặt vào tóc. Toàn bộ bờ vai rộng lớn của bố rung lên bần bật. Bố vươn đôi bàn tay run rẩy ra, chầm chậm cầm lấy chiếc bát sứ viền xanh đầy cơm mà mẹ vừa xới. Bố đưa nó lên miệng, gắp một đũa cơm nguội ngắt nhai ngấu nghiến trong tiếng nấc nghẹn ngào, méo xệch. Giọt nước mắt đục ngầu cuối cùng cũng chảy tràn qua những kẽ tay thô ráp của bố, nhỏ xuống chiếc bát trống."
      },
      {
        "type": "para",
        "text": "Tôi không ngồi yên nữa. Tôi đứng dậy, đi vòng qua bàn ăn và ôm lấy bờ vai đang run rẩy của bố. Bố bấu chặt lấy tay tôi, tiếng khóc vỡ òa ra như một con đập sụp đổ sau bao ngày dồn nén."
      },
      {
        "type": "para",
        "text": "Rồi tiếng cửa phòng anh khẽ xạc xào mở ra. Mẹ đứng ở ngưỡng cửa, nhìn hai bố con. Ánh mắt dại cuồng lúc nãy đã dịu đi, thay vào đó là sự bàng hoàng khi lần đầu tiên thấy người đàn ông trụ cột của gia đình gục ngã. Mẹ bước lại gần, không nói một lời, ôm lấy cả hai bố con tôi vào lòng."
      },
      {
        "type": "para",
        "text": "Ba chúng tôi ngồi gục bên nhau giữa mâm cơm lạnh ngắt, nhưng cơn bão dữ dội nhất rốt cuộc đã đi qua. Sự dồn nén tàn nhẫn đã vỡ tan để nhường chỗ cho những giọt nước mắt thật sự – những giọt nước mắt chữa lành."
      },
      {
        "type": "para",
        "text": "Sáng hôm sau, tôi thức dậy sớm. Căn bếp đã được dọn dẹp sạch sẽ. Mẹ đang lẳng lặng đun một ấm nước trà, vệt môi khô đã bớt gồng siết. Bố ngồi bên hiên, không còn dán mắt vào khoảng không vô định mà nhẹ nhàng đỡ lấy chiếc bát sứ viền xanh – lần này, bố cẩn thận cất nó vào vị trí trang trọng nhất trên trang thờ của anh."
      },
      {
        "type": "para",
        "text": "Nắng ban mai rọi qua kẽ lá, hắt một vệt sáng ấm áp lên mép bát sứ. Nỗi đau mất đi anh sẽ mãi mãi để lại một khoảng trống không thể lấp đầy, nhưng chúng tôi biết mình sẽ không còn dằn dỗi nhau trong sự im lặng tàn nhẫn nữa. Gia đình tôi sẽ học cách sống tiếp, sống thay cả phần của người đã khuất, bắt đầu từ vệt nắng ấm áp của buổi sáng hôm nay."
      }
    ]
  },
  {
    "id": "bk-lao-cai-manh-dat-toi-yeu",
    "slug": "lao-cai-manh-dat-toi-yeu",
    "title": "Lào Cai - mảnh đất tôi yêu",
    "genre": "Thơ",
    "synopsis": "Trong bao la bao la nắng gió Lào Cai tôi ở đó Xưa xa đồi núi đất quanh co Bạt ngàn hương nắng tinh thần mới Lào Cai ơi cao vời vợi Có việc chi ta không thể làm Dân tôi ý…",
    "coverTemplate": "giay-kraft",
    "coverImage": "",
    "effect": "rainbow",
    "hearts": 41,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-nhatminh",
    "createdAt": "2026-12-21",
    "blocks": [
      {
        "type": "heading",
        "text": "Lào Cai - mảnh đất tôi yêu"
      },
      {
        "type": "poem",
        "text": "Trong bao la bao la nắng gió\nLào Cai tôi ở đó\nXưa xa đồi núi đất quanh co\nBạt ngàn hương nắng tinh thần mới\nLào Cai ơi cao vời vợi\nCó việc chi ta không thể làm\nDân tôi ý chí dài miên man\nTừ Hoàng Liên Sơn qua thành phố lớn\nĐường ta đi,chân ta đặt đến\nKhắp muôn nơi ta tự hào người Lào Cai\n\nDân Lào Cai một nắng sương mai\nYêu quê hương\nYêu bản sắc dân tộc\nDưới ánh hồng của trời cao đất nước\nLào Cai tôi lại tiến thêm một bước vươn mình cao xa\nDân Lào Cai vốn dĩ hiền hòa\nTình chan chất câu ca ngôn ngữ nói\nNói lên rằng bản sắc là tất cả\nTrăm dặm xa cũng không bằng trở về\nLào Cai tôi là con đường kinh tế\nKhắp bốn bể giao thoa nền văn hóa\nTôi đi và đi trăm đất lạ\nThấy nơi đây vẫn đáng để quay về\n\nLào Cai ơi có điểm dừng không thế?\nMãi phát triển với nghìn gió trăm hoa\nDân tôi no, họ hạnh phúc\nBao điệp trùng khăn khó cũng vượt qua\nTia sáng tỏa qua niềm tin mới\nLà những khu công nghiệp rợp trời\nLà cửa khẩu\nTa đang đặt chân tới\nTim loạn nhịp nghe theo tiếng gọi mời\nTa tới chơi cùng ruộng lúa bậc thang\nDạo bước quanh thiên nhiên bạt ngàn\nTa say mê chợt cất tiếng hát:\n“Lào Cai ơi tôi yêu nhất thế gian”\nVì tôi biết thế gian có muôn màu\nNhưng chẳng ai bị bỏ lại phía sau\nTa yêu,ta thương lấy một màu\nCho gam ấy có tinh thần phấn đấu\n\nThế đấy! Tôi yêu có vậy thôi\nYêu con người điệp non đồi đồi\nYêu quê hương,yêu tất thảy những cái mới\nBao phương trời Lào Cai vẫn trong tôi!"
      }
    ]
  },
  {
    "id": "bk-mua-la-roi",
    "slug": "mua-la-roi",
    "title": "Mùa lá rơi",
    "genre": "Thơ",
    "authorId": "u-hoangthuhuong",
    "coverTemplate": "hong-dao",
    "coverImage": "",
    "effect": "sunbeams",
    "hearts": 45,
    "status": "published",
    "createdAt": "2026-12-21",
    "reviewNote": "",
    "synopsis": "Rơi rớt rèm sương phủ lối chiều, Cành khô ngơ ngác giấu cô liêu. Từng chồi lụa mỏng ngâm trong lạnh, Nghe gió thở than nét diễm kiều.",
    "blocks": [
      {
        "type": "heading",
        "text": "Mùa lá rơi"
      },
      {
        "type": "poem",
        "text": "Rơi rớt rèm sương phủ lối chiều,\nCành khô ngơ ngác giấu cô liêu.\nTừng chồi lụa mỏng ngâm trong lạnh,\nNghe gió thở than nét diễm kiều.\n\nTháng Tám vừa sang áo nhuộm vàng,\nSương mờ ngập ngừng bước lang thang.\nCon đường heo hút chìm trong khói,\nPhủ kín lòng ai nỗi bàng hoàng.\n\nGió lướt bàn tay qua ngón mềm,\nKhơi niềm tha thiết giữa lòng đêm.\nTrời cao giăng xám màu thương nhớ,\nNghe nhịp thời gian gõ bên thềm.\n\nAi đứng trông theo chuyến mây bay,\nĐan nỗi bâng khuâng ngợp chốn này.\nUống trọn giọt chiều đang sánh lại,\nMà ngỡ hồn ta vỡ thành mây.\n\nThèm chút nồng nàn của phút giây,\nNíu từng vệt nắng sắp tan đầy.\nSợ mùa đi mất, hoa tàn nét,\nĐể lại lòng ta nỗi ngất ngây."
      }
    ]
  },
  {
    "id": "bk-bua-com-toi",
    "slug": "bua-com-toi",
    "title": "Bữa cơm tối",
    "genre": "Truyện ngắn",
    "authorId": "u-phamhavi",
    "coverTemplate": "kem-nang",
    "coverImage": "",
    "effect": "fireflies",
    "hearts": 103,
    "status": "published",
    "createdAt": "2026-12-20",
    "reviewNote": "",
    "synopsis": "Ánh nắng ban mai rọi qua ô cửa sổ căn bếp nhỏ. Người phụ nữ tất bật ngược xuôi, đôi tay thoăn thoắt không lúc nào ngơi nghỉ. Tiếng dao thớt lách cách, tiếng nước sôi ùng ục xen lẫn tiếng hót líu lo của…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Ánh nắng ban mai rọi qua ô cửa sổ căn bếp nhỏ. Người phụ nữ tất bật ngược xuôi, đôi tay thoăn thoắt không lúc nào ngơi nghỉ. Tiếng dao thớt lách cách, tiếng nước sôi ùng ục xen lẫn tiếng hót líu lo của chú chim sâu bên hiên nhà hòa quyện vào nhau, tạo nên một bản hòa tấu vui tươi, ấm áp. Bà Lan nhớ như in từng sở thích của từng người: ông Long thích nhất món kho đậm đà, con trai lớn – Tuấn – lại mê vị cay nồng, còn cô con gái nhỏ – Xuân – thì luôn có niềm đam mê đặc biệt với các món chiên giòn. Đối với bà, gian bếp này chính là sợi dây néo giữ hạnh phúc. Dù ngoài kia có bận rộn đến đâu, đây vẫn luôn là nơi để cả nhà quây quần bên nhau. Mỗi món ăn dọn ra đều đượm gài tâm huyết của người mẹ, chỉ mong đổi lấy những khoảnh khắc sum vầy trọn vẹn."
      },
      {
        "type": "para",
        "text": "Bà Lan thầm nghĩ: “Lần này mình chuẩn bị mâm cơm thật thịnh soạn để mừng ông Long thăng chức, chắc hẳn mọi người sẽ vui lắm. Lâu rồi không làm đậu hũ sốt tôm chiên, không biết tay nghề có sụt giảm không. Mong Tuấn với con Xuân vẫn thích.” Trong đầu bà hiện lên hình ảnh hai đứa con mỉm cười rạng rỡ, tranh nhau xin thêm bát cơm, khiến khóe môi bà vô thức nở một nụ cười rạng rỡ."
      },
      {
        "type": "para",
        "text": "Mâm cơm dọn ra, bà Lan lần lượt bê từng đĩa thức ăn nóng hổi, thơm phức lên bàn. Nhưng đáp lại sự háo hức ấy, thay vì tiếng gọi nhau í ới, tiếng bát đũa khua lạch cạch hay tiếng trò chuyện rôm rả, không gian lại chìm vào một khoảng lặng dài đến lạ thường. Bà Lan chợt nhận ra, không biết từ bao giờ, bữa cơm gia đình đã chẳng còn giống như trong ký ức của bà nữa. Mọi người đều dán mắt vào chiếc màn hình điện thoại. Nhìn những khuôn mặt thân thương mà giờ đây sao thật xa lạ. Chiếc bàn tròn vốn là biểu tượng của sự đoàn tụ, nay lại bị chia cắt bởi những bức tường vô hình."
      },
      {
        "type": "para",
        "text": "Một ngày nọ, bà Lan cố ý không thêm chút muối nào vào các món ăn. Mâm cơm dọn ra trong cơn suy nghĩ miên man: “Liệu có phải mình suy nghĩ quá nhiều không nhỉ? Có lẽ mọi người chỉ đơn giản là quá mệt mỏi sau một ngày làm việc nên không còn sức trò chuyện...” Bà lặng lẽ quan sát. Ai cũng tất bật với thế界 riêng trên tay. Ông Long gắp miếng thịt rang trong vô thức, mắt không rời bản tin thời sự. Thằng Tuấn thì ngón tay lướt liên tục nhắn tin cho bạn, thỉnh thoảng dừng lại ăn vội miếng cơm. Còn con Xuân vừa ăn vừa dán mắt vào bộ phim truyền hình, ngậm thìa rau trong miệng cả phút đồng hồ mà không hay biết. Điều đau lòng hơn cả là chẳng một ai nhận ra vị nhạt nhẽo bất thường của mâm cơm hôm nay."
      },
      {
        "type": "para",
        "text": "Đến lúc này, bà Lan chẳng còn muốn nói thêm điều gì. Bà lặng lẽ đứng dậy, bưng bát cơm của mình bước vào bếp. Lúc này ông Long mới ngớ người: – Ơ, mình đi đâu đấy? Mọi người đã ăn xong đâu?"
      },
      {
        "type": "para",
        "text": "Hai đứa trẻ cũng ngước nhìn theo với ánh mắt bất ngờ. Từ nhỏ đến giờ, trong ký ức của chúng, bà Lan luôn là người ngồi lại cuối cùng để chăm chút từng miếng ăn, dọn dẹp và lắng nghe chúng tâm sự."
      },
      {
        "type": "para",
        "text": "Lúc này, bà Lan không tức giận. Bà chỉ nhìn cả nhà bằng ánh mắt đượm buồn rồi cất lời nhẹ nhàng: – Nhiều lúc em đã nghĩ, có lẽ do mình nấu ăn dở khiến mọi người không còn tha thiết nữa. Nhưng hôm nay em mới hiểu, hóa ra ngon hay dở chưa bao giờ là vấn đề. Chỉ đơn giản là mọi người không còn quan tâm nữa thôi."
      },
      {
        "type": "para",
        "text": "Bà quay lưng bước đi, để lại một khoảng trống lặng câm."
      },
      {
        "type": "para",
        "text": "Ba bố con trầm mặc nhìn lại mâm cơm, nhìn chiếc ghế trống, rồi lại nhìn chiếc điện thoại đang phát sáng trên tay mình. Họ nhìn nhau, chợt nhận ra bản thân đã vô tình bỏ lỡ quá nhiều điều quý giá. Ký ức về những ngày ấm áp trào dâng như dòng thác, như một gáo nước lạnh thức tỉnh từng người."
      },
      {
        "type": "para",
        "text": "Tối hôm sau, bà Lan lại bước vào bếp như một thói quen. Tâm trạng nặng trĩu khiến bà chỉ định nấu qua loa vài món rồi đi nghỉ. Nhưng khác với mọi ngày, gian bếp hôm nay lại rộn rã tiếng cười nói đến lạ thường, tựa như dáng vẻ vốn có của nhiều năm về trước."
      },
      {
        "type": "para",
        "text": "Ông Long đang vụng về nhặt rau, thằng Tuấn khéo léo sắp xếp bát đũa, còn con Xuân thì hí hoáy đặt lên giữa bàn một chiếc hộp cặn kẽ dòng chữ: “HỘP CẤT ĐIỆN THOẠI”. Dòng chữ nét vẽ còn hơi run rẩy nhưng ngay ngắn, thể hiện sự nắn nót của người viết."
      },
      {
        "type": "para",
        "text": "Bà Lan ngỡ ngàng bước lại gần bàn ăn, bắt gặp những ánh mắt vừa ngượng ngùng vừa ngập tràn tình cảm. – Mình à, vào ăn cơm thôi! Hôm nay mọi người đặc biệt nấu món canh hầm mình thích đấy, mình thử xem vừa miệng không nhé? – Ông Long ân cần đẩy bát canh xương nóng hổi về phía bà."
      },
      {
        "type": "para",
        "text": "– Mẹ ơi, món xào này là con với bé Xuân đặc biệt nấu riêng theo khẩu vị của mẹ đấy. Lần đầu làm có thể chưa ngon, nhưng chắc chắn lần sau tụi con sẽ làm tốt hơn! – Thằng Tuấn gãi đầu cười."
      },
      {
        "type": "para",
        "text": "Cô con gái nhỏ Xuân bước đến khẽ lay nhẹ vai bà: – Mẹ ơi, mẹ nấu cơm là ngon nhất thế giới! Lần sau mẹ chỉ con nấu với nhé?"
      },
      {
        "type": "para",
        "text": "Bà Lan đưa miếng thức ăn lên miệng, nước mắt rưng rưng vì hạnh phúc: – Được chứ, món gì mẹ cũng sẽ dạy các con hết..."
      },
      {
        "type": "para",
        "text": "Trong căn nhà nhỏ, tiếng cười nói rôm rả lại giăng ngập không gian, ấm áp như ánh nắng ban mai rọi qua ô cửa sổ."
      }
    ]
  },
  {
    "id": "bk-pho-cu-cham-thu",
    "slug": "pho-cu-cham-thu",
    "title": "Phố cũ chạm thu",
    "genre": "Thơ",
    "authorId": "u-vuhoaithuong",
    "coverTemplate": "giay-kraft",
    "coverImage": "",
    "effect": "butterflies",
    "hearts": 32,
    "status": "published",
    "createdAt": "2026-12-20",
    "reviewNote": "",
    "synopsis": "Hạ tàn rất khẽ cuối hiên xưa, Nắng nhạt nghiêng mình bóng đổ thưa. Phong diệp chạm thềm như nét mực, Hoàng hôn rót xuống một trời mưa.",
    "blocks": [
      {
        "type": "heading",
        "text": "Phố cũ chạm thu"
      },
      {
        "type": "poem",
        "text": "Hạ tàn rất khẽ cuối hiên xưa,\nNắng nhạt nghiêng mình bóng đổ thưa.\nPhong diệp chạm thềm như nét mực,\nHoàng hôn rót xuống một trời mưa.\n\nPhố cũ trầm ngâm bên liễu rủ,\nHồ thu in bóng áng mây ngàn.\nNgọn gió vô tình lay cánh mỏng,\nHương thời gian cũ thoảng miên man.\n\nThu đến âm thầm như mộng khói,\nKhông lời mà nhuốm sắc hoàng hôn.\nTa ngỡ mùa đi từ dạo ấy,\nMà nghe thương nhớ chợt đầy hơn.\n\nThềm rêu vẫn giữ màu năm tháng,\nCửa gỗ còn in vệt nắng tàn.\nAi khuất từ lâu miền ký ức,\nĐể bóng hoài niệm mãi chưa tan.\n\nDòng đời lặng lẽ trôi vô tận,\nCuốn những thanh xuân khuất cuối trời.\nTa cúi nhặt lên miền dư ảnh,\nChỉ thấy lòng mình một khoảng vơi.\n\nChiều xuống mơ hồ trên phố vắng,\nHeo may khẽ chạm nỗi bâng khuâng.\nThu đã sang rồi sao chẳng rõ,\nChỉ thấy trong tim sóng ngầm dâng."
      }
    ]
  },
  {
    "id": "bk-lao-cai-oi",
    "slug": "lao-cai-oi",
    "title": "Lào Cai ơi",
    "genre": "Thơ",
    "synopsis": "Lào Cai ơi… Ai gọi tên người từ thuở đất trời còn hoang mờ sương núi? Sông Hồng đỏ một đường gươm chia Việt – Trung hai ngả, Đỏ như máu những người đã ngã xuống giữ biên…",
    "coverTemplate": "hong-dao",
    "coverImage": "",
    "effect": "petals",
    "hearts": 51,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-hangthimai",
    "createdAt": "2026-12-17",
    "blocks": [
      {
        "type": "heading",
        "text": "Lào Cai ơi"
      },
      {
        "type": "poem",
        "text": "Lào Cai ơi…\nAi gọi tên người từ thuở đất trời còn hoang mờ sương núi?\nSông Hồng đỏ một đường gươm chia Việt – Trung hai ngả,\nĐỏ như máu những người đã ngã xuống giữ biên cương,\nMảnh đất từng run lên dưới vó ngựa quân thù,\nGiờ đứng thẳng, kiêu hùng như đá Hoàng Liên không cúi đầu trước bão.\n\nHỡi Lào Cai – trái tim tôi đã khắc tên người lên từng nhịp đập!\nTiếng khóc đầu tiên hòa hơi thở rừng xanh,\nĐền Thượng một vầng linh khí soi vào tuổi thơ tôi sáng lửa\nFansipan vươn lưng lên trời cao, đội ngàn mây trắng.\n\nLào Cai ơi…\nRuộng bậc thang của người hôm nay như trăm ngàn sóng lúa\nMù Cang Chải vòng cung vàng rực, ôm tròn cả một bầu trời no ấm,\nNhững người lao động kìa – vai nặng nương ngô mà mắt vẫn sáng\nBởi họ biết: đất này chỉ đẹp khi có bàn tay người giữ.\n\nVà hôm nay…\nTôi yêu Lào Cai trong dáng đứng mới của ngày mai:\nThành phố sáng lên từ đêm sương, như một ngôi sao giữa núi rừng.\nMỗi con đường mở ra như mạch máu mới của quê hương,\nDẫn bước chúng ta tới tương lai rộng lớn.\n\nLào Cai ơi…\nDẫu mai này sánh vai cùng bè bạn năm châu,\nNgười vẫn giữ nguyên hồn mình – trong trẻo, mạnh mẽ, bền như đá núi.\nSông Hồng vẫn đỏ, như mang cả giấc mơ đi về cùng mùa,\nVà con người nơi đây vẫn một lòng hướng về nguồn cội,\nMang theo khát vọng vươn lên\nNhư dải mây trắng bay mãi trên đỉnh Fansipan sáng ngời…"
      }
    ]
  },
  {
    "id": "bk-sau-anh-hao-quang",
    "slug": "sau-anh-hao-quang",
    "title": "Sau Ánh Hào Quang",
    "genre": "Thơ",
    "authorId": "u-nguyenducvan",
    "coverTemplate": "phuong-do",
    "coverImage": "",
    "effect": "rainbow",
    "hearts": 126,
    "status": "published",
    "createdAt": "2026-12-15",
    "reviewNote": "",
    "synopsis": "Có những người đi qua ngày giông bão, Giữa phố đông, lòng chao đảo, chơi vơi. Có những người mang nụ cười giả tạo, Giấu sau lưng bao giông gió cuộc đời.",
    "blocks": [
      {
        "type": "heading",
        "text": "Sau Ánh Hào Quang"
      },
      {
        "type": "poem",
        "text": "Có những người đi qua ngày giông bão,\nGiữa phố đông, lòng chao đảo, chơi vơi.\nCó những người mang nụ cười giả tạo,\nGiấu sau lưng bao giông gió cuộc đời.\n\nNgười sinh ra đã có nhà, có cửa,\nKẻ chào đời đã đội nắng, đội mưa.\nNgười bước nhẹ trên con đường nhung lụa,\nKẻ còng lưng chẳng đủ bữa cơm trưa.\n\nMột đời người, mấy ai được lựa chọn?\nNơi mình sinh, nơi số phận bắt đầu.\nCó những đứa trẻ chưa từng được ước,\nĐã phải lo toan trước tuổi bạc đầu.\n\nNgoài phố lớn, đèn hoa còn rực sáng,\nTrong ngõ nghèo, ánh mắt vẫn buồn tênh.\nNgười lao động bán mồ hôi, sức lực,\nKẻ ngồi cao hưởng cuộc sống an lành.\n\nÔi công lý! Sao đôi khi xa quá?\nĐúng thành sai khi đồng tiền lên ngôi.\nNgười ngay thẳng chịu bao điều cay đắng,\nKẻ gian manh vẫn ngẩng mặt giữa đời.\n\nCó những tiếng kêu chìm trong im lặng,\nCó những phận người lạc giữa đám đông.\nCó những giấc mơ hóa thành tro bụi,\nCó những cuộc đời chẳng được ước mong.\n\nĐừng lấy giàu sang làm thước đo nhân phẩm,\nĐừng lấy nghèo hèn để định giá con người.\nBởi áo có thể phai màu theo năm tháng,\nNhưng lòng nhân ái còn sáng mãi muôn đời.\n\nTôi chỉ ước một ngày mai thức giấc,\nChẳng còn ai phải khóc giữa cuộc đời.\nCông bằng không nằm trong lời hứa hẹn,\nMà hiện hữu trong cách sống giữa người với người.\n\nBởi sau tất cả, ai rồi cũng thế,\nCũng một kiếp người, cũng một lần đi.\nGiàu sang, quyền lực rồi thành cát bụi,\nChỉ tình thương còn ở lại những gì?"
      }
    ]
  },
  {
    "id": "bk-viet-tiep-ve-lao-cai",
    "slug": "viet-tiep-ve-lao-cai",
    "title": "Viết tiếp về Lào Cai",
    "genre": "Thơ",
    "synopsis": "Quê hương tôi nơi đồng xanh bát ngát Nơi cánh rừng nải mãi tít xa xăm Nơi mây mù quanh đỉnh núi vờn Nơi tiếng vọng đại ngàn còn mãi vang. Quê hương tôi – mảnh đất biên…",
    "coverTemplate": "phuong-do",
    "coverImage": "",
    "effect": "fireflies",
    "hearts": 134,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-nguyenthuhuyen",
    "createdAt": "2026-12-15",
    "blocks": [
      {
        "type": "heading",
        "text": "Viết tiếp về Lào Cai"
      },
      {
        "type": "poem",
        "text": "Quê hương tôi nơi đồng xanh bát ngát\nNơi cánh rừng nải mãi tít xa xăm\nNơi mây mù quanh đỉnh núi vờn\nNơi tiếng vọng đại ngàn còn mãi vang.\n\nQuê hương tôi – mảnh đất biên cương\nCó những con người\nCoi rừng là nhà, gọi sông là mẹ\nTheo gà lên nương cùng dế xuống đồi\nDùng đôi chân giẫm lên sỏi và đá\nDùng đôi tay vun đắp bao vụ mùa\nDùng phù san cuộn vào hương sữa mẹ\nDùng chính trái tim với máu đỏ rộn ràng\nVươn lên!\n\nLào Cai hôm nay\nTrải qua mùi bom súng\nĐi qua ngày gian khó\nĐứng dậy giữa mây ngàn\nSáng trong,bền bỉ và kiêu hùng."
      }
    ]
  },
  {
    "id": "bk-bac-ha-men-thuong",
    "slug": "bac-ha-men-thuong",
    "title": "Bắc Hà mến thương",
    "genre": "Thơ",
    "synopsis": "Bắc Hà ơi… từ làn sương trắng đầu ngày quê mình thức dậy trong nhịp đổi mới. Những con đường mở dài theo triền núi, những mái nhà sáng lên như ánh mắt người miền cao nhìn…",
    "coverTemplate": "kem-nang",
    "coverImage": "",
    "effect": "sunbeams",
    "hearts": 36,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-vangthitang",
    "createdAt": "2026-12-14",
    "blocks": [
      {
        "type": "heading",
        "text": "Bắc Hà mến thương"
      },
      {
        "type": "poem",
        "text": "Bắc Hà ơi… từ làn sương trắng đầu ngày\nquê mình thức dậy trong nhịp đổi mới.\nNhững con đường mở dài theo triền núi,\nnhững mái nhà sáng lên\nnhư ánh mắt người miền cao nhìn về tương lai.\n\nNgựa thồ đã đi vào chuyện kể,\nnhường chỗ cho phố phường tấp nập,\ncho bước chân trẻ trung\nđang gõ nhịp vào mùa phát triển.\nNhưng giữa bao chuyển mình của đất,\nhồn quê vẫn đứng đó – vững như núi,\nđằm như mạch nguồn Tam Hoa ngọt lịm.\n\nBắc Hà vươn dậy từng ngày,\ntiếng máy reo giữa ruộng nương,\ntiếng vui vang nơi chợ phiên đầy sắc màu.\nCao nguyên này đang bước cùng thời đại,\nmạnh mẽ, tự tin,\nnhư mây trắng bay cao mà không quên bầu trời đã sinh mình.\nMen ủ đá ấm ngọn lửa kiên cường,\nrượu ngô thơm như niềm tin của người ở lạị.\n\nNhững đứa con Bắc Hà hôm nay\nmang khát vọng gửi vào trang vở,\nmang trí thức gieo xuống đồi nương,\nđể ngày mai quê hương sáng hơn từng thung lũng.\nMận Tam Hoa rực màu trên sườn gió,\nlê trắng ngần mở mùa no đủ,\nchè cổ thụ tỏa hương như chứng nhân\ncủa cả một miền đất bền bỉ vươn lên.\nTừ quả ngọt đến nụ cười bản nhỏ,\ntất cả hòa thành sức sống\nđang đẩy Bắc Hà tiến lên phía trước.\n\nThắng cố, rượu ngô, mèn mén…\nmỗi món ăn là một câu chuyện,\nmột niềm tự hào chất chứa nơi cao nguyên tuyết trắng.\nKhách phương xa đến rồi chẳng muốn rời,\nbởi giữa nhịp sống mới\nvẫn thấy một Bắc Hà nồng hậu – kiêu hãnh – thủy chung,\nđể mỗi chuyến đi trở thành một lần nhớ."
      }
    ]
  },
  {
    "id": "bk-lao-cai-hom-nay",
    "slug": "lao-cai-hom-nay",
    "title": "Lào Cai hôm nay",
    "genre": "Thơ",
    "synopsis": "Trên dải đất biên cương rực nắng Gió sông Hồng vẫn hát khúc ngàn xưa Từ nếp nhà sàn, từ ruộng bậc thang Lào Cai thức giấc – mang hồn thời đại mới Những ngọn núi vươn mình…",
    "coverTemplate": "kem-nang",
    "coverImage": "",
    "effect": "sunbeams",
    "hearts": 54,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-giangthiva",
    "createdAt": "2026-12-12",
    "blocks": [
      {
        "type": "heading",
        "text": "Lào Cai hôm nay"
      },
      {
        "type": "poem",
        "text": "Trên dải đất biên cương rực nắng\nGió sông Hồng vẫn hát khúc ngàn xưa\nTừ nếp nhà sàn, từ ruộng bậc thang\nLào Cai thức giấc – mang hồn thời đại mới\nNhững ngọn núi vươn mình trong nhịp thở\nÁnh đèn đô thị nối sáng chân mây\nTiếng máy reo thay khúc hát cấy cày\nMỗi công trình là một trang sử mới\nĐường cao tốc trải dài như lụa\nCửa khẩu mở ra nhịp bước thương hồ\nCông nghệ số dệt giấc mơ mùa vụ\nKết nối biên cương, hội nhập bốn bề\nTrong ánh mắt tuổi trẻ đầy tin tưởng\nThấy khát vọng bay bổng trong tim\nBản làng cũ hoá thành khu khởi nghiệp\nGiấc mơ lớn không chỉ của riêng ai.\n\nTrên những miền núi gió bay ngang\nEm bước qua mây, chạm tới tri thức.\nĐôi chân trần chẳng ngại đường xa\nCặp sách cũ, vẫn chứa cả nghàn ước mơ.\n\nCó ai nghe thấy tiếng gọi mùa xuân?\nEm bước sang trang mới của cuộc đời\nKhông còn những ngày chân trần giá buốt\nMà là tia nắng xuyên qua lớp sương.\n\nNơi biên cương rực nắng!\nTrong những thung lũng nhỏ\nCó những ước mơ được viết lên\nNhững ước mơ sắt đá, rèn từ gian khó\n\nNhững đứa trẻ nơi biên cương\nCó trái tim đỏ rực như mặt trời\nGiản dị mà đẹp xinh hơn muôn ánh sao\nĐang viết tiếp giấc mơ vươn tới tương lai."
      }
    ]
  },
  {
    "id": "bk-mua-xuan-me-cho",
    "slug": "mua-xuan-me-cho",
    "title": "Mùa xuân mẹ chờ",
    "genre": "Truyện ngắn",
    "synopsis": "\"Đẹp quá à! Trông cứ như mây dưới đất ý\". Bé Ly nói với mẹ mình trong khi mắt vẫn còn dán chặt vào cánh rừng phía trước. Cánh rừng với những chùm hoa lê nở bung trắng xóa…",
    "coverTemplate": "xanh-ngoc",
    "coverImage": "",
    "effect": "birds",
    "hearts": 72,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-halinhngoc",
    "createdAt": "2026-12-12",
    "blocks": [
      {
        "type": "heading",
        "text": "Mùa xuân mẹ chờ"
      },
      {
        "type": "para",
        "text": "\"Đẹp quá à! Trông cứ như mây dưới đất ý\". Bé Ly nói với mẹ mình trong khi mắt vẫn còn dán chặt vào cánh rừng phía trước. Cánh rừng với những chùm hoa lê nở bung trắng xóa cả một vùng trời, những bông hoa mỏng manh lay trong gió xuân, mang trong mình một mùi hương dìu dịu"
      },
      {
        "type": "para",
        "text": "- Đúng thật là rất đẹp từ những cành cây gai góc lại nở ra những bông hoa lê trắng ngần, trong trẻo, không tì vết. - Mẹ đáp lời nó"
      },
      {
        "type": "para",
        "text": "- Hay thật, thảo nào Mun cũng thích. Con thấy nó nhìn nãy giờ."
      },
      {
        "type": "para",
        "text": "- Vườn nhà bác Tâm trước cũng trồng một vườn lê nên ráng nó nhớ nhà cũ rồi. - Mẹ vừa nói vừa xoa đầu con Mun"
      },
      {
        "type": "para",
        "text": "Ngồi trước mái hiên, bé Ly cùng mẹ và cả Mun hòa mình vào tiết trời se lạnh buổi sớm xuân, ngắm nhìn khung cảnh hùng vĩ của núi rừng với những tán hoa lê trắng ngợp trời"
      },
      {
        "type": "para",
        "text": "Dương Ly-một cô bé 7 tuổi với đôi mắt to và mái tóc tém, sống trong một làng nhỏ cách không xa núi Hàm Rồng, nằm giữa một thung lũng rộng lớn cách biệt hẳn với bên ngoài. Muốn xuống chợ tỉnh, người dân trong làng thường phải đi một quãng đường rất xa và qua nhiều dốc đầy sỏi đá. Rất hiếm khi Ly được mẹ cho xuống chợ, cũng bởi thế mà mong ước được ra tỉnh lớn dần trong nó"
      },
      {
        "type": "para",
        "text": "Như mọi ngày, đến chập tối bé Ly lại cùng mẹ ngồi ăn tối dưới mái nhà gỗ ọp ẹp đã bị dột từ lâu. Họ cùng ăn cùng trò chuyện. Bữa ăn cơm chỉ vỏn vẹn một đĩa rau, mấy miếng thịt treo và ngô xay nhuyễn độn với vài củ sắn. Nó yêu mẹ, yêu những bữa cơm mẹ nấu và cả nhữ gì tối nhất mẹ luôn dành cho nó."
      },
      {
        "type": "para",
        "text": "- Mẹ! Nào lớn con đưa mẹ xuống tỉnh xây cho mẹ căn nhà thiệt là to nha. - Ly nói với mẹ"
      },
      {
        "type": "para",
        "text": "- Con chỉ cần học giỏi là mẹ yên tâm rồi."
      },
      {
        "type": "para",
        "text": "- Xùy, con vừa học giỏi vừa xây nhà cho mẹ."
      },
      {
        "type": "para",
        "text": "- Ha ha, Ly của mẹ được thế thì tốt quá. Được rồi, ăn cơm đi không lại nguội mất! mẹ nhìn nó âu yếm."
      },
      {
        "type": "para",
        "text": "Những tháng này yên bình cứ như vậy trôi qua, Dương Ly lớn lên từng ngày, mới đó con bé đã ra dánh thiếu nữ và đậu vào trường cấp 3 nó hằng mong ước. Lần đầu tiên nó đi xa, rời khỏi vòng tay ấm áp của mẹ để theo đuổi ước mơ. Dương Ly đã khóc rất nhiều, khóc vì mừng và cũng khóc vì không thể ở bên cạnh mẹ nữa."
      },
      {
        "type": "para",
        "text": "- Con nhớ mẹ lắm. -Nó nói, mắt nhìn lên trần nhà."
      },
      {
        "type": "para",
        "text": "- Ngoan, học tập thật giỏi, mẹ luôn lắng nghe con nên cứ gọi cho mẹ nếu con muốn. Giờ thì ngủ sớm để mai lên đường nào! - Mẹ nhẹ nhàng đáp lại."
      },
      {
        "type": "para",
        "text": "Và rồi, không lâu sau đó tiếng thở đều đặn vang lên, con bé đã chìm vào giấc ngủ. Giữa màn đêm tĩnh mịch điểm vài tiếng tí tách của nước đọng trên mái hiên rơi xuống chum hứng, người phụ nữ với dáng người mảnh khảnh lọ mọ xuống bếp chuẩn bị thêm đồ đúc đi cho con, khói hương từ trên bàn thờ toả khắp căn nhà cũ kĩ."
      },
      {
        "type": "para",
        "text": "- Ông à, phù hộ cho con gái bình an nhé!"
      },
      {
        "type": "para",
        "text": "Từ khi lên cấp 3, cuộc sống của Dương Ly thay đổi rất nhiều, nó làm quen với những người bạn mới và nó được tiếp xúc với những thứ chưa từng được thấy ở làng. Cứ đến tối chúng học sinh lại cùng nhau quây quần xem bản tin thời sự. Trước thời tiết se lạnh với những cơn gió đông thổi về, nó lại nhớ về mẹ, về căn nhà gỗ và cả con Mun. Nó ước mẹ nó có thể ở đây với nó, trong một căn phòng ấm cúng không bị dột mái và cùng trò chuyện về những bản tin mới trong ngày."
      },
      {
        "type": "para",
        "text": "- Trong những ngày tới mưa bão vẫn sẽ không ngừng tiếp diễn, đề nghị người dân gia cố nhà cửa, di dời đến khu vực an toàn."
      },
      {
        "type": "para",
        "text": "- Chắc cuối tuần này không được về rồi. Dương Ly quay sang nói với Thu – bạn cùng phòng nó với vẻ mặt thoáng buồn."
      },
      {
        "type": "para",
        "text": "- Thôi, ở trường đến Tết rồi mình về.- Thu đáp."
      },
      {
        "type": "para",
        "text": "- Mà Ly nhớ mẹ Ly quá, dạo này trời còn mưa nhiều nữa."
      },
      {
        "type": "para",
        "text": "- Thu cũng nhớ ba Thu mà, nhưng biết làm gì được đâu. Thôi, chuẩn bị vô tiết rồi kìa."
      },
      {
        "type": "para",
        "text": "- Ừm – Nó đáp khẽ rồi chuẩn bị sách vở cho tiết tự học buổi tối."
      },
      {
        "type": "para",
        "text": "Hôm sau, tại làng nhỏ khi mưa vừa tạnh được,một buổi sáng, trời lại tối sầm, mây đen phủ kín cả một vùng trời. Từng giọt mưa lách tách rơi xuống nền đất ẩm rồi dần dần mưa to hơn và mưa như trút nước. Những cơn gió rít như gào thét muốn cuốn đi mái nhà ọp ẹp, cuốn đi cả tán cây ngọn cỏ đang vươn mình đầy sức sống. Sấm chớp liên hồi vang vọng khắp nói rừng. Nhìn vô căn nhà gỗ, người phụ nữ gầy gò vẫn đang vội vã hứng từng chúm nước nơi mái nhà bị dột. Ánh đèn le lói chiếu lên bóng lưng bà làm nổi bật nỗi khắc khoải của người mẹ đã ốm yếu vì bệnh tật. Mưa ngày một lớn tạo nên một màn mưa dày đặc, ngôi nhà chưa kịp gia cố đã bị tốc mái, nước mưa dội vàp nhà, dội vào bà và dội vào mèo Mun. Với mái tóc ướt đãm, quần áo bị gió thổi tung, người phụ nữ vội vàng chạy qua nhà bác Tư. Nhưng chưa đi được vài bước, đôi chân bà chững lại, bà nhìn thấy chồng mình, ông đang cười và vươn tay về phía bà. Nước mắt dâng trào, bà hồi tưởng về quá khứ, lần cuối cùng bà nghĩ đến Dương Ly."
      },
      {
        "type": "para",
        "text": "Căn nhà đơn sơ, giản dị chẳng còn, thay vào đó là từng lớp đất đá với những mảnh vụn còn sót lại như đang đè nặng lên tâm hồn non bé. Nó đã chẳng thể gặp mẹ vào thời khắc cuối cùng. Ai biết được mẹ đã rời xa nó khi nó đang ngồi học, đang trò chuyện với bạn bè hay làm những công việc rất đỗi bình thường. Dương Ly như rơi vào tuyệt vọng. Mẹ chẳng chờ nó kịp lớn để đưa mẹ xuống tỉnh dù chỉ một lần, được ăn những món ngon mà mẹ chưa từng dám ăn, được ở tong một ngôi nhà kín gió, được tận hưởng khoảnh khắc ấm cúng bên bàn ăn và cùng xem thời sự. Con bé lặng nhìn thi hài của mẹ với đôi mắt vô hồn và lòng quặn thắt. Suốt một tuần liền Dương Ly chịu tang mẹ, gương mặt nó trở nên hốc hác khi phải tất bận lo hậu sự và chẳng ăn uống được gì, sức khoẻ thì ngày một giảm sút. Nhớ mẹ nhiều thương mẹ nhiều nhưng với Ly vẫn phải trở lại với cuộc sống hằng ngày. Một cuộc sống vốn dĩ đã vắng bóng cha nay lại thiếu đi cả tình thương của mẹ."
      },
      {
        "type": "para",
        "text": "Nhiều năm sau đó, Ly tốt nghiệp một trường đại học danh giá và trờ thành một cô kỹ sư trẻ tuổi. Trong một lần được giao phụ trách dự án ở Lào Cai và trùng hợp thay nơi cô đến khảo sát thực địa lại chính là ngôi làng khi xưa cô từng sinh sống, căn nhà gỗ đã bị sụp đổ nay được thay thế bởi khu nghỉ dưỡng rộng lớn mang phong cách Á-Âu."
      },
      {
        "type": "para",
        "text": "- Đã phát triển như này rồi sao? - Cô thầm nghĩ. Bước chân dừng lại, một cây lê với từng chùm hoa trắng xoá nằm ngay trong góc vườn thu hút ánh nhìn của cô."
      },
      {
        "type": "para",
        "text": "Bông hoa ấy lại làm cô nhớ mẹ rồi. Nhớ những ngày được cùng mẹ ngắm hoa lê trong cái thời tiết se lạnh của đầu xuân này. Mọi thứ đều đã thay đổi, chỉ có kỉ niệm là vẫn còn mãi."
      },
      {
        "type": "para",
        "text": "- Đẹp lắm đúng không? Khi vừa đến ta đã thấy nó mọc ở đây nên quyết định làm một khu vườn luôn đó. – Một người phụ nữ trung niên cất tiếng."
      },
      {
        "type": "para",
        "text": "Ly giật mình dần thoát ra khỏi vùng ký ức, cô ngước nhìn người bên cạnh, và đứng chết lặng. Dưới gốc cây lê, nắng sớm mai tràn lên mái tóc, cánh hoa theo gió khẽ chạm lên vai cô và hai con người chưa từng gặp mặt, cô cất tiếng gọi:"
      },
      {
        "type": "para",
        "text": "- Mẹ!"
      }
    ]
  },
  {
    "id": "bk-ve-hon-sa-pa",
    "slug": "ve-hon-sa-pa",
    "title": "Vẽ hồn Sa Pa",
    "genre": "Truyện ngắn",
    "synopsis": "Ánh nắng thu len lỏi qua lớp sương bạc, dần xua tan màn mờ ảo và đánh thức thị trấn Sa Pa yên tĩnh trên triền núi. Trong căn phòng đơn sơ, Vân Uyên - cô học trò nhỏ, lặng…",
    "coverTemplate": "kem-nang",
    "coverImage": "",
    "effect": "sunbeams",
    "hearts": 66,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-nguyenhoangtu",
    "createdAt": "2026-12-09",
    "blocks": [
      {
        "type": "heading",
        "text": "Vẽ hồn Sa Pa"
      },
      {
        "type": "dropcap",
        "text": "Ánh nắng thu len lỏi qua lớp sương bạc, dần xua tan màn mờ ảo và đánh thức thị trấn Sa Pa yên tĩnh trên triền núi. Trong căn phòng đơn sơ, Vân Uyên - cô học trò nhỏ, lặng lẽ ngồi bên cửa sổ, ánh mắt hướng về đỉnh Fansipan đang ẩn mình sau biển sương. Ánh nhìn ấy không chỉ xuất phát từ đôi mắt, mà còn từ một trái tim đang mơ hoạ giấc mơ của chính mình."
      },
      {
        "type": "para",
        "text": "Từ thuở nhỏ, cô đã say mê những váy áo rực rỡ của người H’Mông, Dao, Tày. Sắc chàm sâu hút, sắc đỏ rực như lửa, sắc vàng tươi sáng… mỗi họa tiết thổ cẩm như kể một câu chuyện riêng của núi rừng; từng đường thêu giống như những nét vẽ của quê hương. Những thửa ruộng bậc thang uốn lượn ôm lấy lưng núi, những áng mây nằm yên bên sườn đồi, hay ánh chiều buông xuống bản làng như một khúc hát ru. Cô bé năm ấy chỉ mong được vẽ lại tất cả. Khi lớn lên, cô bắt đầu tự tay thực hiện giấc mơ ấy. Sau mỗi buổi học hay những ngày nghỉ cuối tuần, Vân Uyên mang theo hộp màu nhỏ, cuốn sổ tay đã dày lên theo năm tháng, chiếc bút lông mềm, và một trái tim ngập tràn tình yêu dành cho quê hương để bắt đầu hành trình dài của mình,"
      },
      {
        "type": "para",
        "text": "Bức họa đầu tiên, Vân Uyên vẽ lại đỉnh Fansipan dưới ánh nhìn của một sinh linh nhỏ bé muốn chạm tới những điều to lớn, những ước mơ xa vời. Bước chân đầu tiên là Thác Bạc. Nước từ trên cao đổ xuống, tung bọt trắng xóa, tạo màn sương mát lạnh phủ quanh. Cô ngồi trên mỏm đá ẩm, nhìn từng tia nước rơi rồi phác lại dáng chảy mạnh mẽ bằng những nét màu xanh xám. Mỗi giọt như ánh bạc nhảy múa trên giấy. Rời đi, cô đến Ngũ Chỉ Sơn, năm đỉnh núi dựng đứng tựa bàn tay khổng lồ vươn lên trời cao. Cô ngồi dưới chân núi, từng đường gân đá già nua, gió trườn qua các đỉnh, kéo mây về, che rồi lại mở ra những mảng trời xanh biếc. Bản Cát Cát đắm mình trong tiếng khung cửi đều đều. Cô dừng lại rất lâu bên một người phụ nữ H’mông đang dệt. Những sợi vải chàm nhuộm như ánh đêm, từng đường nét tỉ mỉ, mềm mại trở thành họa tiết trên trang giấy. Ở đâu, cô cũng hỏi chuyện. Người già kể về mùa săn mây; thiếu nữ nói về đêm hội Gầu Tào; trẻ nhỏ ríu rít khoe chiếc vòng bạc nhỏ bên cổ tay. Uyên ghi lại những câu chuyện đó trong sổ tay, rồi biến chúng thành hình ảnh."
      },
      {
        "type": "para",
        "text": "Một ngày tháng Mười Một, Vân Uyên ngồi vẽ dưới mái hiên ở Tả Giàng Phìn. Mùa lúa qua rồi, ruộng chỉ còn màu nâu của đất và mạ non xanh biếc. Gió đem theo mùi đất mới khiến cô cảm thấy như đang nghe hơi thở của đất. Một bà cụ đi ngang, dừng lại hỏi khẽ:"
      },
      {
        "type": "para",
        "text": "- Cháu vẽ gì đấy?"
      },
      {
        "type": "para",
        "text": "- Dạ, cháu đang vẽ quê hương mình ạ."
      },
      {
        "type": "para",
        "text": "Bà cụ mỉm cười hiền hậu. Cụ nhìn bức tranh rồi gật đầu. Cô thấy trong mắt cụ như có niềm tự hào lặng lẽ."
      },
      {
        "type": "para",
        "text": "Ở bản Nậm Cang, lũ trẻ hiếu kỳ vây lấy cô. Chúng cười giòn tan trong nắng chiều, hỏi liên tục:"
      },
      {
        "type": "para",
        "text": "- Chị ơi, vẽ gì đó?"
      },
      {
        "type": "para",
        "text": "- Chị ơi, đẹp quá!"
      },
      {
        "type": "para",
        "text": "Vân Uyên mỉm cười:"
      },
      {
        "type": "para",
        "text": "- Các em có yêu quê hương mình không?"
      },
      {
        "type": "para",
        "text": "Lũ trẻ đồng thanh trả lời:"
      },
      {
        "type": "para",
        "text": "- Dạ có ạ!"
      },
      {
        "type": "para",
        "text": "Vân Uyên rạng rỡ:"
      },
      {
        "type": "para",
        "text": "- Các em cùng chị vẽ tranh nha! Mỗi đứa chấm tay vào màu và đặt lên bức tranh nét tay của chính mình đi nào"
      },
      {
        "type": "para",
        "text": "Lũ trẻ phá lên cười, để lại màu màu sắc trên những mảng tranh."
      },
      {
        "type": "para",
        "text": "Ở Sín Chải, khi cô đang hoàn thành bức tranh, trời bỗng tối sầm, gió thổi mạnh rồi mưa trút xuống. Giá vẽ bị quật ngã, màu loang ra thành dòng; giấy bị xé rách. Vân Uyên hoảng hốt dựng tranh lên, gió tiếp tục thổi bay những tác phẩm khác, cô vật vã nhặt lại những gì có thể, có bức tranh bay rất xa, có bức bay xuống suối, có bức bị cành cây đâm vào mà xé rách. Cô ôm tranh mà nước mắt hòa với mưa. Một người dân chạy tới, dìu cô vào mái hiên ấm. Vân Uyên sốt li bì hai ngày, mơ hồ trong hơi sương lạnh. Chàng trai dáng người mảnh khảnh, ánh mắt hiền, chăm cô lặng lẽ. Người dân nô nức gọi nhau đi tìm tranh, có bức bị nhoè hết màu, có bức bị rách, có bức ướt đẫm nước, có bức thì mất. Nhìn từng tờ giấy hư hỏng, cô thất thần, băn khoăn trước lựa chọn từ bỏ hay tiếp tục:"
      },
      {
        "type": "para",
        "text": "- Mình… mình đã mất hết rồi sao? Mình… mình có nên từ bỏ không?"
      },
      {
        "type": "para",
        "text": "Chàng trai đó tiến tới gần an ủi:"
      },
      {
        "type": "para",
        "text": "- Tranh hỏng thì có thể vẽ lại, màu mất rồi vẫn có thể mua thêm. Nhưng ước mơ… một khi buông bỏ, sẽ khó tìm lại lắm. Em hãy tin vào chính mình, và đừng đánh mất điều đẹp nhất trong trái tim."
      },
      {
        "type": "para",
        "text": "Nghe lời đó, Vân Uyên chợt bừng tỉnh:"
      },
      {
        "type": "para",
        "text": "- Đúng rồi! Mình có thể tiếp tục, mình không thể từ bỏ!"
      },
      {
        "type": "para",
        "text": "Cô ngẩng cao đầu:"
      },
      {
        "type": "para",
        "text": "- Cháu cảm ơn các bác đã giúp đỡ. Cảm ơn anh đã chăm sóc. Em sẽ tiếp tục bước đi trên cuộc hành trình của mình."
      },
      {
        "type": "para",
        "text": "Khi rời đi, cô chưa kịp hỏi tên người đã giúp mình."
      },
      {
        "type": "para",
        "text": "Đến Tả Van, cô ngồi hàng giờ trước cảnh núi mờ trong nắng. Sau nhiều nét, bức tranh gần hoàn thiện, là một trong những tác phẩm cô tâm đắc nhất. Người lớn trẻ nhỏ vây quanh, trầm trồ khen. Một cậu bé rụt rè đưa cô bức vẽ nguệch ngoạc - hình một cô gái đang vẽ dưới núi. Uyên vui đến bật cười. Nhưng vô ý, cô khẽ quệt tay, làm loang màu trên bức tranh của mình. Cô chết lặng, đó là tờ giấy cuối cùng. Những đứa trẻ nhìn nhau, rồi chạy biến vào con ngõ nhỏ. Chẳng lâu sau, chúng trở lại cùng một chàng trai trẻ."
      },
      {
        "type": "para",
        "text": "- Đây là “tờ giấy” bọn trẻ làm từ lá. Em thử xem nhé."
      },
      {
        "type": "para",
        "text": "Anh tên Tú Thanh. Nét mặt bình thản, giọng nói nhẹ như gió. Uyên tò mò. Anh hướng dẫn cách khắc lên lá: cách cầm dao, lực mạnh nhẹ, cách tạo sáng tối. Một tuần, Vân Uyên nắm vững cách khắc lá. Ba ngày, Uyên hoàn thành bức tranh kì lạ và tự nhiên. Lá khô chuyển sắc nâu, đường khắc mảnh tạo thành hình núi và bản làng. Cô giữ bức tranh mà như ôm cả mùi rừng."
      },
      {
        "type": "para",
        "text": "Từ đó, cái tên Tú Thanh như một đường nét mềm trong hành trình của cô."
      },
      {
        "type": "para",
        "text": "Cuối cùng, chuyến đi khép lại nơi bắt đầu: đỉnh Fansipan. Mây phủ dưới chân; Sa Pa mở ra mênh mông. Trên đỉnh, Uyên ngồi thật lâu. Gió thổi bay vài lọn tóc mang hương thơm trời đất."
      },
      {
        "type": "para",
        "text": "Đang vẽ, cô nghe giọng nói quen thuộc:"
      },
      {
        "type": "para",
        "text": "-Vân Uyên!"
      },
      {
        "type": "para",
        "text": "Cô quay lại. Tú Thanh đứng đó, mỉm cười. Anh kể: anh là nhiếp ảnh gia, đã dõi theo cô từ Cát Cát, lặng lẽ chụp từng khoảnh khắc cô vẽ, từng giọt mưa trên tóc, từng nụ cười thả vào gió. Và anh chính là người chăm cô ở Sín Chải ngày mưa lớn ấy. Cả hai bật cười giữa không gian mênh mông. Cô tiếp tục vẽ; còn anh, chụp lại dáng cô ngồi giữa trời và mây. Hai con người, một người họa lại sapa từ nơi gọi là “nóc nhà”. Một người chụp lại từng khắc của con người có trái tim nghệ thuật nồng cháy."
      },
      {
        "type": "para",
        "text": "Chín tháng trôi qua. Trong căn phòng nhỏ của Vân Uyên, những bức tranh được treo đầy: bức còn vệt bùn nơi Sín Chải; bức rách nát vì gió; bức khắc lá mộc mạc. Cuốn sổ tay đã dày đặc chữ và hình, như một cuốn nhật ký của núi rừng - đất trời."
      },
      {
        "type": "para",
        "text": "Vân Uyên bắt tay vào bức vẽ lớn nhất đời mình. Cô chắt lọc từng nét từ chuyến đi: ruộng bậc thang chuyển mùa; lá rừng khẽ rung trong tranh; áng mây che phủ đỉnh núi chót vót;…"
      },
      {
        "type": "para",
        "text": "Sau ba tháng miệt mài, nỗ lực. Vân Uyên - cô gái với khát khao vẽ lại từng nét đẹp của quê hương mình, bức tranh chứa đựng cả trời đất, con người Sapa đã hoàn thiện. Vân Uyên đứng ngắm nhìn thành quả từ lúc bắt đầu đến khi hoàn thành đã tròn một năm. Bức tranh không chỉ là màu sắc, bố cục, hay tài năng, mà là kết tinh của từng bước chân, từng giọt mồ hôi, từng ánh nhìn, từng khó khăn Vân Uyên đã gặp trên hành trình. Cho tới khi tốt nghiệp, bức tranh ấy được đặt lên kệ trưng bày tại triển lãm tranh Lào Cai. Trong khán phòng rực rỡ, xung quanh đặt nhưng bức ảnh chụp về một cô gái cặm cụi vẽ tranh, mỗi địa điểm là một bức họa mang hồn thiên nhiên và văn hóa nơi đó. Dưới ánh đèn vàng rực rỡ, giữa những tiếng xì xào, Tú Thanh bước lên phát biểu:"
      },
      {
        "type": "para",
        "text": "- Kính thưa quý vị!"
      },
      {
        "type": "para",
        "text": "- Có một cô gái trẻ tuổi đã tự mình đi qua từng bản làng; qua từng gió bão, nỗi cô đơn; chịu đựng bao nhiêu khó khăn."
      },
      {
        "type": "para",
        "text": "- Để vẽ được một bức tranh mang trong mình linh hồn của quê hương cô!"
      },
      {
        "type": "para",
        "text": "- Giờ đây bức tranh ấy đã được đặt tại đây để mọi người chiêm ngưỡng!"
      },
      {
        "type": "para",
        "text": "Tú Thanh kéo tấm vải đỏ ra. Bóng dáng Sapa dần hiện lên trước sự chứng kiến của bao con mắt. Khi nhìn vào, bản thân như đang ở trong chính bức tranh đó - thật “sống động”. Cảm nhận sâu hơn như đang hòa mình vào thiên nhiên nơi gặp gỡ đất trời và chìm đắm trong bản sắc dân tộc Sapa. Vân Uyên đứng im lặng nhìn quanh khán phòng, ánh mặt đặt chân tại bức tranh tâm huyết. Cô khóc, khóc vì xúc động; khóc vì mình đã không bỏ cuộc; khóc vì biết ơn mọi người đã giúp mình trong thời gian qua; khóc vì Tú Thanh, anh cũng không ngại khó khăn luôn theo sau chăm sóc và giúp đỡ cô. Sau một hồi im lặng, Tú Thanh phát biểu:"
      },
      {
        "type": "para",
        "text": "- Các bạn đã thấy đó, bức tranh này mang đậm bản sắc dân tộc và thiên nhiên Sapa."
      },
      {
        "type": "para",
        "text": "- Cô gái nhỏ đã vẽ lên bức tranh này lúc ấy mới chỉ mười bảy tuổi. Giờ đây, xin mời em bước lên bục phát biểu."
      },
      {
        "type": "para",
        "text": "Vân Uyên cố giữ không để rơi lệ. Từng bước chân nhẹ bước lên bục:"
      },
      {
        "type": "para",
        "text": "- Tôi không nghĩ rằng… ước mơ đời mình lại được mọi người đón nhận đến vậy."
      },
      {
        "type": "para",
        "text": "- Tôi không cần những lời khen hay chê. Tôi chỉ biết, tôi đã cống hiến hết mình để thực hiện được ước mơ thuở bé."
      },
      {
        "type": "para",
        "text": "- Giờ đây, đứng trước mọi người, tôi đặt tên cho bức tranh này là “Hồn Sapa”…"
      }
    ]
  },
  {
    "id": "bk-duong-dai-van-buoc",
    "slug": "duong-dai-van-buoc",
    "title": "Đường Dài Vẫn Bước",
    "genre": "Thơ",
    "authorId": "u-lephuonganh",
    "coverTemplate": "phuong-do",
    "coverImage": "",
    "effect": "rainbow",
    "hearts": 64,
    "status": "published",
    "createdAt": "2026-12-08",
    "reviewNote": "",
    "synopsis": "Có những ngày lòng nặng tựa đá, Giấu niềm đau sau nét chữ nhạt nhòa. Trang vở mở, hồn như buông thả, Giữa dòng đời, lòng vẫn xót xa.",
    "blocks": [
      {
        "type": "heading",
        "text": "Đường Dài Vẫn Bước"
      },
      {
        "type": "poem",
        "text": "Có những ngày lòng nặng tựa đá,\nGiấu niềm đau sau nét chữ nhạt nhòa.\nTrang vở mở, hồn như buông thả,\nGiữa dòng đời, lòng vẫn xót xa.\n\nCó những lúc muốn về ngày bé,\nNghe mẹ ru bên mái hiên nhà.\nQuên giông bão, quên đời dâu bể,\nNgủ yên lành trong tiếng mẹ xa.\n\nĐèn còn sáng giữa đêm tĩnh lặng,\nEm bên trang sách thức canh dài.\nDẫu phía trước đường xa mưa nắng,\nVẫn tin ngày mai nắng ban mai.\n\nRồi giông bão cũng dần đi khuất,\nNắng hong khô những giọt lệ buồn.\nEm sẽ thấy sau ngàn thử thách,\nMầm xanh vươn mình đón bình minh."
      }
    ]
  },
  {
    "id": "bk-lao-cai-vuon-toi-tuong-lai",
    "slug": "lao-cai-vuon-toi-tuong-lai",
    "title": "Lào Cai - vươn tới tương lai",
    "genre": "Thơ",
    "synopsis": "Lào Cai rực sáng trời mây, Núi non mở lối, sông đầy phù sa. Ruộng bậc xanh ngắt bao la, Tiếng khèn vọng núi chan hòa tình thương. Phố trẻ sáng ánh công trường, Đường cao…",
    "coverTemplate": "phuong-do",
    "coverImage": "",
    "effect": "fireflies",
    "hearts": 77,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-nguyenlinhdan",
    "createdAt": "2026-12-04",
    "blocks": [
      {
        "type": "heading",
        "text": "Lào Cai - vươn tới tương lai"
      },
      {
        "type": "poem",
        "text": "Lào Cai rực sáng trời mây,\nNúi non mở lối, sông đầy phù sa.\nRuộng bậc xanh ngắt bao la,\nTiếng khèn vọng núi chan hòa tình thương.\nPhố trẻ sáng ánh công trường,\nĐường cao tốc nối muôn phương giao hòa.\nChợ vùng rộn tiếng ngân nga,\nNgười vui xây dựng, nở hoa cuộc đời.\nEm đi giữa nắng vàng tươi,\nNghe trong tiếng gió vọng lời cha ông.\nHọc hành vun đắp ước mong,\nMai sau em sẽ góp công dựng đời.\nTừ miền biên viễn xa xôi,\nLào Cai vươn cánh – rạng ngời tương lai!"
      }
    ]
  },
  {
    "id": "bk-chiec-ao-len-mau-xam-tro",
    "slug": "chiec-ao-len-mau-xam-tro",
    "title": "Chiếc Áo Len Màu Xám Tro",
    "genre": "Truyện ngắn",
    "authorId": "u-hoangkhanhlinh",
    "coverTemplate": "hong-dao",
    "coverImage": "",
    "effect": "sunbeams",
    "hearts": 25,
    "status": "published",
    "createdAt": "2026-11-27",
    "reviewNote": "",
    "synopsis": "Sáng cuối tuần, xóm tập thể cũ chìm trong làn sương mỏng mang hơi lạnh đầu mùa. Bà Tần ngồi ở góc ban công tầng ba, đôi tay gầy gộc với những đốt xương gồ lên tỉ mẩn gỡ từng gút len xù. Cuộn len màu xám…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Sáng cuối tuần, xóm tập thể cũ chìm trong làn sương mỏng mang hơi lạnh đầu mùa. Bà Tần ngồi ở góc ban công tầng ba, đôi tay gầy gộc với những đốt xương gồ lên tỉ mẩn gỡ từng gút len xù. Cuộn len màu xám tro, màu của vôi tường bong tróc, của những ngày xưa cũ."
      },
      {
        "type": "para",
        "text": "Mấy hôm nay trời trở gió, cái lạnh luồn qua khe cửa gỗ mục, gõ nhịp lắc cắc vào giấc ngủ chập chờn của tuổi già. Bà Tần chợt nhớ tới Nam. Thằng cháu nội năm nay vào đại học, tuần trước về thăm nhà chỉ mặc mỗi chiếc áo khoác gió mỏng dính. Nó bảo trẻ con giờ chẳng ai mặc áo len tự đan nữa, trông \"sến\" mà lại cồng kềnh. Mông lung nghĩ, tay bà vẫn thoăn thoắt đan. Những mũi đan đều đặn, tỉ mẩn như gói ghém từng chút hơi ấm gom góp được từ những ngày thu muộn."
      },
      {
        "type": "para",
        "text": "Dưới sân tập thể có tiếng bước chân xào xạc trên lá khô, rồi tiếng gọi quen thuộc"
      },
      {
        "type": "para",
        "text": "– Bà nội ơi!"
      },
      {
        "type": "para",
        "text": "Bà Tần giật mình, chiếc kim đan bằng tre suýt rơi khỏi tay. Nam xỏ đôi dép lê nhảy phắt lên bậc cầu thang, tay xách chiếc túi nilong đỏ. Tình huống bất ngờ này làm bà lúng túng. Lẽ ra tuần này nó không về, vì trùng lịch thi giữa kỳ."
      },
      {
        "type": "para",
        "text": "Bà lật đật giấu cuộn len xám vào sau chiếc gối dựa đã sờn vải, đứng dậy mở cửa"
      },
      {
        "type": "para",
        "text": "– Sao bảo tuần này thi, không về được cơ mà?"
      },
      {
        "type": "para",
        "text": "– Hủy buổi thi sáng nay vì thầy giáo bận đột xuất bà ạ. Con tạt về lấy cái ổ cứng, tiện mua cho bà gỏi cuốn đầu phố đây!"
      },
      {
        "type": "para",
        "text": "Nam cười toe toét, lao vào nhà như một cơn gió. Căn phòng nhỏ chốc lát ồn ào hẳn lên. Nhìn dáng nó gầy gộc, cổ áo phông xộc xệch co rút lại vì lạnh, lòng bà Tần chợt nhói lên một nỗi xót xa vô hình."
      },
      {
        "type": "para",
        "text": "Thằng bé cứ thế lớn lên, nhanh như cây xà cừ ngoài ban công dạo nào còn thấp lè tè nay đã vượt quá tầng ba. Nó lao vào thế giới của máy tính, của những dự án, của bạn bè năng động. Cái không gian nhỏ hẹp, đầy mùi dầu gió và lá khô này dường như bắt đầu chật chội đối với nó. Giá mà nó chịu mặc cái áo len bà đan. Dù màu xám tro này hơi trầm, nhưng len cừu cũ này ấm lắm, ngày xưa bố nó đi học xa cũng nhờ chiếc áo này mà vượt qua mấy mùa đông rét căm căm . Giờ tụi trẻ chỉ thích áo phao, áo hoodie mua ngoài shop. Đan xong chắc lại vứt xó thôi. Nghĩ thế, bà bỗng thấy tim mình hẫng đi một nhịp."
      },
      {
        "type": "para",
        "text": "Nam đặt bọc bánh xuống bàn, ánh mắt vô tình lướt qua góc ghế chiếc gối dựa bị lệch, lòi ra một phần cuộn len xám tro cùng đôi kim đan tre bóng nhẵn."
      },
      {
        "type": "para",
        "text": "Thì ra bà vẫn đang đan."
      },
      {
        "type": "para",
        "text": "Nam đứng khựng lại. Căn phòng tĩnh lặng đến mức nghe rõ tiếng chiếc đồng hồ con gà đếm nhịp tạch tạch trên tường. Cậu nhìn bờ vai còng của bà, nhìn đôi bàn tay chai sạn đang cố giấu đi vết thương nhỏ ở ngón trỏ vết xước do đầu kim đan đâm phải lúc nãy. Một cảm giác tội lỗi êm ái tràn qua tâm trí Nam. Tuần trước, cậu đã gạt phắt ý định đan áo của bà chỉ vì sợ lũ bạn cùng lớp trêu là \"ông cổ\". Cậu đâu biết rằng, đằng sau sự từ chối vô tư ấy là những đêm bà thức gỡ từng đoạn len cũ, miệt mài đan rồi lại tháo vì sợ không vừa size áo hiện tại của đứa cháu."
      },
      {
        "type": "para",
        "text": "– Bà lại thức đêm đan áo đấy à? Nam cất tiếng, giọng chùng xuống"
      },
      {
        "type": "para",
        "text": "– Đâu có... Bà đan nốt cái khăn dở dang thôi"
      },
      {
        "type": "para",
        "text": "Bà Tần giật mình, cố thu cuộn len lại. Nam tiến lại gần, ngồi xuống chiếc ghế đẩu gỗ đối diện. Cậu nhẹ nhàng cầm lấy cuộn len màu xám tro trong tay bà. Màu xám tro – màu áo mà cậu từng chê là cũ kỹ, hóa ra lại mịn và ấm đến thế khi chạm vào lòng bàn tay."
      },
      {
        "type": "para",
        "text": "– Bà đan cho con đi. Áo khoác ngoài của con rộng lắm, mặc thêm áo len này bên trong là vừa khít. Tuần sau đi thực tập đêm ở ngoại thành, rét lắm bà ạ."
      },
      {
        "type": "para",
        "text": "Bà Tần ngước lên, đôi mắt mờ đục ánh lên những vệt sáng lấp lánh"
      },
      {
        "type": "para",
        "text": "– Thật không? Thằng này lại khéo diễn! Thật sự chịu mặc à?"
      },
      {
        "type": "para",
        "text": "– Thật mà bà! Tay bà đan thì đẹp nhất xóm rồi, đứa nào chê con đánh cho phát!"
      },
      {
        "type": "para",
        "text": "Bà Tần phì cười, vạt áo bông rung rung. Bà đỡ lấy cuộn len từ tay Nam, lại xỏ kim đan. Nhịp đan lách cách lại vang lên, lần này đều đặn và vang trong trẻo hơn. Dưới ánh nắng thu bắt đầu hanh hao rót qua ô cửa kính, cuộn len màu xám tro như khoác lên một lớp ánh kim ấm áp, lặng lẽ gắn kết hai thế hệ trong căn phòng khu tập thể cũ kỹ."
      }
    ]
  },
  {
    "id": "bk-tia-nang-tren-den-thang",
    "slug": "tia-nang-tren-den-thang",
    "title": "Tia nắng trên Dền Thàng",
    "genre": "Truyện ngắn",
    "synopsis": "Sáng sớm ở Dền Thàng, mây trắng lững lờ vắt ngang những triền núi. Hơi sương còn đọng trên mái nhà gỗ, phản chiếu thứ ánh sáng nhàn nhạt của bình minh. Tiếng gà gáy vọng…",
    "coverTemplate": "troi-som",
    "coverImage": "",
    "effect": "butterflies",
    "hearts": 59,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-lauthisinh",
    "createdAt": "2026-11-27",
    "blocks": [
      {
        "type": "heading",
        "text": "Tia nắng trên Dền Thàng"
      },
      {
        "type": "dropcap",
        "text": "Sáng sớm ở Dền Thàng, mây trắng lững lờ vắt ngang những triền núi. Hơi sương còn đọng trên mái nhà gỗ, phản chiếu thứ ánh sáng nhàn nhạt của bình minh. Tiếng gà gáy vọng qua thung lũng, hòa trong tiếng suối róc rách - âm thanh quen thuộc mà ấm áp của một vùng quê vùng cao Lào Cai. Trong căn nhà nhỏ, nơi khói bếp còn quấn quanh mái lá, cô gái trẻ đang khẽ xếp lại những quyển sách y học. Trên bàn, một tấm thẻ sinh viên mới của trường Đại học Y Dược Thái Nguyên nằm gọn gàng bên chiếc khăn Piêu đã cũ. Cô mỉm cười - nụ cười trong vắt như nắng đầu ngày."
      },
      {
        "type": "para",
        "text": "Sấy - cô gái người Mông năm nào ở thôn Dền Thàng 1, giờ đã thực hiện được một phần ước mơ của mình: bước vào cánh cửa đại học, nơi em nuôi dưỡng khát vọng trở thành bác sĩ để quay về chữa bệnh cho dân bản. Thuở nhỏ, Dền Thàng quanh năm mây phủ, con đường đến trường dốc trơn và dài đến mức nhiều hôm Sấy phải đi từ khi trời còn mờ sáng. Ba mẹ em quanh năm làm ruộng, mùa gặt xong lại trông vào vài gùi ngô phơi. Thế nhưng, trong ánh mắt khắc khổ của họ, chưa bao giờ thiếu niềm tin vào cái chữ. “Con học đi, Sấy à. Cái chữ sẽ đưa con ra khỏi sương mù.” Lời nói của cha ngày ấy như ngọn lửa sưởi ấm em giữa giá lạnh vùng cao."
      },
      {
        "type": "para",
        "text": "Ở trường, Sấy là cô học trò nhỏ nhắn nhưng đầy nghị lực. Mỗi mùa đông, tay em nứt nẻ vì rét, nhưng vẫn cặm cụi ghi từng công thức sinh học. Những đêm mất điện, em nhóm đèn dầu học bài, ánh sáng vàng vọt phản chiếu lên đôi mắt sáng long lanh niềm tin. Từ năm lớp 9, Sấy đã đạt giải Nhì môn Sinh học cấp tỉnh. Rồi giải Ba, giải Nhì, và đến năm lớp 12, em vươn lên giành giải Nhất cấp tỉnh, thành tích đầu tiên trong lịch sử của trường. Nhưng đối với Sấy, những tấm giấy khen không phải để khoe, mà là những bước nhỏ trong hành trình đến gần hơn với ước mơ."
      },
      {
        "type": "para",
        "text": "Có lần cô hỏi: \"Sấy, học xong em muốn đi làm gì?\" Sấy mỉm cười rạng rỡ trả lời: \"Dạ thưa cô, em muốn học Y ạ, để về khám bệnh cho bà con mình. Ở bản em còn nhiều người không có điều kiện đi bệnh viện xa cô ạ!” Câu nói giản dị ấy khiến cô giáo chủ nhiệm xúc động đến rơi nước mắt. Năm đó, khi biết tin mình đỗ vào Đại học Y Dược Thái Nguyên, Sấy òa khóc giữa sân trường. Nước mắt không chỉ vì hạnh phúc, mà vì em biết đằng sau tấm giấy báo ấy là bao năm gian khó của gia đình, là bàn tay chai sạn của cha, là những đêm mẹ ngồi vá áo bên bếp lửa chờ con học bài."
      },
      {
        "type": "para",
        "text": "Ngày rời Dền Thàng xuống xuôi nhập học, mẹ dúi vào tay em một túi ngô rang và mảnh vải thêu hình bông hoa lan rừng: “Con mang đi, để nhớ mùi núi. Khi nào mệt, nhìn nó mà vững lòng con nhé.” Em gật đầu, ôm mẹ thật lâu, nghe trong tiếng gió rì rào là lời hứa của chính mình: “Con sẽ trở về.”"
      },
      {
        "type": "para",
        "text": "Ở Thái Nguyên, giữa thành phố đông đúc và nhịp sống hối hả, cô sinh viên người Mông vẫn giữ trong tim hình ảnh núi rừng quê hương. Ban ngày lên giảng đường, tối đến Sấy làm thêm tại phòng thí nghiệm, vừa học vừa tích góp tiền trang trải học phí. Dẫu vất vả, nhưng chưa khi nào em để nụ cười tắt trên môi. Bạn cùng lớp thường hỏi: “Sấy ơi, học Y cực thế, có bao giờ cậu thấy nản không?” Sấy chỉ lắc đầu, mỉm cười: “Tớ quen với con dốc dài ở bản rồi. Dốc cao thì leo chậm, nhưng chắc chắn sẽ tới đỉnh.” Năm hai đại học, Sấy đăng ký tham gia đội tình nguyện “Áo trắng vùng cao” – chương trình đưa sinh viên Y đến khám bệnh cho người dân tại các xã biên giới. Khi đoàn đặt chân tới Mường Khương, em xúc động khi nghe tiếng khèn, thấy những khuôn mặt rám nắng quen thuộc như ở Dền Thàng."
      },
      {
        "type": "para",
        "text": "Bàn tay em run run khi đo huyết áp cho một cụ già."
      },
      {
        "type": "para",
        "text": "- “Cháu là người Mông à?” – cụ hỏi."
      },
      {
        "type": "para",
        "text": "- “Dạ, cháu là người Dền Thàng, Bát Xát.”"
      },
      {
        "type": "para",
        "text": "Cụ mỉm cười, mắt nhòa đi: “Vậy là bản mình có bác sĩ rồi!” Câu nói ấy khiến lòng Sấy như bừng sáng. Em hiểu rằng con đường mình đi, dù dài và nhiều gian khổ, vẫn đáng giá vô cùng — vì nó không chỉ dành cho em, mà cho cả quê hương."
      },
      {
        "type": "para",
        "text": "Mỗi lần nghỉ hè, Sấy lại trở về bản. Dọc con đường đất cũ, em thấy Dền Thàng đã khác: có lớp học mới, có điện sáng đến từng nhà, có những đứa trẻ tung tăng hát giữa sân trường. Sấy ghé thăm trường cũ, tặng mấy em khóa dưới vài cuốn sách Sinh học cũ. “Cố gắng nhé, đừng để giấc mơ chỉ nằm trên giấy,” em nói, nụ cười hiền như nắng. Buổi chiều, đứng trên đỉnh đồi nhìn xuống thung lũng, em khẽ nhắm mắt. Trong gió thoảng, tiếng khèn Mông vang lên dìu dặt. Ánh mặt trời nhuộm vàng những nếp nhà, như tô thêm sắc ấm cho quê hương. Tia nắng ấy - cũng như em - lớn lên từ sương gió, nhưng mang trong mình sức sống bền bỉ của núi rừng."
      },
      {
        "type": "para",
        "text": "Sấy với ngọn lửa tri thức và tình yêu quê hương mãnh liệt, từ bản làng nghèo giữa mây núi Bát Xát, em đã vượt qua bao dốc đèo để chạm đến cánh cửa đại học, mang theo khát vọng trở thành bác sĩ, chữa lành cho những người dân nơi bản làng."
      },
      {
        "type": "para",
        "text": "Hành trình của em không chỉ là hành trình của một cô gái, mà là biểu tượng cho cả thế hệ trẻ vùng cao Lào Cai - những người đang thắp sáng tương lai bằng niềm tin, bằng nghị lực, bằng ánh sáng của tri thức. Và ở nơi miền núi ấy, mỗi khi tia nắng sớm rọi qua lớp sương mù Dền Thàng, người ta lại thấy bóng dáng cô gái nhỏ với ánh mắt sáng rực — như chính ước mơ đang vươn lên cùng đất trời Lào Cai."
      }
    ]
  },
  {
    "id": "bk-chiec-coi-cu",
    "slug": "chiec-coi-cu",
    "title": "Chiếc còi cũ",
    "genre": "Truyện ngắn",
    "authorId": "u-nguyenducvan",
    "coverTemplate": "xanh-ngoc",
    "coverImage": "",
    "effect": "petals",
    "hearts": 81,
    "status": "published",
    "createdAt": "2026-11-26",
    "reviewNote": "",
    "synopsis": "Chiếc tủ gỗ của mẹ kêu lên một tiếng khô khốc khi tôi kéo ngăn cuối cùng ra. Bụi bay thành một vệt mỏng trong nắng chiều. Bên dưới mấy chiếc khăn tay đã ngả màu, tôi nhìn thấy một vật nhỏ bằng gỗ, sơn…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Chiếc tủ gỗ của mẹ kêu lên một tiếng khô khốc khi tôi kéo ngăn cuối cùng ra. Bụi bay thành một vệt mỏng trong nắng chiều. Bên dưới mấy chiếc khăn tay đã ngả màu, tôi nhìn thấy một vật nhỏ bằng gỗ, sơn xanh, có sợi dây đỏ quấn quanh thân."
      },
      {
        "type": "para",
        "text": "Chiếc còi."
      },
      {
        "type": "para",
        "text": "Tôi tưởng nó đã mất từ lâu."
      },
      {
        "type": "para",
        "text": "Đưa lên lau, tôi nhận ra vết nứt chạy dọc một bên thân còi. Vết nứt ấy có từ ngày tôi làm rơi nó xuống nền sân, trong lúc mải chạy theo chiếc xe đạp của chú Ba công an khu phố. Khi ấy tôi mới mười một tuổi, nhưng đã biết chắc sau này mình sẽ mặc bộ quân phục màu xanh."
      },
      {
        "type": "para",
        "text": "Ngày đó, cứ mỗi buổi chiều, chú Ba lại đi tuần qua con ngõ. Chú có đôi giày đen bóng, chiếc mũ kêpi luôn ngay ngắn và giọng nói trầm, ấm. Hễ thấy trẻ con đá bóng giữa đường, chú chỉ cần huýt sáo một tiếng là chúng tôi chạy tản ra. Riêng tôi thì đứng lại, ngước nhìn chú với vẻ ngưỡng mộ."
      },
      {
        "type": "para",
        "text": "Ông nội mua chiếc còi này cho tôi ở phiên chợ đầu năm. Ông buộc nó vào cổ tôi rồi dặn:"
      },
      {
        "type": "para",
        "text": "“Sau này làm công an, cháu phải thổi cho thật to. Người xấu nghe thì sợ, người tốt nghe thì yên tâm.”"
      },
      {
        "type": "para",
        "text": "Tôi tin lời ông. Tin đến mức chiều nào cũng mặc chiếc áo sơ mi rộng thùng thình của cha, đội chiếc mũ giấy tự gấp, đứng giữa sân chỉ huy lũ trẻ trong xóm. Tôi bắt chúng xếp hàng, phân xử những vụ mất bi, mất dép, rồi nghiêm giọng kết luận ai đúng ai sai. Mỗi lần chiếc còi phát ra ba tiếng ngắn, đám trẻ lại cười lăn, còn ông nội ngồi bên hiên thì vỗ tay."
      },
      {
        "type": "para",
        "text": "Ba tiếng ngắn. Đó là tín hiệu của chúng tôi."
      },
      {
        "type": "para",
        "text": "Đến năm mười tám tuổi, tôi đăng kí dự thi vào trường công an. Mẹ đem chiếc áo trắng ra giặt từ tối hôm trước. Cha ngồi ngoài hiên, vừa sửa chiếc quạt cũ vừa nói:"
      },
      {
        "type": "para",
        "text": "“Thi cho tốt. Đậu thì nhà mình mở tiệc.”"
      },
      {
        "type": "para",
        "text": "Tôi cười, nhưng trong bụng hồi hộp đến mức nghe rõ tiếng kim đồng hồ chạy."
      },
      {
        "type": "para",
        "text": "Tôi đã không đậu."
      },
      {
        "type": "para",
        "text": "Chỉ thiếu vài điểm. Người ta bảo năm sau thi lại cũng được. Nhưng đúng mùa hè năm ấy, cha tôi đổ bệnh. Căn bệnh kéo dài qua những mùa mưa, lấy đi tiền bạc, sức khỏe và sau cùng là cả tiếng ho quen thuộc trong căn nhà. Tôi đi làm thêm ở xưởng sửa xe, rồi nghỉ học để phụ mẹ. Năm sau, tôi không thi lại nữa. Cuộc sống đẩy tôi từ bệnh viện về cửa hàng, từ tiền thuốc sang tiền điện. Có lúc tôi tự nhủ: người bảo vệ người khác đâu nhất thiết phải mặc quân phục. Nhưng câu nói ấy chỉ như miếng băng dán lên một vết thương."
      },
      {
        "type": "para",
        "text": "Cha mất vào một buổi sáng tháng Chạp. Trước khi đi, ông chỉ kịp nắm tay tôi và nói rất nhỏ:"
      },
      {
        "type": "para",
        "text": "“Đừng nghĩ con đã bỏ cuộc. Có những con đường… chỉ là mình đi bằng cách khác.”"
      },
      {
        "type": "para",
        "text": "Tôi không hiểu câu ấy. Hoặc có lẽ tôi hiểu, nhưng không muốn hiểu."
      },
      {
        "type": "para",
        "text": "Nhiều năm sau, mẹ bị đau lưng, không thể tự dọn căn nhà cũ. Tôi trở về vào một buổi chiều cuối năm để thu xếp đồ đạc trước khi bán nhà. Căn phòng của tôi ngày bé vẫn còn nguyên mấy vết bút chì trên tường. Chiếc móc áo bằng nhựa đã gãy một nửa. Trên nền gỗ, bụi phủ lên tất cả, khiến những ngày xưa cũ trông như một nơi không còn người sống."
      },
      {
        "type": "para",
        "text": "Tôi ngồi xuống bên chiếc tủ, đặt chiếc còi lên lòng bàn tay."
      },
      {
        "type": "para",
        "text": "Thổi thử một tiếng, âm thanh chỉ bật ra khàn khàn rồi tắt. Không còn ba tiếng ngắn. Không còn lũ trẻ chạy tán loạn ngoài sân. Không còn ông nội cười dưới mái hiên. Sao một món đồ nhỏ thế này mà chứa được nhiều năm đến vậy? Hay là những năm tháng ấy vốn chưa bao giờ rời đi, chỉ lặng lẽ nằm im trong ngăn kéo, chờ tôi chạm vào?"
      },
      {
        "type": "para",
        "text": "Mẹ đứng ngoài cửa, hỏi:"
      },
      {
        "type": "para",
        "text": "“Con còn giữ cái đó à?”"
      },
      {
        "type": "para",
        "text": "“Vâng.”"
      },
      {
        "type": "para",
        "text": "“Đồ chơi cũ rồi, đem bỏ đi cho rộng nhà.”"
      },
      {
        "type": "para",
        "text": "Tôi nhìn chiếc còi. Mẹ nói nhẹ tênh, như thể đó chỉ là một mẩu gỗ vô dụng. Nhưng trong mắt mẹ, tôi bỗng thấy cả buổi tối bà ngồi vá áo cho tôi, cả đôi dép cha đặt trước cửa bệnh viện, cả những lần bà quay mặt đi để tôi không thấy mình khóc. Mẹ đã cất chiếc còi không phải vì nó quý. Mẹ cất vì đó là thứ duy nhất còn nguyên hình dáng của giấc mơ mà con trai bà từng có."
      },
      {
        "type": "para",
        "text": "Tôi muốn hỏi mẹ tại sao chưa bao giờ nhắc đến chuyện tôi trượt thi, nhưng cuối cùng chỉ nói:"
      },
      {
        "type": "para",
        "text": "“Con giữ lại nhé mẹ.”"
      },
      {
        "type": "para",
        "text": "Mẹ gật đầu, rồi quay đi. Bóng mẹ nghiêng trên nền nhà, nhỏ hơn rất nhiều so với kí ức của tôi."
      },
      {
        "type": "para",
        "text": "Đúng lúc ấy, ngoài ngõ vang lên tiếng kêu cứu. Một bé trai bị ngã xe, đầu gối trầy xước, còn chiếc xe đạp mắc vào rãnh nước. Tôi chạy ra, dựng xe và đỡ nó ngồi lên bậc cửa. Thằng bé nín khóc khi nhìn thấy chiếc còi xanh trong tay tôi."
      },
      {
        "type": "para",
        "text": "“Chú là công an ạ?”"
      },
      {
        "type": "para",
        "text": "Tôi định bảo không phải. Nhưng nhìn khuôn mặt lấm lem của nó, tôi lại nhớ đến cậu bé mười một tuổi từng đứng nghiêm giữa sân, tin rằng chỉ cần thổi còi là có thể làm mọi thứ ngay ngắn trở lại."
      },
      {
        "type": "para",
        "text": "“Không,” tôi nói. “Chú sửa xe thôi.”"
      },
      {
        "type": "para",
        "text": "“Nhưng chú vừa cứu cháu.”"
      },
      {
        "type": "para",
        "text": "Tôi bật cười. Chiếc còi trong tay bỗng nhẹ đi."
      },
      {
        "type": "para",
        "text": "Tối đó, trước khi rời căn nhà, tôi buộc sợi dây đỏ vào quai túi. Mẹ đứng bên cửa, nhìn tôi thổi thử. Chiếc còi vẫn không phát ra đủ ba tiếng, chỉ có một âm thanh mỏng và đục bay vào khoảng sân vắng."
      },
      {
        "type": "para",
        "text": "Mẹ nói:"
      },
      {
        "type": "para",
        "text": "“Ngày xưa con thổi to lắm.”"
      },
      {
        "type": "para",
        "text": "“Giờ con già rồi mà mẹ.”"
      },
      {
        "type": "para",
        "text": "Mẹ cười. Có thể đó là lần đầu tiên sau nhiều năm tôi thấy mẹ cười mà không cố giấu nỗi buồn."
      },
      {
        "type": "para",
        "text": "Tôi đóng cửa căn nhà cũ. Trong túi áo, chiếc còi va nhẹ vào chùm chìa khóa. Tôi không biết ước mơ năm nào đã mất đi hay chỉ đổi sang một hình dạng khác."
      },
      {
        "type": "para",
        "text": "Ngoài đầu ngõ, một chiếc xe tuần tra chạy qua. Ánh đèn xanh quét lên bức tường cũ rồi vụt tắt."
      },
      {
        "type": "para",
        "text": "Tôi dừng bước, lấy chiếc còi ra. Lần này, tôi không cố thổi thật to."
      },
      {
        "type": "para",
        "text": "Chỉ một tiếng thôi."
      },
      {
        "type": "para",
        "text": "Nhưng ở đâu đó trong buổi tối, tôi nghe như có tiếng ông nội cười, tiếng cha gọi mở cửa, và tiếng một cậu bé đang chạy về phía tương lai của mình."
      }
    ]
  },
  {
    "id": "bk-nam-phut-nua",
    "slug": "nam-phut-nua",
    "title": "Năm Phút Nữa",
    "genre": "Truyện ngắn",
    "authorId": "u-vuhoangduy",
    "coverTemplate": "troi-som",
    "coverImage": "",
    "effect": "birds",
    "hearts": 70,
    "status": "published",
    "createdAt": "2026-11-24",
    "reviewNote": "",
    "synopsis": "Sáu giờ sáng, tiếng chuông báo thức vang lên trong căn phòng nhỏ. Nam thò tay ra khỏi chăn, mò mẫm tìm chiếc điện thoại trên đầu giường. Cậu tắt chuông rồi kéo chăn lên tận cằm.",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Sáu giờ sáng, tiếng chuông báo thức vang lên trong căn phòng nhỏ."
      },
      {
        "type": "para",
        "text": "Nam thò tay ra khỏi chăn, mò mẫm tìm chiếc điện thoại trên đầu giường. Cậu tắt chuông rồi kéo chăn lên tận cằm."
      },
      {
        "type": "para",
        "text": "“Chỉ năm phút nữa thôi…”"
      },
      {
        "type": "para",
        "text": "Ngoài cửa sổ, trời vẫn còn sớm. Ánh sáng nhợt nhạt của buổi sáng len qua khe rèm. Con ngõ trước nhà thỉnh thoảng vang lên tiếng xe máy của những người đi làm sớm."
      },
      {
        "type": "para",
        "text": "Nam nhắm mắt."
      },
      {
        "type": "para",
        "text": "Năm phút sau, chuông lại vang."
      },
      {
        "type": "para",
        "text": "Cậu tắt đi."
      },
      {
        "type": "para",
        "text": "Lần này, Nam không biết mình đã ngủ thêm bao lâu. Đến khi tiếng mẹ gọi từ dưới nhà vọng lên, cậu mới giật mình tỉnh dậy."
      },
      {
        "type": "para",
        "text": "— Nam! Sáu giờ hai mươi rồi đấy!"
      },
      {
        "type": "para",
        "text": "Nam bật dậy."
      },
      {
        "type": "para",
        "text": "— Chết rồi!"
      },
      {
        "type": "para",
        "text": "Cậu vội vàng mặc đồng phục, nhét sách vở vào cặp rồi chạy xuống cầu thang."
      },
      {
        "type": "para",
        "text": "Mẹ đặt bữa sáng lên bàn."
      },
      {
        "type": "para",
        "text": "— Ăn chút gì đã rồi đi."
      },
      {
        "type": "para",
        "text": "— Con muộn rồi mẹ!"
      },
      {
        "type": "para",
        "text": "Nam cầm lấy chiếc bánh mì, vừa ăn vừa chạy ra cửa."
      },
      {
        "type": "para",
        "text": "Mẹ nhìn theo, chỉ kịp nói:"
      },
      {
        "type": "para",
        "text": "— Đi cẩn thận!"
      },
      {
        "type": "para",
        "text": "Cánh cửa đóng lại."
      },
      {
        "type": "para",
        "text": "Nam chạy đến trường trong tiếng thở gấp."
      },
      {
        "type": "para",
        "text": "Cậu đã quen với những buổi sáng như thế."
      },
      {
        "type": "para",
        "text": "Quen với việc tắt chuông báo thức."
      },
      {
        "type": "para",
        "text": "Quen với câu “năm phút nữa”."
      },
      {
        "type": "para",
        "text": "Quen với việc làm bài tập vào phút cuối."
      },
      {
        "type": "para",
        "text": "Và cũng quen với việc tự hứa rằng ngày mai mình sẽ thay đổi."
      },
      {
        "type": "para",
        "text": "Nhưng ngày mai thường không khác ngày hôm qua là bao."
      },
      {
        "type": "para",
        "text": "Buổi tối hôm ấy, Nam ngồi trước bàn học."
      },
      {
        "type": "para",
        "text": "Trên bàn là quyển Toán chưa làm xong, quyển Văn còn nguyên phần bài tập và một chiếc điện thoại đang đặt ngay bên cạnh."
      },
      {
        "type": "para",
        "text": "Nam mở sách."
      },
      {
        "type": "para",
        "text": "Cậu làm được hai bài."
      },
      {
        "type": "para",
        "text": "Đến bài thứ ba, cậu thấy khó."
      },
      {
        "type": "para",
        "text": "Nam cầm điện thoại lên."
      },
      {
        "type": "para",
        "text": "“Mình xem một chút thôi.”"
      },
      {
        "type": "para",
        "text": "Màn hình sáng lên."
      },
      {
        "type": "para",
        "text": "Một video."
      },
      {
        "type": "para",
        "text": "Rồi một video khác."
      },
      {
        "type": "para",
        "text": "Sau đó là tin nhắn trong nhóm lớp."
      },
      {
        "type": "para",
        "text": "Nam trả lời một tin."
      },
      {
        "type": "para",
        "text": "Rồi thêm một tin nữa."
      },
      {
        "type": "para",
        "text": "Khi cậu đặt điện thoại xuống, đồng hồ đã chỉ 10 giờ 15."
      },
      {
        "type": "para",
        "text": "Nam nhìn đống sách vở."
      },
      {
        "type": "para",
        "text": "“Thôi, mai làm.”"
      },
      {
        "type": "para",
        "text": "Cậu đóng sách và đi ngủ."
      },
      {
        "type": "para",
        "text": "Sáng hôm sau, Nam đến lớp với đôi mắt còn ngái ngủ."
      },
      {
        "type": "para",
        "text": "Tiết Toán bắt đầu."
      },
      {
        "type": "para",
        "text": "Thầy giáo phát đề kiểm tra."
      },
      {
        "type": "para",
        "text": "Nam nhìn những câu hỏi trước mặt."
      },
      {
        "type": "para",
        "text": "Cậu biết một số câu."
      },
      {
        "type": "para",
        "text": "Nhưng cũng có những câu khiến cậu ngồi im rất lâu."
      },
      {
        "type": "para",
        "text": "Một câu trong đề giống hệt dạng bài thầy đã cho về nhà."
      },
      {
        "type": "para",
        "text": "Nam nhớ mang máng cách làm."
      },
      {
        "type": "para",
        "text": "Nhưng cậu đã không làm bài tập hôm đó."
      },
      {
        "type": "para",
        "text": "Thời gian trôi qua."
      },
      {
        "type": "para",
        "text": "Tiếng bút của các bạn xung quanh đều đều trên trang giấy."
      },
      {
        "type": "para",
        "text": "Nam nhìn đồng hồ."
      },
      {
        "type": "para",
        "text": "Còn mười phút."
      },
      {
        "type": "para",
        "text": "Cậu cố gắng làm tiếp nhưng không kịp."
      },
      {
        "type": "para",
        "text": "Khi tiếng trống hết giờ vang lên, Nam đặt bút xuống."
      },
      {
        "type": "para",
        "text": "Ba ngày sau, thầy trả bài."
      },
      {
        "type": "para",
        "text": "Nam nhận tờ giấy từ tay thầy."
      },
      {
        "type": "para",
        "text": "Một con số đỏ nằm ở góc trên:"
      },
      {
        "type": "para",
        "text": "4 điểm."
      },
      {
        "type": "para",
        "text": "Cậu nhìn nó rất lâu."
      },
      {
        "type": "para",
        "text": "Nam không buồn vì bài quá khó."
      },
      {
        "type": "para",
        "text": "Cậu buồn vì cậu biết mình có thể làm tốt hơn."
      },
      {
        "type": "para",
        "text": "Nếu hôm ấy cậu chịu làm bài."
      },
      {
        "type": "para",
        "text": "Nếu tối hôm đó cậu không cầm điện thoại."
      },
      {
        "type": "para",
        "text": "Nếu những lần trước cậu không tự nói “mai làm cũng được”."
      },
      {
        "type": "para",
        "text": "Có rất nhiều cái “nếu” xuất hiện trong đầu Nam."
      },
      {
        "type": "para",
        "text": "Nhưng chẳng cái nào thay đổi được con điểm trước mặt."
      },
      {
        "type": "para",
        "text": "Thầy giáo đi xuống cuối lớp rồi quay lại bục giảng."
      },
      {
        "type": "para",
        "text": "— Các em, điểm số hôm nay không nói rằng các em giỏi hay kém. Nó chỉ cho thấy những gì các em đã chuẩn bị trong thời gian vừa qua."
      },
      {
        "type": "para",
        "text": "Nam cúi xuống."
      },
      {
        "type": "para",
        "text": "Câu nói ấy cứ ở trong đầu cậu suốt cả buổi học."
      },
      {
        "type": "para",
        "text": "Chiều hôm đó, Nam về nhà."
      },
      {
        "type": "para",
        "text": "Cậu đặt cặp xuống bàn."
      },
      {
        "type": "para",
        "text": "Chiếc điện thoại vẫn nằm ở đó."
      },
      {
        "type": "para",
        "text": "Màn hình sáng lên."
      },
      {
        "type": "para",
        "text": "Một thông báo mới."
      },
      {
        "type": "para",
        "text": "Nam cầm điện thoại."
      },
      {
        "type": "para",
        "text": "Cậu định mở trò chơi."
      },
      {
        "type": "para",
        "text": "Nhưng bàn tay dừng lại."
      },
      {
        "type": "para",
        "text": "Nam nhìn sang tờ bài kiểm tra 4 điểm đang đặt trên bàn."
      },
      {
        "type": "para",
        "text": "Cậu đặt điện thoại xuống."
      },
      {
        "type": "para",
        "text": "Lần đầu tiên, Nam nhận ra mình không thiếu thời gian."
      },
      {
        "type": "para",
        "text": "Cậu chỉ thường xuyên đưa thời gian của mình cho những thứ không quan trọng."
      },
      {
        "type": "para",
        "text": "Nam mở quyển Toán."
      },
      {
        "type": "para",
        "text": "Cậu bắt đầu làm bài."
      },
      {
        "type": "para",
        "text": "Bài đầu tiên mất gần hai mươi phút."
      },
      {
        "type": "para",
        "text": "Bài thứ hai cậu làm sai."
      },
      {
        "type": "para",
        "text": "Nam bực mình, vò tóc."
      },
      {
        "type": "para",
        "text": "Cậu muốn đóng sách lại."
      },
      {
        "type": "para",
        "text": "Nhưng rồi cậu nhìn đồng hồ."
      },
      {
        "type": "para",
        "text": "Mới 7 giờ 10."
      },
      {
        "type": "para",
        "text": "Nam đọc lại đề."
      },
      {
        "type": "para",
        "text": "Cậu tìm lỗi sai."
      },
      {
        "type": "para",
        "text": "Làm lại."
      },
      {
        "type": "para",
        "text": "Lần này đúng."
      },
      {
        "type": "para",
        "text": "Một cảm giác rất lạ xuất hiện."
      },
      {
        "type": "para",
        "text": "Không phải niềm vui vì đạt điểm cao."
      },
      {
        "type": "para",
        "text": "Mà là cảm giác mình vừa làm được một việc mà trước đây mình thường bỏ cuộc."
      },
      {
        "type": "para",
        "text": "Tối hôm đó, trước khi đi ngủ, Nam lấy một tờ giấy."
      },
      {
        "type": "para",
        "text": "Cậu viết:"
      },
      {
        "type": "para",
        "text": "6 giờ: thức dậy."
      },
      {
        "type": "para",
        "text": "7 giờ tối: học."
      },
      {
        "type": "para",
        "text": "10 giờ: cất điện thoại."
      },
      {
        "type": "para",
        "text": "Nam dán tờ giấy lên góc bàn."
      },
      {
        "type": "para",
        "text": "Cậu nhìn nó vài giây rồi đi ngủ."
      },
      {
        "type": "para",
        "text": "Sáng hôm sau, chuông báo thức vang lên."
      },
      {
        "type": "para",
        "text": "6 giờ."
      },
      {
        "type": "para",
        "text": "Nam mở mắt."
      },
      {
        "type": "para",
        "text": "Bàn tay theo thói quen đưa về phía điện thoại."
      },
      {
        "type": "para",
        "text": "“Năm phút nữa…”"
      },
      {
        "type": "para",
        "text": "Cậu khựng lại."
      },
      {
        "type": "para",
        "text": "Nam nhìn tờ giấy trên bàn."
      },
      {
        "type": "para",
        "text": "Cậu ngồi dậy."
      },
      {
        "type": "para",
        "text": "Không có mẹ gọi."
      },
      {
        "type": "para",
        "text": "Không có thầy giáo nhắc."
      },
      {
        "type": "para",
        "text": "Không có ai đứng bên cạnh."
      },
      {
        "type": "para",
        "text": "Chỉ có Nam và quyết định của chính mình."
      },
      {
        "type": "para",
        "text": "Cậu gấp chăn, rửa mặt rồi ngồi vào bàn."
      },
      {
        "type": "para",
        "text": "Ngày đầu tiên không dễ."
      },
      {
        "type": "para",
        "text": "Ngày thứ hai cũng vậy."
      },
      {
        "type": "para",
        "text": "Đến ngày thứ ba, trời mưa rất to."
      },
      {
        "type": "para",
        "text": "Tiếng mưa rơi dày trên mái nhà. Không khí lạnh khiến Nam càng muốn nằm lại trong chăn."
      },
      {
        "type": "para",
        "text": "Chuông báo thức vang lên."
      },
      {
        "type": "para",
        "text": "Nam tắt nó."
      },
      {
        "type": "para",
        "text": "Cậu nằm yên."
      },
      {
        "type": "para",
        "text": "Một phút."
      },
      {
        "type": "para",
        "text": "Hai phút."
      },
      {
        "type": "para",
        "text": "Rồi năm phút."
      },
      {
        "type": "para",
        "text": "Nam kéo chăn lên."
      },
      {
        "type": "para",
        "text": "“Thôi, hôm nay nghỉ một hôm chắc cũng không sao.”"
      },
      {
        "type": "para",
        "text": "Cậu vừa nhắm mắt thì nhìn thấy tờ giấy trên bàn."
      },
      {
        "type": "para",
        "text": "Nam mở mắt."
      },
      {
        "type": "para",
        "text": "Cậu ngồi dậy."
      },
      {
        "type": "para",
        "text": "Trong đầu xuất hiện một câu hỏi:"
      },
      {
        "type": "para",
        "text": "“Nếu hôm nay mình bỏ cuộc thì ngày mai có gì khác?”"
      },
      {
        "type": "para",
        "text": "Nam bước xuống giường."
      },
      {
        "type": "para",
        "text": "Cậu thay quần áo và bắt đầu ngày mới."
      },
      {
        "type": "para",
        "text": "Sau hôm đó, Nam vẫn có những ngày mệt mỏi."
      },
      {
        "type": "para",
        "text": "Có hôm cậu muốn chơi game."
      },
      {
        "type": "para",
        "text": "Có hôm cậu muốn nằm ngủ."
      },
      {
        "type": "para",
        "text": "Có hôm một bài toán khó khiến cậu bực đến mức muốn bỏ luôn."
      },
      {
        "type": "para",
        "text": "Nhưng mỗi lần như vậy, Nam lại tự nhắc mình:"
      },
      {
        "type": "para",
        "text": "“Chỉ làm thêm một chút.”"
      },
      {
        "type": "para",
        "text": "Không phải lúc nào Nam cũng làm tốt."
      },
      {
        "type": "para",
        "text": "Có hôm cậu vẫn dùng điện thoại quá lâu."
      },
      {
        "type": "para",
        "text": "Có hôm cậu vẫn đi ngủ muộn."
      },
      {
        "type": "para",
        "text": "Nhưng khác với trước đây, Nam không lấy một ngày thất bại làm lý do để bỏ tất cả."
      },
      {
        "type": "para",
        "text": "Ngày hôm sau, cậu bắt đầu lại."
      },
      {
        "type": "para",
        "text": "Một tuần."
      },
      {
        "type": "para",
        "text": "Hai tuần."
      },
      {
        "type": "para",
        "text": "Rồi một tháng trôi qua."
      },
      {
        "type": "para",
        "text": "Nam dần quen với việc thức dậy đúng giờ."
      },
      {
        "type": "para",
        "text": "Cậu cũng quen với việc hoàn thành bài tập trước khi giải trí."
      },
      {
        "type": "para",
        "text": "Điện thoại vẫn nằm trên bàn."
      },
      {
        "type": "para",
        "text": "Trò chơi vẫn còn đó."
      },
      {
        "type": "para",
        "text": "Những video vẫn xuất hiện mỗi ngày."
      },
      {
        "type": "para",
        "text": "Nhưng Nam bắt đầu biết đặt điện thoại xuống."
      },
      {
        "type": "para",
        "text": "Một buổi sáng, thầy giáo thông báo:"
      },
      {
        "type": "para",
        "text": "— Tuần sau chúng ta có bài kiểm tra Toán."
      },
      {
        "type": "para",
        "text": "Cả lớp xôn xao."
      },
      {
        "type": "para",
        "text": "Nam nhìn quyển vở."
      },
      {
        "type": "para",
        "text": "Lần này, cậu không thấy lo lắng như trước."
      },
      {
        "type": "para",
        "text": "Tối hôm đó, Nam ngồi vào bàn lúc bảy giờ."
      },
      {
        "type": "para",
        "text": "Cậu ôn lại từng phần."
      },
      {
        "type": "para",
        "text": "Bài nào chưa hiểu, cậu đánh dấu."
      },
      {
        "type": "para",
        "text": "Có bài khó, cậu làm đi làm lại."
      },
      {
        "type": "para",
        "text": "Đến mười giờ, Nam đóng sách."
      },
      {
        "type": "para",
        "text": "Chiếc điện thoại nằm bên cạnh."
      },
      {
        "type": "para",
        "text": "Cậu nhìn nó."
      },
      {
        "type": "para",
        "text": "Rồi đặt sang một bên."
      },
      {
        "type": "para",
        "text": "Sáng ngày kiểm tra, Nam bước vào lớp bình tĩnh."
      },
      {
        "type": "para",
        "text": "Đề được phát."
      },
      {
        "type": "para",
        "text": "Cậu đọc từng câu."
      },
      {
        "type": "para",
        "text": "Không phải câu nào Nam cũng chắc chắn."
      },
      {
        "type": "para",
        "text": "Nhưng cậu biết mình đã chuẩn bị."
      },
      {
        "type": "para",
        "text": "Ba ngày sau, thầy trả bài."
      },
      {
        "type": "para",
        "text": "Nam nhận tờ giấy."
      },
      {
        "type": "para",
        "text": "Cậu nhìn góc trên."
      },
      {
        "type": "para",
        "text": "8 điểm."
      },
      {
        "type": "para",
        "text": "Nam im lặng vài giây."
      },
      {
        "type": "para",
        "text": "Rồi cậu mỉm cười."
      },
      {
        "type": "para",
        "text": "Bạn ngồi bên cạnh nhìn sang:"
      },
      {
        "type": "para",
        "text": "— Được mấy điểm?"
      },
      {
        "type": "para",
        "text": "— Tám."
      },
      {
        "type": "para",
        "text": "— Ghê vậy! Học kiểu gì thế?"
      },
      {
        "type": "para",
        "text": "Nam cười."
      },
      {
        "type": "para",
        "text": "Cậu không biết phải trả lời thế nào."
      },
      {
        "type": "para",
        "text": "Chẳng có bí quyết gì đặc biệt."
      },
      {
        "type": "para",
        "text": "Cậu chỉ dậy sớm hơn một chút."
      },
      {
        "type": "para",
        "text": "Học đều hơn một chút."
      },
      {
        "type": "para",
        "text": "Đặt điện thoại xuống sớm hơn một chút."
      },
      {
        "type": "para",
        "text": "Và mỗi ngày cố gắng giữ lời hứa với chính mình thêm một chút."
      },
      {
        "type": "para",
        "text": "Chiều hôm đó, Nam về nhà."
      },
      {
        "type": "para",
        "text": "Mẹ đang ở dưới bếp."
      },
      {
        "type": "para",
        "text": "— Hôm nay thế nào con?"
      },
      {
        "type": "para",
        "text": "Nam lấy bài kiểm tra ra."
      },
      {
        "type": "para",
        "text": "— Con được tám điểm."
      },
      {
        "type": "para",
        "text": "Mẹ cầm tờ giấy, nhìn con trai rồi mỉm cười."
      },
      {
        "type": "para",
        "text": "— Tiến bộ rồi."
      },
      {
        "type": "para",
        "text": "Nam gật đầu."
      },
      {
        "type": "para",
        "text": "Cậu đi lên phòng."
      },
      {
        "type": "para",
        "text": "Căn phòng vẫn như cũ."
      },
      {
        "type": "para",
        "text": "Chiếc bàn học."
      },
      {
        "type": "para",
        "text": "Chiếc điện thoại."
      },
      {
        "type": "para",
        "text": "Quyển sách."
      },
      {
        "type": "para",
        "text": "Và chiếc đồng hồ treo trên tường."
      },
      {
        "type": "para",
        "text": "Kim giây vẫn chạy."
      },
      {
        "type": "para",
        "text": "Tích tắc."
      },
      {
        "type": "para",
        "text": "Tích tắc."
      },
      {
        "type": "para",
        "text": "Nam ngồi xuống bàn."
      },
      {
        "type": "para",
        "text": "Điện thoại sáng lên."
      },
      {
        "type": "para",
        "text": "Một tin nhắn mới."
      },
      {
        "type": "para",
        "text": "Cậu cầm điện thoại lên."
      },
      {
        "type": "para",
        "text": "Đọc."
      },
      {
        "type": "para",
        "text": "Rồi đặt xuống."
      },
      {
        "type": "para",
        "text": "Nam mở sách."
      },
      {
        "type": "para",
        "text": "Ngoài cửa sổ, trời đã tối."
      },
      {
        "type": "para",
        "text": "Cậu chợt hiểu rằng trước đây mình luôn nghĩ kỷ luật là một điều gì đó rất lớn."
      },
      {
        "type": "para",
        "text": "Nhưng hóa ra nó bắt đầu từ những việc nhỏ nhất."
      },
      {
        "type": "para",
        "text": "Là đứng dậy khi chuông báo thức reo."
      },
      {
        "type": "para",
        "text": "Là ngồi vào bàn khi đến giờ học."
      },
      {
        "type": "para",
        "text": "Là tiếp tục làm một bài toán dù đã muốn bỏ cuộc."
      },
      {
        "type": "para",
        "text": "Là biết nói “không” với những điều mình thích khi mình cần làm một điều quan trọng hơn."
      },
      {
        "type": "para",
        "text": "Và quan trọng nhất, là làm điều mình đã quyết định ngay cả khi chẳng có ai đứng bên cạnh nhắc nhở."
      },
      {
        "type": "para",
        "text": "Sáng hôm sau, tiếng chuông lại vang lên."
      },
      {
        "type": "para",
        "text": "Sáu giờ."
      },
      {
        "type": "para",
        "text": "Nam mở mắt."
      },
      {
        "type": "para",
        "text": "Cậu nhìn chiếc điện thoại."
      },
      {
        "type": "para",
        "text": "Một ý nghĩ quen thuộc xuất hiện:"
      },
      {
        "type": "para",
        "text": "“Hay là năm phút nữa?”"
      },
      {
        "type": "para",
        "text": "Nam bật cười."
      },
      {
        "type": "para",
        "text": "Cậu ngồi dậy."
      },
      {
        "type": "para",
        "text": "— Không."
      },
      {
        "type": "para",
        "text": "Ngoài cửa sổ, ánh nắng đầu tiên đang chiếu xuống con ngõ nhỏ."
      },
      {
        "type": "para",
        "text": "Nam gấp chăn, mở cửa sổ và bắt đầu một ngày mới."
      },
      {
        "type": "para",
        "text": "Chiếc đồng hồ vẫn chạy."
      },
      {
        "type": "para",
        "text": "Thời gian vẫn trôi."
      },
      {
        "type": "para",
        "text": "Nhưng lần này, Nam đã biết mình phải làm gì với nó."
      }
    ]
  },
  {
    "id": "bk-sao-dieu-tren-doi-che-que-hu",
    "slug": "sao-dieu-tren-doi-che-que-huong",
    "title": "Sáo diều trên đồi chè quê hương",
    "genre": "Thơ",
    "authorId": "u-lehoangthien",
    "coverTemplate": "kem-nang",
    "coverImage": "",
    "effect": "fireflies",
    "hearts": 144,
    "status": "published",
    "createdAt": "2026-11-24",
    "reviewNote": "",
    "synopsis": "Quê tôi đó, dải đất mềm như lụa, Có đồi chè xanh mướt đến chân mây. Sương sớm đọng giọt tròn trên búp nhỏ, Hương chè thơm ngan ngát cả nồng say.",
    "blocks": [
      {
        "type": "heading",
        "text": "Sáo diều trên đồi chè quê hương"
      },
      {
        "type": "poem",
        "text": "Quê tôi đó, dải đất mềm như lụa,\nCó đồi chè xanh mướt đến chân mây.\nSương sớm đọng giọt tròn trên búp nhỏ,\nHương chè thơm ngan ngát cả nồng say.\n\nMỗi độ chiều về, gió lộng lưng đồi,\nCánh diều giấy vút bay lên trời biếc.\nTiếng sáo trầm bổng ngân dài da diết,\nNhư lời ru của mẹ thuở ngày thơ.\n\nĐứa trẻ nô đùa trên cỏ mượt như mơ,\nNgước mắt nhìn theo cánh diều no gió.\nNơi góc đồi, tay ai hái chè vội vã,\nÁo nón nghiêng che ngọt cả tiếng cười.\n\nDù đi xa ngàn phương trời cách trở,\nVẫn nhớ hoài sắc xanh ngát đồi chè,\nVà tiếng sáo diều giữa chiều quê lộng gió,\nNíu hồn ai về lại chốn bình yên."
      }
    ]
  },
  {
    "id": "bk-gui-chiec-o-mau-nang-lai-nga",
    "slug": "gui-chiec-o-mau-nang-lai-ngay-mai",
    "title": "Gửi chiếc ô màu nắng lại ngày mai",
    "genre": "Truyện ngắn",
    "authorId": "u-nguyenngocvanha",
    "coverTemplate": "troi-som",
    "coverImage": "",
    "effect": "birds",
    "hearts": 38,
    "status": "published",
    "createdAt": "2026-11-23",
    "reviewNote": "",
    "synopsis": "______________________________________________________________________ \"Tôi từng nghĩ, cuộc đời này ai rồi cũng phải tự mình đi qua những cơn mưa. Cho đến ngày ấy... khi một chiếc ô màu vàng rực rỡ…",
    "blocks": [
      {
        "type": "stage",
        "text": "* * *"
      },
      {
        "type": "para",
        "text": "\"Tôi từng nghĩ, cuộc đời này ai rồi cũng phải tự mình đi qua những cơn mưa. Cho đến ngày ấy... khi một chiếc ô màu vàng rực rỡ nghiêng trọn về phía tôi, xua tan đi sự lạnh lẽo trong lòng.\""
      },
      {
        "type": "stage",
        "text": "* * *"
      },
      {
        "type": "para",
        "text": "“Rào…”"
      },
      {
        "type": "para",
        "text": "Cơn mưa trút xuống ào ạt, lạnh ngắt, nuốt chửng chút nắng tàn tạ của buổi chiều muộn. Tôi đứng chôn chân dưới hiên trường, cảm giác oi nồng lúc nãy đã tan biến, thay vào đó là cái lạnh buốt thấu vào tận xương."
      },
      {
        "type": "para",
        "text": "Tiếng mưa gào thét, át cả tiếng bước chân vội vã, tiếng gọi nhau í ới, tiếng xe máy rồ ga vang lên rồi lịm dần. Trường học đang vắng vẻ dần, chỉ còn lại tôi và cơn mưa lạnh lùng."
      },
      {
        "type": "para",
        "text": "chiếc ô màu sắc sặc sỡ lướt qua, tôi cảm thấy mình thật lạc lõng, thật thảm hại."
      },
      {
        "type": "para",
        "text": "Tôi bấu chặt quai cặp, lùi sâu vào góc tường, cố gắng trốn tránh những hạt mưa lạnh ngắt đang theo gió tạt vào người. Nhưng dù có trốn đến đâu, tôi cũng không thể trốn khỏi nỗi cô đơn lạnh lẽo đang bao trùm lấy tâm hồn mình"
      },
      {
        "type": "para",
        "text": "“Giá như mình cũng có một chiếc ô…”"
      },
      {
        "type": "para",
        "text": "Một ngày tồi tệ. Bài kiểm tra Toán không như ý, lời trách mắng từ thầy cô, và sự im lặng ngột ngạt trong nhóm bạn thân vừa nảy sinh mâu thuẫn. Tất cả gộp lại, đè nặng lên vai cô gái nhỏ. Chi thấy những mối tâm sự ngổn ngang của mình nhưng chẳng tìm được nơi để giãi bày. Cô vớ lấy chiếc cặp, lục tung mọi ngóc ngách nhưng chẳng thấy chiếc ô xanh quen thuộc đâu cả."
      },
      {
        "type": "para",
        "text": "Nhìn những giọt nước mưa tạt mạnh xuống sân trường rồi vỡ tan thành từng vệt dài trên gạch, Chi thấy lồng ngực mình chèn ép đến khó thở. Nước mưa rơi cuồng nhiệt ngoài kia, nhưng lại làm lòng cô đóng băng. Khi người ta mệt mỏi, sự nhộn nhịp của thế giới xung quanh chỉ càng làm nỗi cô đơn hiện rõ hơn. Hạ Chi mím chặt bờ môi dưới để ngăn một giọt nước mắt vô thức lăn dài. Cô tự hỏi, nếu mình cứ đứng đây mãi, liệu có ai nhận ra cô đang kiệt sức, liệu sẽ có ai quan tâm chăng?"
      },
      {
        "type": "para",
        "text": "– “Cậu quên mang ô phải không?”"
      },
      {
        "type": "para",
        "text": "Một giọng nói trong trẻo, dịu dàng vang lên giữa những tiếng mưa rơi, như xoa dịu mọi nỗi buồn tủi trong lòng Hạ Chi. Chi ngẩng đầu. Trước mắt cô là Ánh Dương — cô bạn cùng khóa nhưng khác lớp, người luôn nổi bật với năng lượng tích cực trong các hoạt động của trường và sở hữu giọng hát mềm mại, ấm áp. Dương đứng đó, một tay xách chiếc cặp căng phồng, tay kia cầm chiếc ô màu vàng rực rỡ — thứ sắc màu duy nhất nổi bật giữa không gian xám xịt của chiều mưa."
      },
      {
        "type": "para",
        "text": "Dương không hỏi lý do vì sao Chi đứng trố mắt nhìn trời với vẻ mặt cay đắng như sắp khóc. Cô bạn bật mở chiếc ô, nở nụ cười rạng rỡ:"
      },
      {
        "type": "para",
        "text": "– \"Tớ ra trạm xe buýt ngoài cổng trường, tiện đường lắm. Đi chung với tớ nhé, ô tớ to cực!\""
      },
      {
        "type": "para",
        "text": "Chi ngập ngừng rồi ngại ngùng gật đầu. Sóng đôi bước đi, chiếc ô màu vàng nghiêng trọn về phía Chi, che đi những hạt mưa đang lao xuống. Dương vừa đi vừa luyên thuyên đủ thứ chuyện đời thường — về những hoạt động bị hoãn vì trời mưa, về mùi đất ngai ngái mỗi khi mưa trút xuống. Dương nói rất tự nhiên, không đòi hỏi Chi phải đáp lời, chỉ lặng lẽ dùng sự ấm áp của mình để lấp đầy khoảng trống im lặng mệt mỏi trong Chi. Ánh Dương mang lại cho Hạ Chi cảm giác được thấu hiểu và quan tâm. Bởi có lẽ Dương là một cô gái thân thiện, nhiệt tình và rực rỡ như ánh mặt trời — luôn chuyển động, tràn đầy sinh lực và mang theo luồng sinh khí mới đến bất cứ nơi nào cô bước qua."
      },
      {
        "type": "para",
        "text": "Đến trạm xe buýt, Chi giật mình nhận ra vai áo bên phải của Dương đã ướt đẫm một mảng lớn. Cô chưa kịp áy nấy thì Dương đã bất ngờ dúi thẳng cán ô màu vàng vào tay cô: – \"Cậu cầm lấy đi. Xe buýt của tớ tới rồi, cậu còn phải đi bộ một đoạn nữa mới về tới nhà đúng không?\""
      },
      {
        "type": "para",
        "text": "– \"Nhưng còn cậu thì sao?\" – Chi bối rối, lúng túng không biết phải làm sao."
      },
      {
        "type": "para",
        "text": "– \"Tớ chạy vài bước là nhảy tót lên xe rồi! Mai vào lớp nhớ trả ô cho tớ đấy nha. Giữ mình kẻo bị cảm lạnh đấy, Hạ Chi!\""
      },
      {
        "type": "para",
        "text": "Nói rồi, Dương vuốt lại mấy sợi tóc mái bị hơi ẩm làm bết nhẹ bên thái dương, nhanh tay đưa chiếc cặp của mình lên che ngang đầu. Cô quay lại nở một nụ cười tinh nghịch, đôi mắt híp lại thành hai vệt hình bán nguyệt rạng rỡ rồi xoay người bước nhanh lên bậc cửa xe buýt."
      },
      {
        "type": "para",
        "text": "– “Vậy hẹn mai gặp lại nhé, Ánh Dương.” – Chi nở nụ cười nhẹ, đưa tay vẫy chào Dương trong sự mong chờ của ngày mai."
      },
      {
        "type": "para",
        "text": "Hạ Chi một mình bước tiếp về nhà, tay cầm chiếc ô vẫn còn đọng những giọt nước long lanh. Sự ấm áp nhỏ ngoi ấy vô thức kéo tâm trí cô ngược dòng thời gian, tìm về những ngày tháng đã qua. Ngày xưa, Hạ Chi từng là một cô gái luôn khép kín, tự dựng lên những bức tường ngăn cách mình với thế giới xung quanh. Với cô, khoảng trời an toàn nhất là khoảng trời không ai có thể bước vào, và cũng chẳng ai có thể làm cô tổn thương. Cô đã quá quen với việc tự mình vượt qua những trận \"bão lòng\" mà không cần ai che chở. Mất ô thì chịu ướt, điểm kém thì tự gặm nhấm, mâu thuẫn bạn bè thì im lặng tự rút lui. Cô luôn nghĩ thế giới này vốn dĩ là những mảnh ghép độc lập, ai rồi cũng phải tự đi qua cơn mưa của riêng mình."
      },
      {
        "type": "para",
        "text": "“Nhưng hóa ra… cảm giác được người khác che chở lại ấm áp đến như vậy sao…” – Hạ Chi thầm nghĩ. Càng suy nghĩ, cô càng cảm thấy lòng mình dịu lại, thấy bản thân được yêu thương và thấu hiểu."
      },
      {
        "type": "para",
        "text": "Sự xuất hiện bất ngờ của Ánh Dương chiều nay — dịu dàng và tự nhiên như cơn mưa kia — khiến một góc nhỏ vốn đã đóng băng bấy lâu trong tim cô bắt đầu tan chảy. Đâu ai trên đời sống mà không cần sự sẻ chia?"
      },
      {
        "type": "para",
        "text": "Hạ Chi đưa bàn tay trái lên khẽ chạm vào vai áo bên phải của mình. Nơi đó hoàn toàn khô ráo. Nhưng cô lại nhớ về mảng áo ướt đẫm bên vai của Dương — người đã cố tình nghiêng trọn chiếc ô về phía cô trong suốt quãng đường ra trạm xe buýt."
      },
      {
        "type": "para",
        "text": "“Tại sao một người mới chỉ gặp vài lần lại có thể trao đi sự chân thành tự nhiên đến thế?” – Cô tự hỏi. Bởi có lẽ, trước đây cô chưa từng được nhận những tình cảm thuần khiết như vậy…"
      },
      {
        "type": "para",
        "text": "Chi dừng lại trước cổng nhà, xoay nhẹ cán ô màu vàng trong tay. Những giọt nước mưa còn sót lại bắn ra, tạo thành một vòng tròn lấp lánh dưới ánh đèn đường."
      },
      {
        "type": "para",
        "text": "Một cảm giác nghẹn ngào xông lên sống mũi, nhưng lần này không phải là nước mắt của sự cay đắng hay cô độc. Đó là sự xúc động của một trái tim lần đầu tiên tìm thấy nhịp đập đồng điệu, một trái tim nhận ra mình không còn phải trốn chạy cơn mưa một mình nữa."
      },
      {
        "type": "para",
        "text": "“Hạ Chi, mày không còn cô đơn nữa rồi…” – cô mỉm cười, đôi mắt ánh lên niềm hy vọng đã lâu không xuất hiện."
      },
      {
        "type": "para",
        "text": "Lòng cô rạo rực một nỗi mong chờ kỳ lạ. Cô không còn sợ ngày mai với những áp lực học hành hay những vết nứt trong mối quan hệ cũ. Cô chỉ mong sao đêm nay trôi thật nhanh để ánh bình minh sớm hửng lên, để cô có thể bước vào lớp, trả lại chiếc ô màu vàng này cho Ánh Dương và cất lời chào mà chiều nay cô chưa kịp nói trọn vẹn:"
      },
      {
        "type": "para",
        "text": "“Cảm ơn cậu vì chiếc ô… và vì đã đến làm ấm áp khoảng trời của tớ, Ánh Dương.”"
      }
    ]
  },
  {
    "id": "bk-dong-song-trang-thu",
    "slug": "dong-song-trang-thu",
    "title": "Dòng Sông Trăng Thu",
    "genre": "Thơ",
    "authorId": "u-luanhduc",
    "coverTemplate": "hong-dao",
    "coverImage": "",
    "effect": "sunbeams",
    "hearts": 26,
    "status": "published",
    "createdAt": "2026-11-22",
    "reviewNote": "",
    "synopsis": "Vầng trăng rằm dâng cao trên dòng sông, Ánh vàng lay nhẹ mặt nước mênh mông. Gió thu se lạnh thoảng qua triền đê, Gọi giấc mơ khuya muộn màng quay về.",
    "blocks": [
      {
        "type": "heading",
        "text": "Dòng Sông Trăng Thu"
      },
      {
        "type": "poem",
        "text": "Vầng trăng rằm dâng cao trên dòng sông,\nÁnh vàng lay nhẹ mặt nước mênh mông.\nGió thu se lạnh thoảng qua triền đê,\nGọi giấc mơ khuya muộn màng quay về.\n\nBờ tre xào xạc trong tiếng đêm,\nChờ giọt sương rơi trên lá mềm.\nNghe mùa hạ cuối còn vương sợi nắng,\nKhẽ nhắc tên người giữa chốn bình yên.\n\nSông trôi đi mãi chẳng vội vàng,\nChở cả bầu trời rực ánh trăng.\nGiây phút tĩnh lặng này ta trân trọng,\nMột thoáng Thu về nhẹ nhàng sang."
      }
    ]
  },
  {
    "id": "bk-nguoi-giu-lua-tham-lang",
    "slug": "nguoi-giu-lua-tham-lang",
    "title": "Người Giữ Lửa Thầm Lặng",
    "genre": "Truyện ngắn",
    "authorId": "u-nguyenhoangtu",
    "coverTemplate": "xanh-ngoc",
    "coverImage": "",
    "effect": "petals",
    "hearts": 57,
    "status": "published",
    "createdAt": "2026-11-22",
    "reviewNote": "",
    "synopsis": "Sáng là một học sinh vùng cao với hoàn cảnh đặc biệt khó khăn: bố mất sớm, mẹ lại bệnh nặng dai dẳng. Gia đình luôn trong cảnh thiếu ăn, không điện thoại, sách vở thiếu thốn, và căn nhà nhỏ quanh năm chìm…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Sáng là một học sinh vùng cao với hoàn cảnh đặc biệt khó khăn: bố mất sớm, mẹ lại bệnh nặng dai dẳng. Gia đình luôn trong cảnh thiếu ăn, không điện thoại, sách vở thiếu thốn, và căn nhà nhỏ quanh năm chìm trong bóng tối vì chẳng có lấy một ngọn đèn. Ngày ngày, cậu phải lặn lội vượt đường xa đến trường với chiếc cặp sách cũ kỹ và đôi dép tổ ong đã mòn vẹt đế."
      },
      {
        "type": "para",
        "text": "Trước đây, Sáng vốn là cậu bé hoạt bát, luôn vui vẻ hòa đồng. Nhưng từ khi bước vào cấp ba, cuộc sống của cậu hoàn toàn đảo lộn. Cậu phải gánh chịu những ánh nhìn kỳ thị và lời chế giễu từ bạn bè cùng trường, cùng lớp. Một nhóm bạn thường xuyên bắt nạt cậu chỉ vì gia cảnh nghèo khó, không có điện thoại, ăn mặc cũ sờn, người hôi hám và không đủ tiền ăn sáng. Có lần, Sáng bị đẩy ngã giữa sân trường trong tiếng cười vang rộ của cả lớp. Đó không phải tiếng cười đùa hồn nhiên, mà mang đầy sự miệt thị tàn nhẫn dội vào lòng cậu. Sáng không phản kháng, chỉ lặng lẽ cúi đầu nhặt lại chiếc dép mòn rồi đi về góc bàn cũ kỹ, cô độc nhất ở cuối lớp."
      },
      {
        "type": "para",
        "text": "Những lời cay nghiệt cứ vảng vất bên tai cậu suốt nhiều ngày không ngớt:"
      },
      {
        "type": "para",
        "text": "“Thằng nhà quê!”"
      },
      {
        "type": "para",
        "text": "“Không có tiền thì nghỉ học đi!”"
      },
      {
        "type": "para",
        "text": "Sáng dần thu mình lại. Cậu trở nên lơ đãng trong giờ học và thường xuyên không nghe giảng. Chuyện này nhanh chóng đến tai cô giáo chủ nhiệm. Nhưng thay vì mắng mỏ hay trách phạt, cô chỉ lặng lẽ theo dõi từng hoạt động của cậu ở trường."
      },
      {
        "type": "para",
        "text": "Sáng bắt đầu nghỉ học nhiều hơn, viện đủ cớ đau bụng hay sốt cao. Những buổi trốn học, cậu thường ngồi một mình phía sau trường, thẫn thờ nhìn đàn kiến kiên trì tha từng hạt vụn bánh chuyền tay nhau mang về tổ. Sáng chống cằm, lặng lẽ thở dài:"
      },
      {
        "type": "para",
        "text": "“Kiến cũng biết dìu nhau về nhà… còn mình thì chẳng thuộc về đâu cả.”"
      },
      {
        "type": "para",
        "text": "Tiếng trống vào tiết ngân vang từ xa, từng hồi chậm rãi và nặng nề. Cậu nắm chặt quai cặp rồi lại buông tay, không còn đủ can đảm để bước qua cánh cửa lớp. Mỗi ngày, cậu cứ ngồi đó thật lâu, nhìn đàn kiến băng qua gốc cây mục, ngã rồi lại đứng dậy tiếp tục hành trình. Cậu tự so sánh mình với chúng: nhỏ bé, lạc lỏng, nhưng khác ở chỗ cậu chẳng biết phải đứng dậy bằng cách nào."
      },
      {
        "type": "para",
        "text": "Có những hôm trời mưa rơi lất phất, bùn đất bám đầy ống quần, Sáng vẫn ngồi ôm gối, đầu cúi sát cánh tay. Cậu muốn khóc nhưng nước mắt đã cạn khô, chỉ còn hơi thở trắng mờ đọng lại trong sương lạnh rồi nhanh chóng tan biến. Bóng tối trong lòng cậu cứ thế lan rộng. Cậu tự hỏi chính mình:"
      },
      {
        "type": "para",
        "text": "“Liệu có ngày nào đó mình không đến lớp nữa, có ai nhận ra không?”"
      },
      {
        "type": "para",
        "text": "Hôm sau, Sáng vẫn đến trường, nhưng sâu dưới đáy cặp là một tờ đơn xin nghỉ học đã viết sẵn. Chạm vào nó, tim cậu nhói lên một cảm giác vừa sợ hãi lại vừa nhẹ nhõm. Nhưng cậu vẫn chưa đủ can đảm để nộp tờ giấy ấy."
      },
      {
        "type": "para",
        "text": "Nhiều ngày sau, vào một buổi sáng mở ngăn bàn, Sáng sững người. Bên trong xuất hiện một chiếc áo khoác mới cùng bộ sách giáo khoa được bọc tỉ mỉ. Một mảnh giấy nhỏ rơi ra, cậu nhặt lên đọc. Dòng chữ tròn trịa, đơn giản hiện ra: “Cố lên em! Đừng bỏ cuộc!”"
      },
      {
        "type": "para",
        "text": "Sáng khép tờ giấy lại, đôi tay run nhẹ. Mảnh giấy không hề có chữ ký. Cậu áp chiếc áo khoác vào ngực, cảm nhận hơi ấm như vẫn còn vương lại từ bàn tay ai đó. Lần đầu tiên sau nhiều tuần dài chìm trong tuyệt vọng, tim cậu không còn nặng nề như khối đá. Cậu nhìn quanh, lớp học vẫn ồn ào như thường lệ, không ai để ý hay tỏ thái độ gì khác lạ. Sáng bối rối, giằng xé giữa niềm vui và nỗi buồn chưa tên. Cậu cẩn thận gấp chiếc áo lại, cất vào cặp như gìn giữ một bí mật thiêng liêng."
      },
      {
        "type": "para",
        "text": "Từ phía cuối hành lang, cô giáo chủ nhiệm bước vào. Ánh mắt cô lướt qua cả lớp rồi dừng lại một nhịp nơi góc bàn của Sáng. Cậu hơi cúi đầu giấu đi vẻ bối rối. Cô không hỏi gì, chỉ đặt chồng bài kiểm tra lên bàn và bắt đầu buổi học."
      },
      {
        "type": "para",
        "text": "Đến giờ ra chơi, Sáng vẫn ngồi yên, ngón tay vuốt nhẹ mép quyển sách mới bọc. Cậu nghĩ về tờ đơn nghỉ học dưới đáy cặp, nghĩ về những ngày lẩn trốn sau trường nhìn đàn kiến bò kiếm ăn, và nghĩ về câu hỏi nhói lòng trong mưa: “Liệu có ngày nào đó không đến lớp nữa, có ai nhận ra không?”"
      },
      {
        "type": "para",
        "text": "Hóa ra… đã có ai đó nhìn thấy cậu. Ít nhất là một lần."
      },
      {
        "type": "para",
        "text": "Chiều hôm ấy, Sáng về nhà khi trời bắt đầu trở lạnh. Cậu mở chiếc áo mới ra khoác lên người. Chất vải tuy không quá dày nhưng ôm trọn lấy thân hình cậu một cách vừa vặn, như thể được chọn lựa riêng cho cậu vậy. Đã từ rất lâu rồi, cậu mới tìm lại được cảm giác “được thương”."
      },
      {
        "type": "para",
        "text": "Khi hoàng hôn buông xuống, Sáng mở quyển sách giáo khoa mới bọc ra. Ngay trang đầu tiên, lại một mảnh giấy nhỏ nữa rơi ra với duy nhất một dòng chữ: “Em xứng đáng được ở lại.”"
      },
      {
        "type": "para",
        "text": "Lần này, Sáng nắm chặt mảnh giấy lâu hơn. Cậu không khóc, chỉ mím chặt môi. Nơi ngực trái, một ngọn lửa nhỏ chợt lóe lên, khẽ khàng thôi, nhưng đủ để cậu nhận ra mình chưa hoàn toàn chìm trong bóng tối."
      },
      {
        "type": "para",
        "text": "Màn đêm buông xuống, sương khuya phủ kín khe núi, gió lạnh lùa qua vách gỗ mỏng. Cậu lấy tờ đơn xin nghỉ học ra nhìn thật lâu, rồi cẩn thận gấp lại, giấu thật sâu dưới đáy cặp, sâu hơn bao giờ hết, như muốn chôn chặt nó vào nơi tối nhất với hy vọng mình sẽ không bao giờ cần đến nó nữa. Đêm ấy, Sáng ngủ một giấc thật bình yên. Trong mơ, đàn kiến lại bò ngang qua, nhưng lần này bên cạnh chúng là ánh vàng dịu dàng tỏa ra từ một chiếc đèn nhỏ."
      },
      {
        "type": "para",
        "text": "Hôm sau, vừa bước vào lớp, Sáng bất ngờ thấy mấy bạn trước đây từng chế giễu mình đang đứng chờ sẵn. Đứa nào cũng bối rối, tay luống cuống cầm gói bim bim còn mới. Một đứa lí nhí: “Xin lỗi… hôm đó bọn tớ quá đáng quá.”"
      },
      {
        "type": "para",
        "text": "Những lời xin lỗi tiếp nối nhau vang lên, không gượng ép, không ầm ĩ mà rất chân thành. Sáng chớp mắt, thoáng thấy trên cánh tay và cổ của mấy bạn vẫn còn những vết bầm tím xanh. Cậu không hỏi, nhưng trong lòng ngầm hiểu cha mẹ họ có lẽ đã thay cậu dạy cho họ một bài học. Sáng khẽ cúi đầu nhận gói bim bim từ tay bạn. Không trách móc, không oán hờn, trong lòng cậu dâng lên một cảm giác lạ lùng: nhẹ nhàng như mây cuối thu, và ấm áp như tiếng bếp lửa reo trong đêm lạnh."
      },
      {
        "type": "para",
        "text": "Một buổi sáng, khi Sáng đã lên trường, thầy hiệu trưởng lặng lẽ tìm đến nhà cậu. Con đường đất còn đọng sương trơn như bôi mỡ, nhưng bước chân thầy vẫn thong thả, nhẹ nhàng như sợ làm thức giấc buổi sáng mỏng manh nơi bản nghèo. Thầy gõ cửa khẽ ba tiếng. Mẹ Sáng nằm trên giường gượng dậy, nhưng thầy đã vội tiến đến đỡ lấy bà, nụ cười ấm áp như xua tan mọi mệt mỏi trong ánh mắt người mẹ bệnh tật."
      },
      {
        "type": "para",
        "text": "“Chị cứ nằm. Tôi chỉ ghé thăm một chút.” thầy nhẹ nhàng nói."
      },
      {
        "type": "para",
        "text": "Thầy ngồi xuống bên bếp lửa, không hỏi chuyện học hành, cũng chẳng nhắc đến việc Sáng nghỉ học nhiều buổi. Hơi ấm từ than hồng soi rọi một nửa gương mặt thầy, tạo nên dáng hình bình yên giữa căn nhà vách đất đơn sơ. Mẹ Sáng rót bát nước lá rừng nóng hổi. Thầy dùng hai tay đỡ lấy, khẽ cúi đầu cảm ơn rồi uống từng ngụm chậm rãi, như thể đó là thứ nước ngon nhất thầy từng thưởng thức. Họ chỉ trò chuyện vài câu đơn sơ về mùa ngô, về đợt gió lạnh sắp tới và sức khỏe của bà. Không một lời trách móc, không một câu giảng giải, chỉ là sự hiện diện dịu dàng và bình thản."
      },
      {
        "type": "para",
        "text": "Trước khi rời đi, thầy lấy từ chiếc túi vải ra một chiếc đèn học cũ. Đèn đã sờn màu nhưng vẫn sạch sẽ, gọn gàng như được ai đó trân trọng giữ gìn suốt nhiều năm. Thầy đặt nó lên bàn, chậm rãi dặn dò: “Cháu chị cần ánh sáng. Không chỉ để học, mà để tin rằng mình có thể bước tiếp.”"
      },
      {
        "type": "para",
        "text": "Nói rồi, thầy lấy ra thêm một túi thuốc nhỏ, dặn mẹ Sáng uống đúng giờ và bảo bà giữ gìn sức khỏe. Mẹ Sáng xúc động đến nghẹn lời, đôi mắt đỏ hoe run rẩy không nói nên lời ngoài hai tiếng: “Cảm ơn…”"
      },
      {
        "type": "para",
        "text": "Trong buổi lễ chào cờ sáng thứ Hai, thầy hiệu trưởng nhìn xuống hàng trăm học sinh rồi dừng ánh mắt lại nơi Sáng đứng ở cuối hàng. Giọng thầy trầm ấm, chậm rãi vang vọng giữa khoảng trời mờ sương: “Có một học sinh mà tôi muốn tất cả chúng ta phải biết ơn. Em ấy không giỏi nhất, không nổi bật nhất. Nhưng chính em đã dạy tôi rằng lòng kiên nhẫn và sự tử tế có thể sống sót giữa những lời cay nghiệt.”"
      },
      {
        "type": "para",
        "text": "Thầy gọi Sáng bước lên trước sự chứng kiến của toàn trường rồi khẽ đặt tay lên vai cậu: “Em không cần phải giỏi để được yêu thương. Em chỉ cần là chính mình.”"
      },
      {
        "type": "para",
        "text": "Câu nói ấy chạm vào tận sâu tâm hồn Sáng, khiến cậu không kìm được mà rơi lệ."
      },
      {
        "type": "para",
        "text": "Đến giờ sinh hoạt lớp cuối tuần, cô giáo chủ nhiệm đứng trước bục giảng, giọng nhẹ nhàng đong đầy cảm xúc: “Cô từng là một học sinh nghèo. Nhà ở bản xa, đi học phải vượt suối, mặc áo cũ và chẳng có sách mới. Cô từng bị bạn bè chế giễu, từng muốn bỏ học.”"
      },
      {
        "type": "para",
        "text": "Cả lớp lặng đi. Cô hướng ánh mắt về phía Vàng A Sáng: “Nhưng một người thầy đã tin cô, luôn âm thầm cố gắng giúp đỡ cô. Và chính niềm tin ấy đã giữ cô ở lại.”"
      },
      {
        "type": "para",
        "text": "Sáng ngẩng đầu lên. Trong ánh mắt cậu, lần đầu tiên bừng lên một tia sáng nhỏ. Cậu cảm nhận được sự đồng cảm sâu sắc từ cô giáo và tình yêu thương vô bờ từ thầy hiệu trưởng dành cho mình."
      },
      {
        "type": "para",
        "text": "Một hôm, khi bước vào sân trường, Sáng thấy một nhóm học sinh đang tụ lại trước bảng tin. Cậu tò mò tiến lại gần. Chính giữa bảng là một bức ảnh in màu được treo trang trọng: em Vàng A Sáng đang nở nụ cười rực rỡ nụ cười hiếm hoi khi em khoác chiếc áo mới, đứng giữa nền trời vùng cao mờ sương. Phía dưới ảnh là dòng chữ viết tay nắn nót: “Người mạnh mẽ không phải là người chưa từng gục ngã, mà là người đã đứng dậy.”"
      },
      {
        "type": "para",
        "text": "Sáng đứng lặng trước tấm ảnh rất lâu. Em không biết ai đã chụp, ai đã treo, hay ai đã viết dòng chữ ấy. Nhưng em biết chắc rằng đã có ai đó nhìn thấy em, tin vào em, và thắp lên một ngọn lửa nhỏ ấm áp trong em."
      },
      {
        "type": "para",
        "text": "Tối hôm đó, Sáng lấy tờ đơn xin nghỉ học ra. Tờ giấy đã nhàu nát, góc bị rách. Em nhìn nó một lúc rồi dứt khoát xé vụn, không một chút do dự, không cần phải suy nghĩ thêm."
      },
      {
        "type": "para",
        "text": "Sáng hôm sau, em đến lớp thật sớm. Lần đầu tiên sau nhiều tuần, em chủ động ngồi vào bàn, mở sách và ngẩng cao đầu nhìn lên bảng. Không ai nói gì, nhưng cả lớp đều nhận ra một điều gì đó kỳ diệu đã thay đổi. Từ hôm ấy, Vàng A Sáng bắt đầu tích cực hỏi bài. Em không còn ngại giơ tay, không sợ phát biểu sai. Em hăng hái giúp bạn làm bài tập, tham gia các hoạt động nhóm, đi trực nhật, và thậm chí còn xung phong đọc bài trước lớp. Em không giỏi nhất, không nổi bật nhất, nhưng em chính là người đã khiến cả tập thể phải nhìn lại chính mình."
      }
    ]
  },
  {
    "id": "bk-bo-lo",
    "slug": "bo-lo",
    "title": "Bỏ lỡ",
    "genre": "Truyện ngắn",
    "authorId": "u-tranthutrang",
    "coverTemplate": "xanh-ngoc",
    "coverImage": "",
    "effect": "petals",
    "hearts": 79,
    "status": "published",
    "createdAt": "2026-11-21",
    "reviewNote": "",
    "synopsis": "“Nếu ngày ấy mình dũng cảm hơn một chút, liệu giờ chúng ta đã là của nhau..?” _______________________________________________________________________",
    "blocks": [
      {
        "type": "para",
        "text": "“Nếu ngày ấy mình dũng cảm hơn một chút, liệu giờ chúng ta đã là của nhau..?”"
      },
      {
        "type": "stage",
        "text": "* * *"
      },
      {
        "type": "para",
        "text": "Mùa thu tới, mang theo những cơn gió se lạnh, những vệt nắng vàng nhạt trải dài trên con phố cùng với tiếng lá khô xào xạc dưới mỗi bước chân. Những hàng cây bắt đầu thay màu, từng chiếc lá vàng chậm rãi rơi, phủ lên con đường một vẻ bình yên và dịu dàng đến lạ. Người ta thường bảo, mùa thu là mùa của những điều cũ, của những cuộc găp gỡ và cả những nỗi nhớ chẳng thể gọi tên. Tôi bước đi trên con đường quen thuộc ấy, dưới ánh nắng nhạt của buổi chiều thu. Giữa dòng người qua lại, tôi bắt gặp một dáng người mà tôi nghĩ mình sẽ chẳng còn gặp lại. Là Huân. Năm năm không gặp, vậy mà chỉ một ánh nhìn, tôi vẫn nhận ra cậu. Chúng tôi lướt qua nhau, như hai người xa lạ."
      },
      {
        "type": "para",
        "text": "Có những năm tháng khi còn ở trong đó, ta chẳng nghĩ mình sẽ nhớ đến thế. Khoảng thời gian ấy với tôi cũng rất đỗi bình thường. Khi ấy, Huân là người mà gần như ai trong trường cũng biết, còn tôi chỉ lặng lẽ sống những ngày cấp ba của mình. Chẳng biết từ bao giờ, những buổi học, giờ ra chơi hay những lần tan trường của tôi dần đều xuất hiện thêm bóng dáng một người. Mọi thứ tự nhiên đến mức tôi chưa từng nghĩ rằng, sau này mình sẽ nhớ chúng nhiều đến vậy."
      },
      {
        "type": "para",
        "text": "Tôi cũng không nhớ chúng tôi bắt đầu thân nhau từ khi nào. Chỉ biết ban đầu, Huân là một người mà tôi chỉ dám đứng từ xa quan sát, vậy mà chẳng hiểu sao, cậu lại trở thành người tôi có thể thoải mái nói đủ thứ chuyện trên trời dưới đất. Huân ở trước mặt mọi người luôn là một học bá điềm tĩnh, ít nói. Còn với tôi, cậu ấy chỉ là Huân thôi. Một người có thể ngồi nghe tôi kể những chuyện vụn vặt, kiên nhẫn nghe tôi lải nhải cả buổi, và nhớ những điều nhỏ nhặt mà đôi khi chính tôi còn chả nhớ. Huân cứ thế bước vào những ngày tháng cấp ba của tôi, nhẹ nhàng đến mức tôi chẳng hề nhận ra. Từ lúc nào, việc Huân bên cạnh tôi đã trở nên quen thuộc trong mắt mọi người. Những lời trêu chọc về hai đứa cũng bắt đầu xuất hiện nhiều hơn. Ban đầu, tôi chỉ cười cho qua, chẳng mấy để tâm đến chúng."
      },
      {
        "type": "para",
        "text": "Tôi từng nghĩ những lời trêu chọc ấy chẳng đáng để tâm, cho đến khi chính tôi cũng bắt đầu mong chúng là thật. Tôi bắt đầu để ý đến Huân nhiều hơn, để ý cả những điều nhỏ nhặt mà trước đây chẳng bao giờ khiến tôi bận tâm. Có những lúc tôi tự hỏi vì sao mình lại nghĩ nhiều đến thế, nhưng rồi tôi cũng chẳng muốn tìm câu trả lời cho điều đó. Tôi chỉ muốn mọi thứ cứ tiếp tục như thế. Chỉ cần Huân vẫn ở đó, vẫn là người tôi có thể tìm đến bất cứ khi nào, không cần một cái tên nào khác cho mối quan hệ này. Có lẽ vì vậy mà tôi đã mất rất lâu mới nhận ra, thứ khiến tôi sợ thay đổi không phải là tình bạn của chúng tôi, mà là cảm xúc của chính mình. Càng để ý, tôi càng nhận ra Huân đối xử với tôi rất tốt, tốt đến mức nhiều lúc chính tôi cũng không biết phải gọi tên sự quan tâm ấy là gì. Cậu luôn để ý những điều nhỏ nhặt xoay quanh tôi, nhớ tôi thích gì, ghét gì, đôi khi còn chẳng cần tôi phải nói ra."
      },
      {
        "type": "para",
        "text": "Tôi vẫn nhớ có lần trên bàn mình xuất hiện một phần ăn sáng, đúng món tôi vẫn hay mua. Tôi ngơ ngác nhìn một lúc rồi quay sang hỏi Huân. Cậu chỉ bình thản đáp rằng tiện đường mua. Tôi cũng chẳng hỏi gì thêm, chỉ ngồi xuống ăn như thể đó là một chuyện hết đỗi bình thường. Kể từ đó, tôi dẫn quen với việc mỗi buổi sáng trên bàn mình có thêm một phần đồ ăn sáng, toàn những món tôi thích. Và chẳng cần đoán, tôi cũng biết đó là của ai. Huân không chỉ nhớ những món tôi thích, cậu còn nhớ cả những điều nhỏ nhặt mà đôi khi chính tôi cũng chẳng để tâm. Có những chuyện tôi chỉ vô tình kể với cậu trong lúc nói chuyện, vậy mà sau này cậu vẫn nhớ. Đôi khi chính tôi còn ngạc nhiều vì cậu nhớ những chuyện đó còn rõ hơn cả tôi."
      },
      {
        "type": "para",
        "text": "Có lẽ chính từ những chuyện nhỏ nhặt như thế, tôi dần quen với việc bên cạnh mình lúc nào cũng có Huân. Cậu cứ thế quan tâm tôi, còn tôi cũng dần coi những điều ấy như một phần trong những ngày tháng đi học của mình. Cho đến một lần, khi cả hai đang ngồi ở quán café học bài, tôi bỗng hỏi cậu:"
      },
      {
        "type": "para",
        "text": "“Huân này, sao cậu đối xử với tớ tốt thế?”"
      },
      {
        "type": "para",
        "text": "“Bạn bè giúp đỡ nhau thôi.”"
      },
      {
        "type": "para",
        "text": "Nhận được câu trả lời từ cậu, tôi chẳng biết phải nói gì thêm, chỉ cười rồi cúi xuống tiếp tục làm bài. Chuyện ấy cứ thế trôi qua, giống như bao câu chuyện khác giữa chúng tôi. Nhưng chẳng hiểu từ lúc nào, tôi bắt đầu để ý đến Huân nhiều hơn trước. Càng để ý, tôi càng thấy Huân khác với những người bạn của mình. Tôi bắt đầu nhớ những việc cậu từng làm cho tôi, nhớ những câu nói tưởng chừng như chẳng có gì đặc biệt. Và chẳng biết từ bao giờ, trong lòng tôi đã len lỏi một thứ cảm xúc khác lạ. Không rõ ràng, cũng chẳng đủ để gọi tên, chỉ biết rằng càng về sau, tôi càng không thể coi Huân đơn giản là một người bạn nữa."
      },
      {
        "type": "para",
        "text": "Tôi không cố tìm hiểu xem cảm giác ấy là gì. Có lẽ vì tôi sợ một khi gọi đúng tên nó, mọi thứ giữa chúng tôi cũng sẽ thay đổi. Thế nên tôi cứ giữ cảm xúc ấy cho riêng mình, vẫn ở bên cậu như chưa từng có chuyện gì xảy ra. Có những lúc tôi rất muốn biết, nếu mình nói ra thì Huân sẽ phản ứng như thế nào. Nhưng mỗi khi định mở lời, tôi lại thôi. Tôi sợ mất đi điều đang có, sợ đến cả việc nhìn mặt nhau như trước cũng trở nên khó xử. Chỉ là càng lâu, tôi càng khó xem Huân như một người bạn bình thường. Tôi bắt đầu mong chờ những lần được gặp cậu, để ý từng câu nói, từng việc nhỏ nhặt mà Huân làm cho mình. Và có lẽ, tôi đã thích cậu lúc nào không hay."
      },
      {
        "type": "para",
        "text": "Tôi vẫn giữ mọi thứ như vậy cho đến những ngày cuối cùng của năm cấp ba. Vẫn có thể dễ dàng tìm thấy Huân ở những chỗ quen thuộc, vẫn có thể kéo cậu đi mua đồ sau giờ học, hay ngồi cạnh cậu mỗi khi chẳng biết làm gì. Khi ấy, tôi chưa từng nghĩ mình cần phải ghi nhớ những điều ấy, bởi tôi cứ nghĩ sau này chúng tôi vẫn sẽ còn nhiều thời gian."
      },
      {
        "type": "para",
        "text": "Vậy mà chẳng bao lâu sau, chúng tôi đã đứng trước những ngày cuối cùng của thời học sinh. Mọi thứ diễn ra nhanh hơi tôi nghĩ. Sau khi tốt nghiệp, chúng tôi học hai nơi khác nhau. Ban đầu tôi vẫn nghĩ khoảng cách ấy chẳng có gì đáng kể, chúng tôi vẫn có thể nhắn tin cho nhau bất cứ lúc nào. Nhưng khi bước vào cuộc sống đại học, mỗi người có thêm những người bạn mới, những việc phải lo, những cuộc hẹn riêng. Tin nhắn càng ít đi, những cuộc trò chuyện cũng ngắn hơn, rồi chẳng biết từ lúc nào, chúng tôi không còn tìm đến nhau nữa. Mọi thứ cứ tự nhiên như vậy, đến khi tôi nhận ra thì đã rất lâu rồi tôi chưa nói chuyện với Huân, cứ thế mà bỏ lỡ cậu ấy."
      },
      {
        "type": "para",
        "text": "Một cơn gió lướt qua, mang theo vài chiếc lá vàng rơi xuống trước mặt, kéo tôi khỏi những hồi tưởng về năm tháng ấy. Tôi đưa mắt nhìn quay, dòng người vẫn tấp nập qua lại trên con phố. Huân đã đi khá xa. Tôi nhìn theo bóng lưng ấy, rồi tự nhủ “Có lẽ như vậy cũng tốt”. Năm năm đã trôi qua, có những người chỉ nên là một phần của ký ức."
      },
      {
        "type": "para",
        "text": "Tôi khẽ thu ánh mắt lại, quyết định quay đi. Giữa tiếng xe cộ tấp nập, tiếng người nói chuyện và dòng người đang không ngừng qua lại, một tiếng gọi bất chợt hòa vào giữa những âm thanh hỗn tạp của con phố."
      },
      {
        "type": "para",
        "text": "“Trang.”"
      }
    ]
  },
  {
    "id": "bk-gui-ky-uc",
    "slug": "gui-ky-uc",
    "title": "Gửi Ký Ức",
    "genre": "Truyện ngắn",
    "authorId": "u-tranhalinh",
    "coverTemplate": "kem-nang",
    "coverImage": "",
    "effect": "fireflies",
    "hearts": 33,
    "status": "published",
    "createdAt": "2026-11-19",
    "reviewNote": "",
    "synopsis": "Chiều hôm ấy, tôi đi trên con đường mà ngày nhỏ Đăng và tôi vẫn thường đi qua. Tôi cũng chẳng có việc gì đặc biệt phải đến đây. Chỉ là sau buổi học, thay vì rẽ về nhà như mọi ngày, tôi lại vô thức đi theo…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Chiều hôm ấy, tôi đi trên con đường mà ngày nhỏ Đăng và tôi vẫn thường đi qua. Tôi cũng chẳng có việc gì đặc biệt phải đến đây. Chỉ là sau buổi học, thay vì rẽ về nhà như mọi ngày, tôi lại vô thức đi theo con đường cũ. Có lẽ con người ta đôi khi cũng kỳ lạ, cứ đến một lúc nào đó lại muốn quay về những nơi mình từng nghĩ rằng đã quên. Con đường trước mắt vẫn mang dáng vẻ quen thuộc, chỉ có hàng cây hai bên đã cao hơn, bức tường nhà bác Tư đã phủ thêm một lớp rêu và những căn nhà cũ cũng thay đổi ít nhiều. Tôi vừa đi vừa nghĩ vu vơ thì bất chợt nhìn thấy một bóng người phía trước. Chàng trai ấy đang đi chậm rãi, lưng quay về phía tôi. Chỉ một bóng lưng thôi, vậy mà trái tim tôi bỗng đập hẫng đi một nhịp. Tôi đứng khựng lại, nheo mắt nhìn về phía trước. \"Tôi biết tôi bị cận, nhưng tôi chắc chắn đó là bóng lưng của cậu ấy”"
      },
      {
        "type": "para",
        "text": "Tôi không hiểu vì sao mình lại chắc chắn đến thế. Có những người, dù đã rất lâu không gặp, ta vẫn có thể nhận ra họ giữa đám đông chỉ qua một ánh nhìn. Có lẽ trí nhớ đã giữ lại bóng người ấy thay cho đôi mắt. Người con trai phía trước dường như cảm nhận được ánh mắt của tôi. Cậu chậm rãi quay lại. Ánh mắt hai chúng tôi vô thức chạm nhau."
      },
      {
        "type": "para",
        "text": "Tôi đứng yên."
      },
      {
        "type": "para",
        "text": "Cậu cũng đứng yên."
      },
      {
        "type": "para",
        "text": "Không một lời chào, không một tiếng gọi tên. Chỉ có ánh mắt của hai người xa lạ mà quen thuộc nhìn nhau giữa con đường từng đi qua vô số lần. Tôi không biết Đăng đang nghĩ gì. Có thể cậu cũng nhận ra tôi hoặc là không. Nhưng tôi biết mình đã nhận ra cậu. Chỉ một khoảnh khắc ấy thôi cũng đủ khiến những năm tháng tưởng chừng như đã ngủ quên trong tôi bỗng nhiên thức dậy."
      },
      {
        "type": "para",
        "text": "Tôi và Đăng là thanh mai trúc mã từ nhỏ. Hai gia đình vốn thân thiết, nhà tôi và nhà cậu chỉ cách nhau vài căn. Mẹ Đăng thường sang nhà tôi chơi, còn mẹ tôi có món gì ngon cũng chẳng quên phần nhà cậu. Bởi thế, từ khi còn học mầm non, tôi đã quen với việc mỗi sáng vừa mở cửa đã thấy Đăng đứng ngoài cổng chờ mình. Cậu lúc nào cũng đi trước, còn tôi thì chậm chạp phía sau. Có lần tôi không muốn đến lớp, cứ ôm lấy cánh cổng khóc nức nở. Đăng chẳng biết dỗ thế nào, cuối cùng chỉ nắm tay tôi rồi nói: “Đi thôi, tớ ở đây mà.” Một câu nói trẻ con, vậy mà tôi lại tin đến tận bây giờ."
      },
      {
        "type": "para",
        "text": "Lên tiểu học, hai đứa cùng nhau đạp xe đến trường. Chiếc xe của tôi lúc nào cũng chạy chậm hơn. Đăng thường đạp lên trước một đoạn rồi quay đầu lại nhìn tôi. Tôi còn nhớ rõ giọng cậu mỗi sáng."
      },
      {
        "type": "para",
        "text": "“Hương ơi, nhanh lên!”"
      },
      {
        "type": "para",
        "text": "“Tớ đang đạp nhanh hết sức rồi!”"
      },
      {
        "type": "para",
        "text": "“Cậu mà cũng gọi là nhanh à?”"
      },
      {
        "type": "para",
        "text": "Tôi tức tối đạp mạnh hơn, còn cậu ấy thì vẫn cười rồi đạp thật nhanh về phía trước. Nhưng dù có đi nhanh đến đâu, cuối cùng Đăng vẫn luôn đứng ở đầu ngõ chờ tôi."
      },
      {
        "type": "para",
        "text": "Có lần xe tôi tuột xích giữa đường, Đăng ngồi xổm xuống sửa giúp. Bàn tay cậu dính đầy dầu mỡ nhưng vẫn chẳng than một câu. Sửa xong, cậu đứng dậy phủi tay rồi nói: “Sau này xe hỏng thì cứ gọi tớ.” Khi ấy tôi còn nghĩ, nếu chiếc xe cứ hỏng mãi thì tốt biết bao, bởi như vậy tôi sẽ có lý do để gọi Đăng mãi."
      },
      {
        "type": "para",
        "text": "Chúng tôi lớn lên bằng những câu chuyện chẳng có gì đặc biệt. Có một lần hai đứa rủ nhau hái mấy quả ổi chín bên hàng rào nhà hàng xóm. Đăng trèo lên cây, còn tôi đứng dưới giữ chiếc túi vải. Đang hí hửng chia nhau chiến lợi phẩm thì bác hàng xóm bất ngờ mở cửa. Hai đứa chạy thục mạng, đến cuối ngõ mới dám dừng lại. Tôi cười đến đau bụng, còn Đăng vừa thở vừa trách:"
      },
      {
        "type": "para",
        "text": "“Lần sau tớ hái, cậu đừng có ăn hết.”"
      },
      {
        "type": "para",
        "text": "“Tại cậu hái ít quá!”"
      },
      {
        "type": "para",
        "text": "“Thế lần sau tự trèo mà hái.”"
      },
      {
        "type": "para",
        "text": "“Được thôi!”"
      },
      {
        "type": "para",
        "text": "Nhưng lần sau, người trèo cây vẫn là Đăng."
      },
      {
        "type": "para",
        "text": "Có một mùa hè, hai đứa đạp xe về ngay lúc trời đổ mưa. Tôi đứng trú dưới mái hiên, nhất quyết không chịu về vì sợ ướt. Đăng dắt xe ra giữa sân rồi quay lại nhìn tôi."
      },
      {
        "type": "para",
        "text": "“Cậu không về à?”"
      },
      {
        "type": "para",
        "text": "“Đợi tạnh.”"
      },
      {
        "type": "para",
        "text": "“Thế chắc tối mới tạnh.”"
      },
      {
        "type": "para",
        "text": "“Vậy tớ đợi đến tối.”"
      },
      {
        "type": "para",
        "text": "Đăng bật cười rồi bất ngờ đạp xe lao vào màn mưa. Tôi nhìn theo vài giây, cuối cùng chẳng hiểu vì sao lại chạy theo cậu. Hai đứa đạp xe dưới cơn mưa mùa hạ, áo quần ướt sũng, tóc bết vào trán. Về đến nhà, tôi bị cảm, còn Đăng bị hai bà mẹ mắng cho một trận. Vậy mà tối hôm ấy, cậu vẫn lén đứng ngoài cửa sổ ném vào phòng tôi một túi bánh."
      },
      {
        "type": "para",
        "text": "Những năm tháng ấy cứ thế nối tiếp nhau. Từ mầm non đến tiểu học, rồi cấp hai, Đăng vẫn luôn ở bên tôi. Tôi đã quen với việc trong mỗi mảnh ký ức đều có hình bóng của người con trai ấy. Có lúc tôi nghĩ, nếu tuổi thơ là một cuốn sách, thì có lẽ Đăng sẽ xuất hiện ở gần như mọi trang."
      },
      {
        "type": "para",
        "text": "Cho đến năm lớp chín. Đăng nói với tôi rằng gia đình cậu phải chuyển đi. Tôi vẫn nhớ ngày hôm ấy. Hai đứa đứng trên con đường quen thuộc, chiếc xe đạp dựng bên cạnh. Tôi cố tỏ ra bình thường, bởi khi ấy tôi vẫn nghĩ chuyển đi rồi sẽ có ngày gặp lại. Trẻ con vốn không hiểu khoảng cách đáng sợ đến thế nào."
      },
      {
        "type": "para",
        "text": "Ngày Đăng rời đi, tôi đứng nhìn chiếc vali bên chân cậu mà chẳng biết phải nói gì. Đăng nhìn tôi một lúc lâu rồi khẽ cười."
      },
      {
        "type": "para",
        "text": "“Sau này lớn, tớ sẽ quay trở về để cưới cậu.”"
      },
      {
        "type": "para",
        "text": "Tôi bật cười vì nghĩ đó chỉ là một câu nói đùa."
      },
      {
        "type": "para",
        "text": "“Thật không?”"
      },
      {
        "type": "para",
        "text": "“Thật.”"
      },
      {
        "type": "para",
        "text": "“Nhỡ tớ không chờ thì sao?”"
      },
      {
        "type": "para",
        "text": "Đăng nhún vai, vẻ mặt tự tin đến buồn cười."
      },
      {
        "type": "para",
        "text": "“Thì tớ sẽ tìm cách làm cậu chờ.”"
      },
      {
        "type": "para",
        "text": "Tôi khi ấy đã tin. Tin vào lời hứa ấy bằng tất cả sự ngây thơ của một đứa trẻ mười bốn tuổi. Tôi cứ nghĩ thời gian sẽ chẳng thể làm thay đổi điều gì. Nhưng khi Đăng rời đi, tôi mới biết những ngày không có cậu buồn chán đến mức nào. Ban đầu chúng tôi vẫn giữ liên lạc. Tuy nhiên,những dòng tin nhắn dần ngắn lại, những cuộc gọi dần ít hơn, rồi cuối cùng biến mất. Tôi bước vào cấp ba, cậu cũng có cuộc sống riêng. Ba năm trôi qua, nhanh đến mức đôi khi tôi tự hỏi liệu những năm tháng ấy có thật sự tồn tại hay không."
      },
      {
        "type": "para",
        "text": "Và bây giờ, khi cả hai đã học lớp mười hai, tôi lại gặp Đăng trên chính con đường này."
      },
      {
        "type": "para",
        "text": "Tôi vẫn đứng đó nhìn cậu. Những ký ức cũ cứ nối tiếp nhau trong đầu. Tôi nhớ lời hứa năm nào. Tôi nhớ bàn tay nhỏ từng nắm lấy tay mình. Tôi nhớ những buổi sáng cùng đạp xe, những quả ổi hái trộm, những trận mưa mùa hạ. Tôi bất giác nghĩ, liệu Đăng có còn nhớ không? Liệu cậu có từng quay về và tìm tôi như lời hứa đã từng?"
      },
      {
        "type": "para",
        "text": "Tôi chìm quá sâu vào dòng suy nghĩ của mình đến mức không nhận ra bên cạnh Đăng đã xuất hiện một cô gái."
      },
      {
        "type": "para",
        "text": "Một giọng nói nhẹ nhàng vang lên, kéo tôi trở về thực tại."
      },
      {
        "type": "para",
        "text": "“Đăng.”"
      },
      {
        "type": "para",
        "text": "Tôi khựng lại."
      },
      {
        "type": "para",
        "text": "Cái tên ấy."
      },
      {
        "type": "para",
        "text": "Đã lâu rồi tôi không nghe thấy nó được gọi lên bởi một người khác."
      },
      {
        "type": "para",
        "text": "Tôi nhìn về phía trước. Cô gái ấy bước đến bên Đăng, tự nhiên nắm lấy tay cậu. Đăng không hề né tránh. Cậu nhìn cô, rồi khẽ cười."
      },
      {
        "type": "para",
        "text": "Tôi đứng im."
      },
      {
        "type": "para",
        "text": "Hóa ra người trước mặt tôi thật sự là Đăng."
      },
      {
        "type": "para",
        "text": "Và hóa ra trong lòng cậu cũng đã có một người bước vào vị trí đã từng dành cho tôi trước khi tôi kịp xuất hiện trở lại."
      },
      {
        "type": "para",
        "text": "Tôi nhìn bàn tay hai người đang nắm lấy nhau. Bàn tay ấy từng kéo tôi chạy qua những con ngõ nhỏ, từng chìa ra mỗi khi tôi ngã, từng thuộc về cậu bé đã nói rằng sau này sẽ quay về cưới tôi. Nhưng bây giờ, nó đang nắm lấy tay một người khác."
      },
      {
        "type": "para",
        "text": "Tôi chợt hiểu."
      },
      {
        "type": "para",
        "text": "Chúng tôi đã bỏ lỡ nhau."
      },
      {
        "type": "para",
        "text": "Không phải vì ai phản bội ai. Không phải vì ai có lỗi. Chỉ là ba năm qua đủ dài để một người bước sang một cuộc đời khác, còn tôi thì vẫn vô thức đứng lại ở nơi lời hứa năm mười bốn tuổi được nói ra."
      },
      {
        "type": "para",
        "text": "Tôi muốn khóc, nhưng nước mắt lại không tài nào rơi nổi. Trong lòng tôi chỉ có một khoảng trống rất sâu. Tôi từng nghĩ nếu một ngày gặp lại Đăng, tôi sẽ hỏi cậu có còn nhớ lời hứa đó không. Nhưng giờ đây, câu hỏi ấy bỗng trở nên vô nghĩa."
      },
      {
        "type": "para",
        "text": "Tôi quay người bước đi."
      },
      {
        "type": "para",
        "text": "Phía sau, giọng Đăng dường như vang lên, nhưng tôi không quay lại."
      },
      {
        "type": "para",
        "text": "Tôi cứ đi thẳng."
      },
      {
        "type": "para",
        "text": "Tôi đau, tất nhiên là đau. Nhưng có lẽ tôi không đau vì Đăng có người yêu. Tôi đau vì cuối cùng cũng phải thừa nhận rằng có một đoạn tuổi thơ tôi đã giữ lại quá lâu. Tôi từng nghĩ mình đang chờ một người, nhưng hóa ra tôi chỉ đang chờ một phiên bản của chính mình — cô bé mười bốn tuổi vẫn tin rằng một lời hứa có thể giữ hai người ở lại bên nhau."
      },
      {
        "type": "para",
        "text": "Tối hôm ấy, tôi nằm trên giường rất lâu. Tôi tự hỏi liệu mình có còn buồn không. Có. Nhưng không đến mức không thể bước tiếp. Có lẽ đó chỉ là cảm xúc nhất thời khi bất ngờ gặp lại người từng quan trọng. Hoặc có lẽ tôi chỉ tiếc một thời đã qua."
      },
      {
        "type": "para",
        "text": "Tôi nhắm mắt, tự nói với mình: “Thu Hương, cậu lớn rồi.”"
      },
      {
        "type": "para",
        "text": "Đúng vậy."
      },
      {
        "type": "para",
        "text": "Tôi đã lớn rồi."
      },
      {
        "type": "para",
        "text": "Và Đăng cũng vậy."
      },
      {
        "type": "para",
        "text": "Có những người bước vào tuổi thơ của ta, cùng ta đi qua những năm tháng đẹp nhất, rồi cuối cùng lại trở thành người chỉ có thể đứng trong ký ức. Điều đó không khiến những gì từng có trở nên giả dối. Chỉ là chúng đã hoàn thành vai trò của mình."
      },
      {
        "type": "para",
        "text": "Tôi bắt đầu học cách buông bỏ. Tôi chăm sóc bản thân hơn, thay đổi cách ăn mặc, học cách tự tin và dành nhiều thời gian cho việc học. Tôi đặt mục tiêu đỗ vào ngôi trường đại học mình mơ ước. Không phải để Đăng nhìn thấy, càng không phải để chứng minh rằng tôi sống tốt hơn khi không có cậu. Tôi chỉ muốn trở thành một người mà chính mình có thể tự hào."
      },
      {
        "type": "para",
        "text": "Một năm sau, khi cầm trên tay giấy báo đỗ đại học với thành tích đứng đầu, tôi lại nhớ đến con đường cũ."
      },
      {
        "type": "para",
        "text": "Tôi quay về đó một lần nữa."
      },
      {
        "type": "para",
        "text": "Hàng cây vẫn đứng im trong gió. Bức tường cũ vẫn phủ rêu. Con đường vẫn là con đường ngày ấy, chỉ có tôi là đã khác."
      },
      {
        "type": "para",
        "text": "Tôi đứng lại một lúc rồi khẽ cười."
      },
      {
        "type": "para",
        "text": "“Đăng à, cuối cùng tớ cũng lớn rồi.”"
      },
      {
        "type": "para",
        "text": "Lần này, tôi không chờ câu trả lời."
      },
      {
        "type": "para",
        "text": "Tôi quay người bước đi, để lại những kí ức nằm lại phía sau. Có những lời hứa sinh ra chỉ để đẹp trong ký ức, có những người từng là cả tuổi thơ nhưng không thể trở thành tương lai. Và có những con đường, ta phải đi qua một lần nữa mới đủ can đảm để bước tiếp"
      },
      {
        "type": "para",
        "text": "Tôi bước về phía trước."
      },
      {
        "type": "para",
        "text": "Không ngoảnh lại."
      },
      {
        "type": "heading",
        "text": "Ngoại truyện"
      },
      {
        "type": "para",
        "text": "Vài năm sau, tôi quay trở lại con đường ấy. Con đường cũ ngày nào giờ đã được sửa sang lại, mặt đường bê tông gồ ghề năm xưa nay đã được trải một lớp nhựa phẳng lỳ và sạch sẽ. Hàng cây ổi ngày nào giờ đã lớn, cành lá sum sê vươn rộng che mát cả một khoảng không gian, xào xạc trong gió như đang thì thầm với tôi về những câu chuyện ngày xưa cũ. Những bức tường bợt màu, phủ đầy rêu phong năm nào giờ đã được sơn lại bằng những gam màu mới ấm áp và tươi sáng hơn. Ngay cả căn nhà cũ của bác Tư cũng đã được sửa sang thành một khoảng sân nhỏ trồng đầy hoa. Mọi thứ đều thay đổi, và cả tôi cũng vậy."
      },
      {
        "type": "para",
        "text": "Cô bé ngây thơ, dễ mềm lòng và cứ đắm chìm trong những hoài niệm tuổi mười bốn ngày nào giờ đã thật sự trưởng thành. Tôi không còn là đứa trẻ chỉ biết đứng trốn sau lưng người khác hay mải mê chờ đợi một lời hứa vô định. Thời gian và những trải nghiệm đã dạy tôi biết tự lập, biết yêu thương chính mình, mạnh mẽ hơn trước những biến cố và bình thản đón nhận mọi sự thay đổi trong cuộc sống Tôi mỉm cười, lòng nhẹ tênh khi nhận ra bản thân đã đi qua những ngày tháng hoài niệm của tuổi trẻ bằng một tâm thế vững vàng và kiêu hãnh nhất."
      },
      {
        "type": "para",
        "text": "Đang thả hồn theo từng nhịp bước chậm rãi, tôi bất giác khựng lại khi nhận ra phía trước có một bóng người. Nhưng lần này, người đó không phải là Đăng."
      },
      {
        "type": "para",
        "text": "Người con trai ấy đứng dưới bóng râm của hàng cây, tay cầm chiếc ô che bớt cái nắng hanh hao của buổi chiều muộn, trên môi là nụ cười ấm áp quen thuộc cùng ánh mắt đong đầy sự dịu dàng, kiên nhẫn chờ đợi tôi. Đó là Gia Huy — người đã bước vào cuộc đời tôi sau những năm tháng tôi học được cách buông bỏ quá khứ. Anh không mang đến những lời hứa hò hẹn hoa mỹ của tuổi học trò, cũng chẳng có những hoài niệm ngây thơ năm mười bốn tuổi. Nhẹ nhàng và sâu lắng, Huy chinh phục tôi bằng sự thấu hiểu, bằng sự đồng hành kiên trì qua từng giai đoạn khó khăn nhất của thời sinh viên, và bằng một bờ vai đủ vững chãi để tôi luôn cảm thấy an yên mỗi khi dựa vào. Nếu như Đăng là mảnh ghép rực rỡ nhưng dở dang của tuổi trẻ, thì Gia Huy lại là bình yên, là hiện tại và là người cùng tôi xây đắp cả chặng đường tương lai phía trước."
      },
      {
        "type": "para",
        "text": "Tôi nhìn anh, lòng trào dâng một cảm giác hạnh phúc. Tôi rảo bước nhanh hơn, tiến về phía người con trai đang đứng đợi mình, bàn tay tự nhiên đan chặt lấy bàn tay anh. Ngoảnh đầu nhìn lại con đường cũ lần cuối, tôi khẽ mỉm cười thầm gửi một lời chào tạm biệt trọn vẹn đến những năm tháng thanh xuân đã qua. Tuổi thơ đã ở lại phía sau, còn hạnh phúc thực sự của tôi, lúc này, đang nằm trọn trong bàn tay ấm áp của người bên cạnh."
      },
      {
        "type": "para",
        "text": "Lần này, lòng tôi hoàn toàn an yên, và không bao giờ còn ngoảnh lại."
      }
    ]
  },
  {
    "id": "bk-guong-vo",
    "slug": "guong-vo",
    "title": "Gương vỡ",
    "genre": "Truyện ngắn",
    "authorId": "u-hoangquoccuong",
    "coverTemplate": "phuong-do",
    "coverImage": "",
    "effect": "rainbow",
    "hearts": 52,
    "status": "published",
    "createdAt": "2026-11-16",
    "reviewNote": "",
    "synopsis": "Mưa đầu mùa trút xuống mái tôn căn phòng trọ cuối dãy, kêu lên những tiếng chát chúa như gõ vào đầu. Trong góc nhà, chiếc bàn gỗ ép đã mục một bên chân được chêm bằng mấy mảnh gạch vỡ nghiêng hẳn sang một…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Mưa đầu mùa trút xuống mái tôn căn phòng trọ cuối dãy, kêu lên những tiếng chát chúa như gõ vào đầu. Trong góc nhà, chiếc bàn gỗ ép đã mục một bên chân được chêm bằng mấy mảnh gạch vỡ nghiêng hẳn sang một bên."
      },
      {
        "type": "para",
        "text": "Bà Hạnh giằng lấy chiếc gối mỏng trên tay Mai. Bà ho khẹc khẹc, dấu vết của những đêm thức trắng ở các sòng bài dưới quê hiện rõ trên quầng mắt thâm quầng và lớp phấn rẻ tiền đã trôi nham nhở."
      },
      {
        "type": "para",
        "text": "\"Nó mười bốn rồi chứ nhỏ mót gì nữa! Dưới xưởng may dưới đó người ta nhận việc làm ca, tháng cũng kiếm được ba bốn triệu. Tôi nuôi nó từ đỏ hỏn, giờ tôi vỡ nợ, nó không theo tôi về gánh thì ai gánh?\""
      },
      {
        "type": "para",
        "text": "\"Nợ của bà chứ nợ của nó à?\" Ông Thành rít một hơi thuốc lá quấn, nhả ra luồng khói đặc quánh, cay xè. \"Tám năm bà đi biền biệt, biệt tích không một mảnh thư. Giờ túng quá mò về kéo nó đi làm chui làm lủi? Tôi không cho!\""
      },
      {
        "type": "para",
        "text": "\"Ông giữ nó làm gì?\" Bà Hạnh đập mạnh tay xuống mặt bàn, giọng chua chát. \"Đừng có giả vờ thương con! Ông giữ nó để hằng ngày nó nấu cơm, giặt đồ cho ông, rồi chiều chiều dong nó đi nhặt ve ve bán lấy tiền nhậu chứ gì? Hai vợ chồng nhà này lạ gì nhau nữa mà giấu!\""
      },
      {
        "type": "para",
        "text": "Cú đập tay quá mạnh làm chiếc bàn gãy sụp hẳn một bên. Tấm gương soi cũ đặt tựa vào tường trượt xuống, đập vào mép gạch vỡ tan thành nhiều mảnh. Một mảnh bắn đến tận chỗ Mai đang ngồi."
      },
      {
        "type": "para",
        "text": "Căn phòng đột nhiên lặng đi, chỉ còn tiếng mưa xè xè ngoài hiên."
      },
      {
        "type": "para",
        "text": "Hai người lớn nhìn nhau, thở hồng hộc. Họ không đánh nhau nữa vì chiếc bàn đã gãy, và vì cả hai đều đã mệt. Trong mắt họ không có tình thương, cũng chẳng có sự ân hận. Chỉ có sự lì lợm, túng thuẫn của những kẻ bị cái nghèo dồn vào chân tường, quay sang xâu xé lẫn nhau và xâu xé luôn cả đứa con."
      },
      {
        "type": "para",
        "text": "\"Mai! Mày chọn đi.\" Bà Hạnh tiến lại, chộp lấy cổ tay Mai. Ngón tay bà dài, móng tay bám vệt đen bẩn, siết chặt đến mức làm da cổ tay cô bé đỏ lừ. \"Theo mẹ về quê, hay ở lại cái ổ chuột này với bố mày?\""
      },
      {
        "type": "para",
        "text": "Ông Thành không lao vào giằng nữa. Ông chỉ ngồi trên chiếc ghế nhựa nứt, mắt dại đi vì khói thuốc và rượu muộn, nhìn chằm chằm vào đứa con gái."
      },
      {
        "type": "para",
        "text": "Mai không khóc. Ở tuổi mười tư, cô bé đã qua cái thời biết sợ hãi hay tủi thân mỗi khi bố mẹ cãi nhau. Cô cúi xuống, nhặt mảnh gương vỡ dưới chân lên. Bờ sắc của miếng thủy tinh cứa nhẹ vào ngón tay trỏ. Một vệt máu đỏ tươiứa ra, ngấm vào vạt áo cũ."
      },
      {
        "type": "para",
        "text": "Mai không xuýt xoa, cũng chẳng buồn lau đi. Cô bé đưa mảnh gương lên, nhìn vào đó. Trong miếng thủy tinh bé tẹo, cô chỉ thấy một phần trán của mẹ và đôi mắt lờ đờ của bố. Không có ai nhìn toàn vẹn, và cũng chẳng có ai nhìn thấy cô."
      },
      {
        "type": "para",
        "text": "\"Thầy giáo làm hồ sơ cho con chuẩn bị thi vào trường nội trú rồi , trong đó sẽ có chỗ ăn chỗ ở và sẽ được hỗ trợ khoản học phí , cuối năm con sẽ cố vào trường đó \" Mai vừa nói vừa nhẹ nhàng gỡ tay bà Hạnh ra. Giọng cô bé không giận dữ, chỉ phẳng lặng như mặt nước đông."
      },
      {
        "type": "para",
        "text": "Hai người lớn sững người. Câu nói đơn độc của đứa trẻ mười bốn tuổi như một gáo nước lạnh tạt thẳng vào sự ích kỷ của họ. Bà Hạnh nhìn vệt máu tươi thấm trên vạt áo con, bàn tay thô ráp run run định giơ ra định chạm vào ngón tay con rồi lại lóng ngóng rụt về. Ông Thành buông rơi điếu thuốc quấn dở xuống sàn nhà ẩm ướt, tàn thuốc tắt ngấm."
      },
      {
        "type": "para",
        "text": "Mai không trách móc, không vạch tòi ai đúng ai sai. Cô bé cẩn thận gom những mảnh gương vỡ gói gọn vào một tờ báo cũ, để lên góc kệ chén tránh cho ai giẫm phải, rồi âm thầm xếp vài bộ quần áo đi học đã ngả màu vào chiếc cặp sờn."
      },
      {
        "type": "para",
        "text": "Khi bóng lưng nhỏ bé của Mai khuất sau làn mưa ngoài cửa, căn phòng trọ rơi vào một khoảng trống im lặng đến đáng sợ. Bà Hạnh ngồi gục xuống góc giường, hai tay ôm lấy mặt khóc không thành tiếng. Ông Thành tiến lại chiếc bàn gãy, vô thức nhìn vào gói báo chứa những mảnh gương vỡ , nơi phản chiếu sự đổ nát do chính họ gây ra, nhưng cũng là nơi vừa thắp lên một khoảng lặng để họ lần đầu tiên biết giật mình nhìn lại bản thân."
      }
    ]
  },
  {
    "id": "bk-mot-vong-luan-quan",
    "slug": "mot-vong-luan-quan",
    "title": "Một Vòng Luẩn Quẩn",
    "genre": "Thơ",
    "authorId": "u-nguyenhoangtu",
    "coverTemplate": "kem-nang",
    "coverImage": "",
    "effect": "fireflies",
    "hearts": 35,
    "status": "published",
    "createdAt": "2026-11-16",
    "reviewNote": "",
    "synopsis": "Giữa muôn vạn ánh sao trời, Anh đi qua cả một đời tìm em. Tưởng rằng hai phía không tên, Nào ngờ chung một mái hiên tháng ngày.",
    "blocks": [
      {
        "type": "heading",
        "text": "Một Vòng Luẩn Quẩn"
      },
      {
        "type": "poem",
        "text": "Giữa muôn vạn ánh sao trời,\nAnh đi qua cả một đời tìm em.\nTưởng rằng hai phía không tên,\nNào ngờ chung một mái hiên tháng ngày.\n\nTừ người xa lạ thành thân,\nTừ thương thành nhớ, từ gần thành xa.\nTưởng như hai phía ngân hà,\nMỗi người một hướng, cách qua muôn trùng.\n\nNhưng rồi tinh tú hồi quy,\nDẫu qua bao kiếp biệt ly, vẫn tìm.\nHóa ra chẳng phải kiếm tìm,\nMà là định mệnh: ta tìm thấy nhau."
      }
    ]
  },
  {
    "id": "bk-anh-sang-cua-nui",
    "slug": "anh-sang-cua-nui",
    "title": "Ánh sáng của núi",
    "genre": "Truyện ngắn",
    "synopsis": "Trời chưa kịp sáng, căn nhà nhỏ bên sườn đồi đã bừng lên ánh lửa. Khói quyện cùng sương sớm, mờ ảo như giấc mơ ban mai. Đôi bàn tay bé xíu đang lục đục bên bếp lửa.Cô bé…",
    "coverTemplate": "hong-dao",
    "coverImage": "",
    "effect": "petals",
    "hearts": 60,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-sungthikieutrang",
    "createdAt": "2026-11-15",
    "blocks": [
      {
        "type": "heading",
        "text": "Ánh sáng của núi"
      },
      {
        "type": "dropcap",
        "text": "Trời chưa kịp sáng, căn nhà nhỏ bên sườn đồi đã bừng lên ánh lửa. Khói quyện cùng sương sớm, mờ ảo như giấc mơ ban mai. Đôi bàn tay bé xíu đang lục đục bên bếp lửa.Cô bé ấy tên là Mải một cô bé dân tộc Mông , sinh ra và lớn lên nơi vùng núi, trong một thôn nhỏ hiền hòa. Mải sống cùng ông và cô chú, lớn lên giữa tình thương và tiếng khèn ngân nga của ông mỗi chiều. Cô yêu quê hương mình lắm , yêu nếp sống giản dị, yêu khói lam chiều, yêu cả nét văn hóa của dân tộc.Tình yêu ấy được nuôi dưỡng qua bao ngày vất vả bên nương đồi nhưng đầy tình yêu, qua dòng suối mát lành, qua ngọn gió mang hương núi rừng thân thương."
      },
      {
        "type": "para",
        "text": "Mặt trời đã lên cao qua những ngọn núi, một ngày mới bắt đầu rồi. Hôm nay Mải không phải đi học, nhưng ở vùng núi này, những ngày nghỉ học lại là những ngày công việc trên nương đang chờ đợi. Trên này, mọi người làm việc quanh năm suốt tháng, có ngày nghỉ nhưng ít lắm. “Ông với cô chú ơi, ăn sáng thôi ạ!”. Tiếng Mải gọi vang lên bên bếp lửa hồng. Mọi người quây quần bên nhau, cùng ăn bữa sáng ấm áp. Ăn xong, ai nấy lại chuẩn bị đồ đạc để lên nương, bắt đầu một ngày làm việc mới. Con đường lên nương rậm rạp cỏ cây. Mỗi bước chân như dẫm lên hương rừng ẩm ướt, nghe đâu đây tiếng chim hót trong vắt giữa không gian xanh biếc. Gió từ đỉnh núi thổi xuống, mang theo mùi ngai ngái của lá, mùi đất mới sau cơn mưa đêm qua. Từ trên cao nhìn xuống, ngôi làng nhỏ nằm nép mình bên sườn núi Mải dừng chân, đôi mắt cô sáng lên vừa thân quen, vừa tự hào. “Ông ơi, Mải khẽ nói, giọng chan chứa -làng mình đẹp quá phải không? Cả bản sắc văn hoá cũng đẹp tuyệt vời... Cháu ước gì một ngày có thể đi qua ngọn núi này, đem văn hoá dân tộc mình đi muôn nơi.” Ông chỉ mỉm cười, ánh nhìn hiền từ lấp lánh:"
      },
      {
        "type": "para",
        "text": "“Người trẻ ai cũng nghĩ được như cháu thì tốt biết bao.”"
      },
      {
        "type": "para",
        "text": "Chiều ấy, gió nhẹ lùa qua hiên nhà. Mải ngồi bên khung thêu, đôi tay khéo léo luồn từng sợi chỉ qua tấm vải. Ánh mắt Mải lấp lánh soi chiếu từng sợi chỉ xanh, đỏ, vàng,… đôi bàn tay Mải thanh thoát nhẹ nhàng và đầy vẻ dịu dàng. Từ xa, tiếng cười nói rộn ràng vang lên. Một nhóm bạn cùng thôn chạy lại, khuôn mặt ai nấy đều rạng rỡ. “Mải ơi! Đi chơi không? Hiếm lắm mới có ngày nghỉ đấy, hôm nay bọn này không phải đi chăn trâu nữa đâu!” - Một bạn gọi lớn. Mải ngẩng đầu lên, mỉm cười hiền. Cô nhìn nhóm bạn, lòng chợt thấy ấm áp. Nhưng rồi, sau thoáng lưỡng lự, cô lắc đầu: “Các bạn đi đi, mình còn phải thêu cho xong tấm này.” Tết sắp đến rồi, cô muốn có một bộ trang phục thật đẹp, thật rực rỡ một bộ váy mang trọn nét đẹp của dân tộc mình, được dệt nên bằng chính đôi tay và tình yêu của cô với quê hương. Nhóm bạn nhìn nhau, có người khẽ thở dài: “Lúc nào Mải cũng chỉ biết thêu thùa. Toàn mấy thứ cũ kỹ thôi, có ai còn mặc nữa đâu…”. Họ nói xong rồi bước đi giữa tiếng gió và tiếng lá khô xào xạc. Tiếng cười nói tan dần nơi cuối con đường. Mải vẫn ngồi đó, cúi xuống tấm vải. Cô nghe rõ từng lời bạn nói, nhưng chỉ khẽ mỉm cười. Với Mải, những đường chỉ kia không chỉ là màu sắc đó là ký ức, là hơi thở của dân tộc, là điều khiến cô thấy mình thuộc về nơi này. Tấm thổ cẩm trên tay cô dần hoàn thiện, rực rỡ trong ánh chiều muộn. Và giữa những đổi thay của bản làng, Mải vẫn ngồi đó lặng lẽ, bền bỉ, giữ lấy những điều tưởng chừng đã cũ mà với cô, lại quý giá hơn tất cả, là điều khiến cô cảm thấy vui vẻ, hạnh phúc những giá trị của quê hương dân tộc đã thấm nhuần vào trong cô trở thành một phần trái tim linh hồn không thể đánh mất trong cô."
      },
      {
        "type": "para",
        "text": "Hoa đào, hoa mận đã nở rộ trên những triền núi, sắc hồng và trắng hòa vào nắng xuân khiến không khí trở nên ấm áp hơn, chẳng còn cái lạnh cắt da của mùa đông. Bộ trang phục của Mải cũng vừa hoàn thành những đường thêu tỉ mỉ, hoa văn truyền thống lấp lánh như kể lại bao câu chuyện của người Mông. Đó không chỉ là một bộ váy, mà còn là niềm tự hào, là linh hồn văn hoá mà Mải nâng niu từ thuở bé. Hôm ấy, Mải xúng xính trong bộ váy Mông để đi dự lễ hội Gầu Tào đầu năm lễ hội không chỉ để cầu phúc, cầu may, mà còn là dịp để người dân tộc khoe vẻ đẹp văn hoá bao đời gìn giữ. Khi đến nơi, cô nhìn thấy núi đồi xanh biếc bao quanh khu vực tổ chức lễ hội, tiếng khèn réo rắt vang lên hòa với tiếng cười nói rộn ràng. Bộ váy Mông trên người cô rực rỡ, như một gam màu làm sáng cả khoảng trời đầu xuân. Thế nhưng giữa không gian lễ hội vốn là nơi hội tụ bản sắc ấy, Mải bất chợt nhận ra một điều khiến lòng cô chùng xuống đa số mọi người đều mặc trang phục hiện đại. Những chiếc áo khoác, quần jean, giày thể thao len lỏi giữa tiếng khèn, giữa cờ hoa, giữa linh hồn của một lễ hội truyền thống. Cô nhìn quanh, chỉ thấy lác đác vài người còn khoác lên mình bộ trang phục dân tộc. Cảm giác lạc lõng bỗng bao trùm. Trong khoảnh khắc ấy, câu nói của bạn bè lại vang lên trong đầu: “Giờ còn ai mặc nữa đâu…”. Câu nói tưởng chừng vô tư ấy, giờ trở thành một vết cứa nhẹ trong tim. Có lẽ xã hội hiện đại đã khiến nhiều người không còn mặn mà với những giá trị văn hoá mà cha ông gửi gắm trong từng hoa văn, từng đường chỉ. Bộ váy Mông mà cô mặc thứ từng là niềm kiêu hãnh của cả núi rừng dường như đang dần trở nên lạc lõng giữa cuộc sống đổi thay.Mải buồn bã trở về tới nhà, ông nhìn thấy liền nhẹ giọng hỏi thăm, giọng ông vẫn hiền từ như mọi ngày:"
      },
      {
        "type": "para",
        "text": "- Hôm nay đi chơi có vui không nào? Tiếng khèn trên hội chắc hay hơn ông thổi nhỉ?"
      },
      {
        "type": "para",
        "text": "Nghe ông hỏi vậy, nỗi buồn bị dồn nén trong tim Mải như vỡ òa. Cô không kiềm được mà lao vào lòng ông, khóc nấc từng hồi. Ông chưa kịp hiểu chuyện gì đang xảy ra, chỉ biết vừa xoa đầu vừa dỗ dành đứa cháu gái mà ông yêu thương. Giọng ông xen lẫn yêu thương và lo lắng: “Con bé này… có chuyện gì thì kể ông nghe xem nào.”. Mải cố nén những tiếng nấc, giọng đứt quãng, buồn bã kể lại chuyện hôm nay và những lời nói mà cô nghe được từ bạn bè:"
      },
      {
        "type": "para",
        "text": "- Con cũng chẳng hi vọng nhiều… nhưng khi nhìn thấy chỉ vài cô bác mặc trang phục dân tộc, con lại nhớ đến lời nói của bạn bè. Con thấy mình lạc lõng lắm… như thể mọi người đang thật sự quay lưng với con…"
      },
      {
        "type": "para",
        "text": "Ông nghe xong chỉ cười hiền, một nụ cười ấm. Ông nhẹ nhàng nói"
      },
      {
        "type": "para",
        "text": "- Chính vì vậy nên nơi này mới cần những người như cháu. Cháu giống như ánh dương của bản làng này… Ông tin cháu sẽ thắp sáng những giá trị đang dần tắt."
      },
      {
        "type": "para",
        "text": "Nói xong, ông khẽ ho, tiếng ho kéo dài nghe yếu đến lạ. Mải vội lau nước mắt, dìu ông vào nhà. Những lời ông nói khiến trái tim cô ấm lại, tiếp thêm cho cô niềm tin về những điều mình đang cố gắng. Nhưng cô không để ý rằng sức khỏe của ông đang ngày một cạn dần"
      },
      {
        "type": "para",
        "text": "Mùa xuân đi qua. Mải vẫn chăm chỉ học tập, tham gia nhiều hoạt động ở trường, không ngừng tìm hiểu thêm về văn hóa dân tộc mình. Nhưng sức khỏe ông thì mỗi ngày một kém yếu dần. Lúc này, Mải mới thật sự nhận ra điều đó và sự nhận ra ấy khiến tim cô thắt lại. Dù vậy, cô vẫn cố gắng hoàn thành mọi việc, rồi lại vội vã trở về nhà để chăm sóc ông, phụ cô chú việc nhà."
      },
      {
        "type": "para",
        "text": "Hôm ấy trời mưa nặng trĩu. Trên con đường về, linh cảm bất an khiến Mải bước nhanh hơn, như thể có sợi dây vô hình kéo cô chạy về nhà. Căn nhà vốn dĩ đã yên tĩnh, nay càng im lặng đến đáng sợ. Sự im lặng ấy như đóng băng cả không khí. Tim Mải đập mạnh, một nỗi lạnh buốt trườn lên sống lưng. Cô lao vào trong nhà. Cô chú đang ngồi đó, trên gương mặt là nỗi buồn sâu thẳm mà Mải chưa từng thấy. Không ai lên tiếng. Chỉ có tiếng mưa ngoài hiên đập mạnh xuống mái ngói. Mải đứng chết lặng… rồi như linh cảm được điều tàn nhẫn nhất, cô chạy về phía ông. Ông nằm đó yên lặng quá, yên lặng đến mức cô biết rằng sự tĩnh lặng ấy không còn thuộc về người sống. Trên khuôn mặt ông, nét hiền hậu vẫn còn, nhưng hơi ấm mà cô quen thuộc đã biến mất. Tiếng gọi của Mải đứt lại giữa những tiếng nấc nghẹn. Cô quỳ xuống, ôm lấy thân thể đã lạnh dần của ông, nước mắt rơi ướt cả ngực áo ông."
      },
      {
        "type": "para",
        "text": "- Ông ơi… đừng bỏ con mà… con còn chưa kịp kể với ông bao điều… ông ơi…"
      },
      {
        "type": "para",
        "text": "Tiếng khóc của cô hòa vào tiếng mưa như một vết rách sâu trong buổi chiều xám xịt mưa rơi. Cô chú chạy đến ôm lấy cô, cố kéo cô ra khỏi người ông, nhưng Mải úp mặt vào ngực ông, khóc đến tuyệt vọng, khóc đến khi cơ thể kiệt sức và ngã gục. Từ ngày ông mất, với Mải, cả thế giới như sụp đổ. Ông là người hiểu cô nhất, là bầu trời, là điểm tựa, là niềm tin của cô. Giờ đây khoảng trống ông để lại rộng đến mức cô không biết đặt bước chân đầu tiên vào đâu nữa. Cô phải xin nghỉ học nhiều ngày để ổn định tinh thần. Niềm tin vừa được ông khơi lại chưa bao lâu thì ông đã rời xa cô mãi mãi. Mải trống rỗng, mất phương hướng. Bạn bè biết chuyện, dù chẳng hiểu hết những điều cô làm, vẫn đến nhà để thăm cô. Nhưng vì quá đau lòng, cô từ chối gặp họ. Chỉ có những lời nhắn nhẹ nhàng vang lên qua cánh cửa: “Khi nào Mải cần… cứ tìm bọn này nhé”. Cô nghe mà nước mắt lại rơi, không nói được lời nào"
      },
      {
        "type": "para",
        "text": "Tối hôm đó, Mải ngồi một mình bên hiên nhà. Gió đưa hương núi rừng thoảng qua mái tóc. Chiếc khèn của ông, được treo trên tường, đong đưa theo gió rồi khẽ va vào vách gỗ, phát ra một tiếng nhỏ nhưng đủ để khoét sâu vào nỗi nhớ. Tiếng khèn ấy… tiếng ông thổi… bóng dáng ông trong những buổi chiều trên nương… tất cả tràn về, khiến cô nghẹn lại. Nhưng giữa nỗi đau ấy, Mải chợt nhận ra. Nếu cô buông xuôi, những giá trị mà ông dành cả đời để gìn giữ sẽ biến mất thật sự. Ông đã đi rồi, nhưng điều ông gửi gắm vẫn còn ở lại. Mải siết chặt tay. Cô biết mình phải đứng dậy. Phải tiếp tục đi trên con đường mình chọn. Phải trở thành ánh sáng mà ông từng tin tưởng"
      },
      {
        "type": "para",
        "text": "Hôm sau, ánh nắng bừng lên sau cơn mưa, trải vàng cả núi rừng. Và Mải cũng như được ánh sáng ấy chạm tới cô mạnh mẽ hơn cô biết mình sẽ không bao giờ bỏ cuộc nữa. Đám bạn cô gọi vọng vào “Này! Đi học thôi!” cô mỉm cười, vẫy tay đáp lại. Cả bọn cùng bước đi trong tiếng cười giòn vang. Nhìn núi rừng bao la trước mặt cô kiên định tiến về phía trước, tự nhủ rằng: “Mình sẽ trở thành ánh sáng của nơi này…”"
      }
    ]
  },
  {
    "id": "bk-sau-con-mua",
    "slug": "sau-con-mua",
    "title": "Sau cơn mưa",
    "genre": "Truyện ngắn",
    "synopsis": "Gió lành lạnh thổi những chiếc lá cuối cùng của mùa thu bay mất. Ánh nắng nhẹ nhàng chiếu sáng bản làng sau thung lũng hoa Bắc Hà, Thải Giàng Phố. Những hạt nắng len  lỏi…",
    "coverTemplate": "hong-dao",
    "coverImage": "",
    "effect": "petals",
    "hearts": 23,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-hoangthikimsieu",
    "createdAt": "2026-11-15",
    "blocks": [
      {
        "type": "heading",
        "text": "Sau cơn mưa"
      },
      {
        "type": "dropcap",
        "text": "Gió lành lạnh thổi những chiếc lá cuối cùng của mùa thu bay mất. Ánh nắng nhẹ nhàng chiếu sáng bản làng sau thung lũng hoa Bắc Hà, Thải Giàng Phố. Những hạt nắng len lỏi theo khe cửa hắt vào ngôi nhà đơn sơ của Hà Thy – một cô bé mồ côi. Trận lũ quét năm ấy đặc biệt mạnh, gần như nhấn chìm cả bản làng thung lũng ấy. Lũ đã cướp đi toàn bộ tài sản của người dân cũng như gia đình của Thy. Ngay sáng hôm sau, Hà Thy điên cuồng lục lại trong đống đổ nát ấy,cô khóc cạn nước mắt sau khi thấy các chú cán bộ tìm kiếm gia đình cô lên nhưng không còn ai sống sót."
      },
      {
        "type": "para",
        "text": "Cô bé Hà Thy năm ấy chỉ mới 11 tuổi khóc đến sưng cả mắt. Căn nhà luôn tràn ngập hơi ấm giờ chỉ còn mình cô bơ vơ không biết về đâu. Nhưng xung quanh cô vẫn còn có dân bản, những con người dù không cùng chung huyết thống máu thịt mà thương yêu cô như con cháu trong nhà. Nhà có gì cũng sẽ chia sẻ với cô, Hà Thy lớn lên trong tình yêu thương, đùm bọc giản dị nhưng đầy tình cảm của bản làng ."
      },
      {
        "type": "para",
        "text": "Thy rất chăm chỉ, mỗi ngày cô đều giúp mọi người những việc mình có thể làm. Xong xuôi cô lại lao đầu vào sách vở . Cô thương người dân nơi đây phải làm việc vất vả. Thy luôn cố gắng hơn những người khác vì cô biết chỉ có học mới có thể giúp làng thoát nghèo. Tối nào cũng thế, khi mọi người đã chìm trong giấy ngủ thì vẫn luôn thấy ánh sáng len lói qua khe cửa đơn sơ của căn nhà ấy . Mặc dù ít nói nhưng cô luôn được lòng vì tính chăm chỉ tốt bụng của mình. Hà Thy lặng lẽ sống qua những năm cấp 2 bình yên."
      },
      {
        "type": "para",
        "text": "Thoáng chốc cũng đến ngày cô bước vào cấp 3. Cô xa bản làng lên thị trấn học. Những ngày đầu chưa quen môi trường,cô thường xuyên khóc vì nhớ bố mẹ, nhớ bản làng của mình. Nhưng trong trái tim cô luôn bừng cháy lên ước mơ của mình. Cô cố gắng theo kịp bước chân của các bạn, dần dần cô cũng cởi mở và cười nhiều hơn trước. Những tháng ngày cấp 3 vô cùng cực khổ với cô. Đi làm với đi học xen kẽ. Cô vùi đầu vào sách vở cố gắng thật nhiều. Mỗi lần cô muốn từ bỏ, cô luôn nghĩ đến bảng làng vẫn luôn chờ mình cô lại không kìm được mà tiếp tục. Chẳng mấy chốc sự cố gắng của cô đã được đền đáp. Cô thi đỗ đại học."
      },
      {
        "type": "para",
        "text": "Ngày nhập học, cả làng góp tiền cho cô lên thành phố học. Cô xúc động rưng rưng, thầm quyết tâm giúp làng thoát nghèo. Cô chọn ngành công nghệ trồng trọt , ước mơ cô ấp ủ cuối cùng đã đi đến nửa chặng đường. Cô vẫn tiếp tục lao đầu vào sách vở. Những bài học cô cố gắng giải quyết đến nửa đêm nhưng cô vẫn kiên trì giải quyết. Cô cũng chăm chỉ làm thêm để có tiền học. Cuộc sống đại học không phải dễ nhưng mỗi ngày của cô luôn bình yên.Cô tập trung nghiên cứu mẫu đất làng mình xem sẽ hợp với loại cây nào. Có lúc thất bại nhưng cô vẫn luôn kiên trì nghiêm cứu."
      },
      {
        "type": "para",
        "text": "Vào một ngày ngày nắng nhẹ, trời trong xanh Hà Thy kết thúc bốn năm đại học. Cô trở về bản với tâm thế vô cùng háo hức. Xa xa, thung lũng hoa với những bông phong lan rực rỡ nhuộm màu cả một khoảng trời. Thy từ bỏ cuộc sống trên thành phố để về với bản làng thân yêu của mình. Bản làng vẫn thế nhưng giờ đây cô bé năm ấy đã trưởng thành."
      },
      {
        "type": "para",
        "text": "Cô đầu tư cho dân làng trồng rau cải, cô mua giống cùng người dân chăm sóc rau. Cô vận động mọi người lao động trồng rau nuôi cá. Cô mua một mảnh đất rồi trồng cây mận. Ngày nào cô cũng cùng dân làng chăm sóc. Sau hai tháng, cây rau cải đến lúc thu hoạch. Nhìn những rổ rau to đầy ắp cùng nụ cười trên môi những người dân, cô biết mình đã hoàn thành ước mơ của mình. Từng xe rau chạy ra ngoài, dù mệt nhưng với công sức mình bỏ ra mọi người đều cảm thấy rất vui. Nhận được thành quả đầu tiên, dân làng cùng nhau canh tác trồng đậu hà lan. Với mỗi loại khí hậu dân làng đều trồng rau phù hợp với đất và chăm sóc đúng cách. Chẳng mấy chốc dân làng có của ăn của để. Lúc đấy cô đã hoàn thành được ước mơ dang dở của mình. Làng nghèo nhưng sau mấy năm đã thoát nghèo nhờ sự chăm chỉ, cố gắng của người dân và sự hỗ trợ của Thy. Cuối cùng sau bao năm cô cố gắng cô đã vực dậy sau cơm mưa năm ấy, tìm lại được ánh sáng mà bản thân đã đánh mất."
      }
    ]
  },
  {
    "id": "bk-tap-tho-kiep-nguoi",
    "slug": "tap-tho-kiep-nguoi",
    "title": "Tập Thơ Kiếp Người",
    "genre": "Thơ",
    "authorId": "u-nhatminh",
    "coverTemplate": "giay-kraft",
    "coverImage": "",
    "effect": "sunbeams",
    "hearts": 168,
    "status": "published",
    "createdAt": "2026-11-11",
    "reviewNote": "",
    "synopsis": "Chùm 10 bài thơ lục bát và ngũ ngôn về những phận người bình dị quanh ta: tiếng chân năm giờ sáng, con đò neo bến quê, hai phòng trọ sát vách, chiếc áo sờn vai của mẹ, ghế đá công viên và mâm cơm đợi con lúc tối trời.",
    "blocks": [
      {
        "type": "heading",
        "text": "Kiếp người"
      },
      {
        "type": "poem",
        "text": "Có người gánh nắng qua cầu\nCó người lặng lẽ dãi dầu sớm trưa.\nCó người đội nón trong mưa\nCó người đứng đợi khách thưa bên đường.\n\nCó người thức trắng đêm sương\nCó người gối chiếc nằm giường quạnh hiu.\nCó người nhặt nhạnh chắt chiu\nCó người vung vãi bao nhiêu bạc vàng.\n\nCó người lỡ chuyến đò ngang\nCó người cập bến giàu sang xứ người.\nCó người môi vẫn gượng cười\nCó người giấu lệ tuổi mười tám xanh.\n\nCó người ôm mộng mong manh\nCó người buông bỏ cho đành phận duyên.\nCó người tìm chốn bình yên\nCó người xuôi ngược con thuyền gió lay.\n\nCó người trắng cả bàn tay\nCó người gối mộng ngủ say cuối chiều."
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Chuyến xe năm giờ sáng"
      },
      {
        "type": "poem",
        "text": "Năm giờ phố vẫn còn sương\nĐèn vàng hắt xuống mặt đường vắng tanh.\nBà hàng dậy sớm gánh hành\nTiếng chân lẹp kẹp chạy nhanh qua cầu.\n\nBên hiên quán nhỏ đèn dầu\nAnh công nhân trẻ cúi đầu ăn xôi.\nCa đêm vừa hết xong rồi\nÁo còn vương bụi, mắt ngồi lim dim.\n\nNgoài kia còi chuyến tàu đêm\nVọng qua mái ngói, lặng im phố phường.\nMỗi người gánh một đoạn đường\nChưa tan sương sớm đã vương bụi trần."
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Đò ngang"
      },
      {
        "type": "poem",
        "text": "Con đò neo dưới bến quê\nSáng đưa khách chợ, tối về chở trăng.\nLão chèo tóc bạc như băng\nTay chèo quen nước, nói năng ít lời.\n\nKhách sang toàn chuyện đổi đời\nNgười lên thành phố, người rời làng xa.\nChỉ ông ở lại bến nhà\nQuanh năm nhìn nước chảy qua mạn thuyền.\n\nCó cô gái nhỏ vùng biên\nNgày đi tay xách túi tiền lẻ loi.\nMấy năm sau trở lại rồi\nÁo hoa rực rỡ, mắt coi lạ lùng.\n\nCon đò qua lại một vùng\nNgười sang bến khác, người cùng bến xưa.\nChiều nay sông nổi cơn mưa\nCon đò lặng lẽ đón đưa tháng ngày."
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Căn trọ cuối hẻm"
      },
      {
        "type": "poem",
        "text": "Hai phòng trọ sát vách\nNgăn bằng tấm ván thưa\nBên này đèn sáng trắng\nBên kia tối từ trưa.\n\nPhòng trái cậu sinh viên\nÔn thi mùa tốt nghiệp\nBát cơm ăn vội vàng\nSách chồng cao trước mặt.\n\nPhòng phải anh thợ hồ\nHôm nay công trình ngơi\nNằm nghe tiếng mưa rơi\nĐếm tiền lương còn lại.\n\nCùng chung một mái tôn\nCùng nghe tiếng xe chạy\nMột người mong ngày mai\nMột người lo hiện tại.\n\nĐêm khuya gió lùa qua\nHai bóng đèn cùng tắt\nNgoài ngõ tiếng rao đêm\nVẫn đều đều vọng lại."
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Áo cũ"
      },
      {
        "type": "poem",
        "text": "Tủ gỗ kê góc nhà\nMẹ xếp từng chồng áo\nCái mới để ngăn trên\nCái sờn nằm dưới đáy.\n\nNgày Tết con về quê\nMẹ mang đồ mới giặt\nThơm mùi nắng ngoài sân\nVừa in như may sẵn.\n\nHỏi áo mẹ đâu rồi\nMẹ cười xoa tay bảo\nỞ nhà mặc thế thôi\nMua nhiều thêm chật tủ.\n\nChiều nay dọn giúp mẹ\nThấy chiếc áo nâu sờn\nVai khâu hai đường chỉ\nMàu bạc trắng như sương."
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Ghế đá công viên"
      },
      {
        "type": "poem",
        "text": "Công viên buổi sớm mai\nCó hai hàng ghế đá\nBên này ông cụ già\nCháu vây quanh ríu rít.\n\nBên kia cũng một ông\nNgồi im bên gốc phượng\nTờ báo mang nắng sương\nĐọc đi rồi đọc lại.\n\nNắng lên qua kẽ lá\nCháu chạy theo cánh diều\nÔng bên này tươi quá\nÔng bên kia buồn quá.\n\nHai mái đầu bạc trắng\nCùng ngồi dưới một trời\nNgười đông vui tiếng nói\nNgười lặng nhìn mây trôi."
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Bữa cơm tối"
      },
      {
        "type": "poem",
        "text": "Sáu giờ bếp nổi lửa hồng\nNồi canh rau muống xanh trong ấm nhà.\nMẹ ngồi nhặt cọng hành hoa\nĐợi con tan sở ngoài thềm tối đen.\n\nNgoài kia phố đã lên đèn\nCơm trong nồi giữ ấm bên góc bàn.\nChuông reo tin nhắn vội vàng\nCon báo tăng ca, muộn màng đêm nay.\n\nMẹ buông đôi đũa trên tay\nĐậy lồng bàn lại, gió lay ngoài thềm.\nCũng giờ này ở phố đêm\nCon ăn vội hộp cơm mềm nguội tanh.\n\nHai đầu thành phố vắng tanh\nMột mâm cơm nguội, một nhành khói sương."
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Người gác cổng"
      },
      {
        "type": "poem",
        "text": "Cổng trường sơn lại màu xanh\nChùm chìa khóa cũ treo nhành đinh nâu.\nÔng ngồi gác cổng đã lâu\nNhìn bao lớp trẻ qua mau tháng ngày.\n\nMùa thi tiếng trống dâng đầy\nĐứa lo quên bút, đứa tay cầm tờ.\nÔng ra mở cửa từ mờ\nNhắc từng đứa nhỏ coi chừng trễ giờ.\n\nHè về sân vắng mong chờ\nPhượng rơi đỏ gạch, ve tơ gọi đàn.\nHọc trò đi khắp nhân gian\nĐứa sang xứ lạ, đứa làm phố xa.\n\nChỉ ông vẫn ở lại nhà\nSáng ra mở cổng, chiều tà khóa then.\nSân trường đổi mấy lớp tên\nVẫn bàn tay ấy giữ bền nắng mưa."
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Có những mùa mưa"
      },
      {
        "type": "poem",
        "text": "Có người giữ một tấm hình\nĐể trong ví cũ, lặng thinh qua ngày.\nCó người buông một bàn tay\nBước qua ngõ nhỏ, chẳng hay mưa về.\n\nCó người nhớ mãi câu thề\nNửa đêm tỉnh giấc, bộn bề suy tư.\nCó người quên hẳn tên từ\nGặp nhau ngoài phố tưởng chừng người dưng.\n\nCó người đứng lại lưng chừng\nNhìn theo bóng cũ ngập ngừng bước chân.\nCó người tìm được bến gần\nBình yên nhóm bếp, ân cần giữ duyên.\n\nMưa chiều rơi xuống bên hiên\nNgười thương năm cũ giờ yên ấm rồi."
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Cuối chiều"
      },
      {
        "type": "poem",
        "text": "Chiều buông nắng tắt sau đồi\nAi đi trăm ngả cũng rồi ghé qua.\nNgười giàu gác lại lo xa\nNgười nghèo tạm cất gánh nhà bên hiên.\n\nKhói lam bay nhẹ qua miền\nBát cơm nóng hổi, bình yên một nhà.\nĐời người như chuyến đò qua\nSóng xô mặc sóng, thuận hòa là vui.\n\nCó người ngược gió ngược xuôi\nCó người dừng bước mỉm cười nhìn theo.\nDẫu sang hay dẫu phận nghèo\nCuối chiều vẫn có mái lều che sương."
      }
    ]
  },
  {
    "id": "bk-tho-giang-chau-tuyet",
    "slug": "tho-giang-chau-tuyet",
    "title": "Tập Thơ Giang Châu Tuyết",
    "genre": "Thơ",
    "authorId": "u-giangchautuyet",
    "coverTemplate": "hong-dao",
    "coverImage": "",
    "effect": "petals",
    "hearts": 53,
    "status": "published",
    "createdAt": "2026-11-11",
    "reviewNote": "",
    "synopsis": "Tuyển tập 15 bài thơ của Giàng Thị Chứ (bút danh Giang Châu Tuyết): từ vần thơ tri ân Hồ Xuân Hương, người lính vô danh, đến khát vọng thanh xuân và bản tình ca thiên nhiên.",
    "blocks": [
      {
        "type": "heading",
        "text": "Hồ Xuân Hương"
      },
      {
        "type": "poem",
        "text": "Thân nàng phận nữ chốn nho gia\nÝ trời ban nàng trí tuệ thông\nNhưng đời lắm nỗi cười ra nước\nChữ tài chẳng vẹn, sao lặng đi ?\n\nNgười đời vẽ sẵn đường nàng đi\nPhận nữ người nói đều thấp hơn\nNàng ngước ngắm mưa lửa vẫn cháy\nTrời rõ trớ trêu, phận mỏng là.\n\nChốn khuê phòng nặng ghánh gia phong\nCha mẹ đặt đâu con đó trông\nChồng quan, chồng lại, chồng nào biết\nLòng thiếp đa đoan, phận má hồng\n\nNghe đâu tiếng gọi chốn quan trường\nPhận thiếp lỡ làng, da vấn vương\nNgắm bóng trăng rơi xuống hiên nhà\nNỗi nàng gửi thơ nghe nói ra.\n\nDòng thơ theo gió đêm mà đi\nMột mình giữa chốn xa mù mịt\nĐêm nét theo bút tiếng canh dồn\nNàng viết gì giữa đêm đắng thâu.\n\nThất ngôn quả cau nhỏ miếng trầu\nBát cú men rượu xuân lại lại\nXôi hầm hết xuân chịu tiếc nuối\nThu rơi xao xuyến trữ tình ai\n\nNhạo báng thế gian đời tối đen\nBênh phận hồng nhan giữa bạc hền\nNữ sĩ tài hoa bút sắc ngời\nThơ Nôm trào phúng tiếng lòng đời.\n\nTây Hồ sóng vỗ giấc Phi Mai\nTrăng thu khép lại vần Xuân Hương\nHạt sương gieo lạnh Cổ Nguyệt đường\nGió lạnh ngàn năm tiếng thở buồn\n\nKhán xuân năm ấy gió đưa hương\nĐất nước sinh thêm một đoá hường\nTài sắc tinh anh trời phú tặng\nNàng chúa thơ Nôm rạng sử chương!"
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Ánh sao không tắt"
      },
      {
        "type": "poem",
        "text": "Trăng nghiêng soi bóng màn sương\nCó nàng Lệ Dĩnh vấn vương lòng người\nMắt trong như ánh sao trời\nMôi cười hé nở đất trời cũng say\n\nĐường đời mấy độ đổi thay\nNàng đem nghị lực xây dựng mỗi ngày\nGió mưa chẳng khiến lung lay\nSen kia vẫn nở giữa ngày bão giông\n\nLục Trinh chí lớn sáng ngời\nVượt bao sóng gió, rạng ngời nữ nhi\nQuan trường dẫu lắm thị phi\nTài cao, sức đáng, khắc ghi sử vàng\n\nSở Kiều giữa chốn chiến trường\nThân mang chí lớn, vạn đường chẳng lui\nDẫu cho cách trở ngậm ngùi\nTình sâu nghĩa nặng, nàng vùi hồ băng\n\nPhượng hoàng tung cánh giữa không\nHành vân theo gió, tình nồng tựa mây\nDẫu qua vạn kiếp đổi thay\nA Ly nàng vẫn đắm say lòng người\n\nBao phen gian khó vẫn bền\nVượt qua giông bão vững bền niềm tin\nNàng nay gặt hái bình minh\nHoa thơm nở rộ, lung linh giữa đời."
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Toạ độ thanh xuân"
      },
      {
        "type": "poem",
        "text": "Đêm Trùng Khánh lên đèn rực hoa\nToà nhà lộng gió bến Trường Giang\nNgười chàng trai, chàng có giấc mộng vàng\nGửi ước mơ theo tiếng đàn điệu nhạc\n\nNhớ những đêm, căn phòng chàng hát\nBóng thiếu niên múa dưới đèn khuya\nTiếng cười chen lấn tiếng thở mệt\nCửa sổ ngắm dòng sông lặn sóng\n\nTường xưa rực hồng mấy hy vọng\nSắc màu đầy hẹn ước bao toả sáng\nTa gửi vào muôn nhắn nhủ sớm chiều\nTừng nét chữ vẽ nên vùng kỷ niệm\n\nChàng rời đi, họ lau từng vết\nCăn phòng vẹn nguyên trạng thái ta nuối\nSàn gỗ không còn vương hạt bụi chàng\nMà lòng ta từng nhức quặng đau.\n\n“ Vẹn nguyên “ sao quá cay đắng\nNhư chưa từng có một thuở rời\nTrả lại người cũ căn phòng trống bóng\nĐể lại chình ta nghẹn một lời ca\n\nTa từng hẹn ước đứng bên lầu\nTường hồng, ngắm bến nước Trường Giang\nHẹn ước ta mơ chẳng kịp thời gian\nĐể lại chính ta thanh xuân tiếc nuối\n\nTường hoa thiếu vắng tên chàng\nLớp sơn xám chưa phủ lớp rêu\nToà lầu ngủ yên trong niềm nhớ nhạt\nHỏi nàng chưa kịp liệu có tiếc nuối ?"
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Đất nước gọi tên chàng"
      },
      {
        "type": "poem",
        "text": "Giữa một chiều gió lộng\nTiếng sóng dội Trường Sa\nTiếng rừng vang Tổ quốc\nDáng chàng mãi tuổi đôi mươi.\n\nChàng đi tuổi đời còn xanh\nKhi ước mơ còn dang dở\nKhi trang sách chưa ghi đầy chữ\nKhi tình yêu còn chưa ngỏ lời.\n\nChàng nằm lại nơi rừng sâu\nChàng hoá bóng trắng vào biển rộng\nChàng gửi tuổi xuân nơi biên giới\nThành màu cờ đỏ thắng giữa non sông.\n\nHỡi người mẹ tổ quốc thiêng liêng đừng khóc\nChàng hoá mùa xuân đất nước\nChàng nằm giữa đại ngàn xanh thẳm\nNhưng hoa đào bung sắc thắm.\n\nĐất nước nay mang màu hy vọng\nTrẻ thơ vang bài ca hoà bình\nLúa vàng ươm trên cánh đồng\nAi biết chàng hoá nên mùa vàng ?\n\nChàng ơi, đất nước đẹp nhường nào\nMái trường vang bao tiếng cười\nCon tàu rẽ sóng nơi khơi xa\nCờ Tổ quốc bay trên đỉnh núi.\n\nĐất nước gọi tên chàng\nChàng đi qua một đời bằng tuổi trẻ\nĐể đất nước đi tiếp mùa xuân\nTên chàng dẫu nằm im vẫn sống mãi.\n\nÔi, những chàng trai hoá bất tử\nChàng nằm xuống để đất nước đứng im\nMai này qua bao nắng gió\nĐất nước tự hào gọi tên chàng !"
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Có thể không toả sáng được không"
      },
      {
        "type": "poem",
        "text": "Tôi sợ mình đi qua tuổi trẻ\nMà tay chẳng giữ được gì\nƯớc mơ từng cháy như lửa\nĐó là tro nằm lại đôi mi.\n\nTôi sợ mình không thành công như hứa\nÁnh đèn vinh quang không gọi tên tôi\nĐi xa như vậy liệu có thành được\nHay để cuối chẳng biết mình là ai\n\nTôi sợ những người từng tin vào tôi\nMột ngày thôi chờ tôi toả sáng\nLiệu có nơi nào không cần thành công?\nCâu hỏi “ bao giờ “ mới có thể trả lời.\n\nNếu những con chữ tôi viết\nĐược tạo ra bằng một lần chạm\nNếu những ý tưởng tôi tự hào\nChỉ mất một giây để cỗ máy làm lại\n\nCó thể nào thôi đuổi ánh sao\nNếu không toả sáng sẽ ra sao\nNgười ta qua thanh xuân rực rỡ\nCòn tôi kẹt giữa ngã đường.\n\nTôi sợ những đêm không ngủ\nNhìn tháng năm lặng lẽ cuốn trôi\nSợ giấc mơ ngày nào vẫn ấp ủ\nGiờ còn là một thoáng lặng thim.\n\nThế gian tàn nhẫn làm sao\nTại sao phải toả sáng trên trời cao\nKẻ lụi tàn chẳng ai buồn thấy\nCòn đống tro tàn lặng lẽ tan vào\n\nCó thể không biết sợ được không\nCó thể không biết khóc được không\nCó thể không toả sáng được không\nCâu trả lời là tắt lịm giữa bầu trời sao ?"
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Thành công đi"
      },
      {
        "type": "poem",
        "text": "Thành công đi, bố mẹ sẽ già mất\nĐừng để những ngày tháng\nTrôi qua trong tiếng để mai\nBởi tóc bố đã thêm sợi bạc\nBởi mặt mẹ thêm một nếp nhăn\n\nNgày còn bé, bố mẹ mong con lớn\nNgày lớn rồi, bố mẹ mong con về\nCó bữa cơm nguội vì chờ đợi\nCó cuộc gọi mẹ nghe bằng giọng cười\nNhưng sau là nỗi nhớ con.\n\nThành công đi, bố mẹ không thể chờ\nThời gian đâu đứng lại đó\nCho kịp nói lời cảm ơm\nHôm nay bố đủ sức sửa mái nhà\nMai rồi bàn tay ấy\nCó thể run khi cầm chiếc búa\nHôm nay mẹ đủ sức vác điệu ngô\nMai rồi cáu lưng đó\nCó thể còng xuống bởi vác đôi tay.\n\nThành công đi, vì tuổi trẻ sẽ hết\nĐừng ngủ quên trong lần trì hoãn\nĐừng lấy giấc mơ đổi lấy vài giờ ngủ\nBao tuổi cũng có thể bắt đầu\nNhưng thời gian bố mẹ chẳng thêm lần hai.\n\nCứ bước tiếp đi, ngã rồi dậy\nThất bại làm lại từ đầu\nKhông ai sinh ra biết cách chiến thắng\nPhải không đầu hàng số phận\nMới chạm tới điều mình ước ao.\n\nThành công đi, để khi quay về còn kịp\nKịp mua cho bố món quà bố thích\nKịp đưa mẹ đi một chuyến thật xa\nKịp ngồi bên mâm cơm lần đó\nChắc lẽ chưa biết quà bố thích là gì\nChắc lẽ không biết xa là thế nào đối với mẹ.\n\nThành công đi, đừng thành công cho riêng mình\nHãy để những ngày cố gắng\nTrở thành niềm tự hào trong mắt mẹ\nTrở thành nụ cười trên mặt bố\nBởi sau mỗi bước chân là hai người.\n\nThành công đi, ánh sáng thành công rất đẹp\nHãy để nước mắt rơi bởi từ thành công\nHãy để giọt lệ rơi bởi đã kịp về\nHãy chạy đi !"
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Hoa trong tuyết"
      },
      {
        "type": "poem",
        "text": "Tuyết phủ trắng những đường lặng im\nGió mùa đông cứa lạnh đất trời\nGiữa hoang vu, muôn loài ngủ say\nCó những sắc màu vẫn bay về trời\n\nHoa Giọt tuyết nhỏ bé tinh khôi\nRung rinh giữa đông buốt giá\nCánh hoa như giọt sương còn sót\nMỏng manh mà chẳng chụi cúi đầu\n\nĐất lạnh căm, âm thầm vươn lên\nMàn tuyết trong, mần sống vẫn vươn dài\nHoa chẳng đợi xuân gõ cửa\nTự gọi xuân bằng sức sống chính mình.\n\nKia hoa Xuyên tuyết lặng thầm bề bỉ\nXé màn đông tìm ánh sáng trên cao\nBao lớp tuyết phủ tấm than nhỏ bé\nHoa vẫn vươn mình chẳng phục gian lao.\n\nĐoá hoa sinh ra từ băng giá\nCuộc sống chẳng bao giờ luôn nắng\nĐường đời đâu phải lúc nào cũng khô ráo\nƯớc mơ xin đừng nằm dưới tro tàn\n\nVẻ đẹp đâu chỉ là rực rỡ\nĐâu chỉ là hương sắc giữa xuân\nĐẹp nhất khi qua going bão\nVẫn vươn mình, vẫn sống, vẫn sắc hồng.\n\nRồi tan tuyết, dòng sông về náo nức\nNắng hong khô giọt lạnh trên cành\nHoa vẫn nở như lời thề lặng lẽ\nChẳng nghịch cảnh nào dập tắt màu xanh\n\nHoa trong tuyết bài ca không lời\nXin gửi người trong giông tố\nDẫu cuộc đời có lạnh đến mấy\nHãy nở bằng nghị lực trong tim."
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Ngọn gió cô đơn"
      },
      {
        "type": "poem",
        "text": "Mang theo thao thức của đất trời\nNgọn gió lang thang khắp mọi nơi\nVượt qua ghềnh đá, qua thung vắng\nThao thiết tìm ai giữa cuộc đời ?\n\nPhố thị lên đèn, người vội vã\nGió buồn ngẩn ngơ rụng cánh hoa\nThổi vào cô quạnh từng đêm vắng\nHỏi vầng trăng khuyết mấy ưu tư ?\n\nChẳng bến đỗ nào cho gió nghỉ\nCứ mãi rong chơi với mây ngàn\nMang theo hơi thở buồn vô tận\nGió khóc thầm qua từng kẽ lá\n\nĐi qua vệt nắng cuối chân trời\nChỉ mấy hoàng hôn phủ chơi vơi\nMột bóng hình xưa giờ khuất gió\nĐể lại gió mang mọi nẻo đời\n\nGió khóc bờ lau, khóc mái nhà\nKhóc niềm nhưng nhớ đã trôi xa\nNgười đâu chẳng thấy, không hẹn\nSao còn sương lạnh thấm da gió ?\n\nHồn gió kiệt cùng giữa hư vô\nBiết gửi về đâu tiếng vu dài ?\nRiêng mình gió thức ngóng ngày mai\nThế gian chẳng mang nụ cười gió\n\nChân mây xa tắp chẳng ai chờ\nMột cõi long đau hoá thẩn thơ\nGió lướt qua sông buồn lặng lẽ\nNước chảy xuôi gió cũng hững hờ\n\nTrách đời sao quá đong đầy\nGom hết sầu say rót vào đây\nGió cuốn tàn tro vào đất lạnh\nHỏi làn gió liệu có biết tan ?"
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Liệt sĩ vô danh"
      },
      {
        "type": "poem",
        "text": "Chàng đi vào lúc sương mờ\nBỏ lại sau lưng quê hương luống cày\nBa lô gói chặt đôi tay\nHẹn ngày chiến thắng sum vầy trúc mai\n\nĐường ra mặt trận dặm dài\nÁo sờn vai lạnh, chí chàng chẳng sơn\nRừng sâu nghe tiếng nỉ non\nChàng đi giữ lấy nước non thanh bình\n\nSúng rền nổ giữa bình minh\nChàng lao lên truóc hiến mình cho dân\nMáu hồng nhuộm thấm dấu chân\nThân chàng ngã xuống bên phần đất sâu\n\nChẳng hay quê chàng nơi đâu\nTên chàng gửi lại rạch sâu, rừng già\nBạn bè lượm nhặt nhành hoa\nĐắp cho chàng đất nhạt nhoà khói bom\n\nChiều nay mưa đổ mâm cơm\nNhìn về phương ấy dạ tơm tướp lòng\nMẹ già tựa cửa ngóng trông\nChàng nằm yên nghỉ bên dòng sông tranh\n\nThương thay một kiếp mần xanh\nGửi thân bờ cõi tuổi xanh chẳng màn\nTrời Nam một dải mênh mang\nBiết đâu bờ bến tìm chằng, hỡi chàng !\n\nBên hầm pháo, gió chơi vơi\nNhớ chàng hỡi liệt sĩ thời áo xanh\nDẫu cho tên tuổi đại ngàn\nChưa kịp khắc dấu, đã tan bóng hình\n\nVượt qua muôn dặm trùng trùng\nTìm chàng chẳng thấy, mịt mùng khói bay\nĐất theo đống đạn cày tay\nChàng thành tổ quốc, từ đây gửi hồn\n\nNghe trong tiếng gió dập dồn\nLinh thiêng tiếng gọi, hương hồn chàng đây\nDù cho thân xác hao gầy\nNước nọn vẹn toàn, ơn này chẳng quên\n\nHỡi chàng liệt sĩ xuyên đêm\nBước chân băng qua lối mòn dốc thềm\nSúng gươm giữ chặt vai mềm\nChàng liệt sĩ nhớ nơi xưa chẳng về\n\nNgàn năm long đạn sắt son\nNguyện cùng bước tiếp lối mòn chàng đi\nDẫu cho súng đạn hiểm nguy\nLiệt sĩ vô danh, khắc ghi muôn đời."
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Lá thu"
      },
      {
        "type": "poem",
        "text": "Gió se lạnh đầu mùa\nMang hương sắc thu say\nTrên vòm cây cao vút\nChiếc lá vàng khẽ buông\n\nRơi nghiêng giữa khoảng không\nNhư cánh én nhẹ nhàng\nChạm nhẹ vào vai áo\nGửi chúc tình miên man.\n\nCon đường dải rợp bóng\nThảm lá trải mênh mông\nBước chân đi khẽ khàng\nSợ lá vỡ sang đông\n\nGió lướt qua ngõ vắng\nHỏi lá đi về đâu ?\nLá chỉ chỉ buồn khe khẽ\nVề lại với cội sầu ?\n\nNhìn lá bay trong gió\nLòng chợt thấy bang khuâng\nThời gian trôi lặng lẽ\nNhư dòng nước chẳng ngừng.\n\nNhặt lên chiếc lá thắm\nKẹp vào trang sách xưa\nGửi lại bao thương nhớ\nTheo chiều vàng gió đưa.\n\nThu ơi đừng vội vã\nĐể lá rụng bên thềm\nCho nhặt gửi nỗi nhớ\nVào giấc mơ êm đềm."
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Hoa đỏ trong bóng tối"
      },
      {
        "type": "poem",
        "text": "Đêm buông phủ màu tang thương\nBóng tối dày đặc mịt mờ sương\nTa nơi lạc bước đường vong xuyên\nTìm đâu ánh sáng giữa ưu phiền\n\nBóng đỏ lấp lánh nơi xa\nGiữa đêm đen thẳm rực rỡ chói\nChẳng phải trăng sao cũng không là đèn\nBỉ ngạn bên thềm nở từng cánh\n\nMạn Châu Sa tên gọi kiêu sa\nÁnh đỏ cả dòng bờ sinh tử\nLúc hoa nở làm gì có lá\nLúc có lá tìm đâu thấy hoa\n\nBỉ Ngạn hoa ngàn năm mới nở\nNgàn năm đau khổ rồi lại tàn\nMộng mị tan vỡ lệ mi tràn\nNơi ấy trần gian một kiếp bẽ bàng\n\nBóng đêm trùm, hoa vẫn rực\nNhư trái tim yêu nơi đây chờ đợi\nTa lang thang đến chốn hoang vu\nTìm dấu chân xưa cõi mịt mờ\n\nGió lạnh sương thấu đêm càng sâu\nSắc đỏ nghiêng mình đón ánh sầu\nHoa đỏ nơi trong bóng tối\nMong manh cô độc biết bao lâu\n\nVong xuyên đỏ rực chiều hoang\nBóng hình ai đó lệ hai hàng\nVong xuyên nước biếc đáy sâu\nNước vẫn chảy, vọng ai lời ?\n\nĐình kia đang đợi ta à ?\nNại Hà lạnh lẽo canh đắng\nMạnh Bà rót ta tám giọt lệ\nUống trả nhân gian chút phiền hà\n\nQuay nhìn vẫn thấy hoa đỏ\nLấp lánh từng chút ta luôn hồi\nBóng tối ta thấy hoa đỏ\nDù không nhớ cảm thấy bi sầu"
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Lau nước mắt và đi"
      },
      {
        "type": "poem",
        "text": "Có ngày bầu trời xám xịt\nĐè nặng lên đôi vai gầy\nCó giấc mơ vừa chớm nở\nBỗng tan như bọt rồi bay.\n\nTa ngồi đó, giữa ngã tư chật chội\nNghe long mình se sắt vết thương\nNước mắt rơi chẳng nào ngưng\nMặn đắng cả một quãng đường.\n\nNhưng ai ơi,\nHoa dại vẫn mọc lên từ kẽ đá\nNắng vẫn về sau trận cuồng phong\nVà trái tim dẫu từng rạn vỡ\nVẫn đập nhịp kiên cường giữa mênh mông.\n\nĐừng cúi đầu mãi nhìn quá khứ\nChuyện đã qua như lá lìa cành\nGió có thổi, mây có trôi hối hả\nBầu trời kia rồi cũng sẽ trong xanh.\n\nĐưa tay lên\nLau khô dòng lệ ướt\nHít một hơi hương cỏ mới sau mưa\nDẫu phía trước còn bao điếu\nCứ bước đi như chưa từng vấp ngã.\n\nTa từng chảy qua bao khó khan\nCó gặp lại nữa cũng chỉ thêm một vết xước\nVậy sao mãi không bước tiếp\nBởi cuộc đời là những chuyến đi dài\nChỉ cần ta còn bước tiếp\nMọi nỗi buồn rồi sẽ tan."
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Đừng giết chết ước mơ"
      },
      {
        "type": "poem",
        "text": "Đừng giết chết ước mơ khi bình minh chưa sáng\nKhi đôi chân còn muốn bước đến chân trời\nKhi trong tim vẫn cháy ngọn lửa\nKhi khát vọng vẫn gọi mãi tên người.\n\nĐừng dập tắt vì sao nhỏ bé\nChỉ vì đường còn nhiều trông gay\nBởi ai biết sau đêm dài tăm tối\nÁnh mặt trời sẽ rực rỡ ngày mai ?\n\nĐừng nghĩ rằng sẽ không thể\nKhi chưa một lần thử sức đến cùng\nĐừng lấy thất bại làm tường ngăn lối\nBởi vấp ngã mới biết đứng lên.\n\nƯớc mơ nào chẳng lần dang dở\nCon đường nào chẳng in dấu chân đau\nCó những giọt lệ đắng rơi thầm lặng\nMới kết thành trái ngọt mai sau.\n\nĐể mình một lần bay cao\nĐược vẽ màu sắc riêng mình\nĐược sai, được ngã, được làm lại\nĐược sống trọn vẹn với chính mình.\n\nBởi cuộc đời là dòng sông ngắn\nThanh xuân chẳng trở lại\nNếu hôm nay không dám ước mơ\nNgày mai còn gì để tiếc nuối ?"
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Bản tình ca của thiên nhiên"
      },
      {
        "type": "poem",
        "text": "Thiên nhiên, người đẹp tựa giấc mơ,\nMang sắc xanh trải dài muôn nẻo,\nMang tiếng chim gọi bình minh,\nMang hương đồng theo gió đến muôn nơi.\n\nTa yêu những cánh đồng lúa chín,\nSóng lăn tăn ôm lấy bến sông quê,\nYêu núi biếc chìm trong mây trắng,\nYêu con đường hoa nở mỗi chiều về.\n\nCó dòng suối hát giữa ngàn cây lá,\nCó đại ngàn ru giấc ngủ chim muông,\nCó biển rộng ôm chân trời thẳm,\nCó ánh trăng dát bạc con đường.\n\nThiên nhiên đẹp như bài thơ,\nMỗi chiếc lá là nét dịu dàng,\nMỗi giọt sương là viên ngọc nhỏ,\nMỗi cánh hoa là thoáng mơ màng.\n\nNhưng ai ơi, xin đừng làm đau đất,\nĐừng đốt rừng, đừng vấy bẩn dòng sông,\nĐừng để biển mang đầy rác,\nĐừng khiến chim trời mất chốn về mong.\n\nRừng đã khóc trong mùa cây đổ,\nSông đã buồn khi nước chẳng trong,\nBiển nổi giận muôn trùng sóng dữ,\nĐất mẹ đau trong lặng lẽ vô cùng.\n\nHãy trồng thêm cây trên miền đất,\nHãy nâng niu ngọn cỏ ven đường,\nHãy để trẻ lớn lên cùng nắng,\nNgắm cầu vồng sau những trận mưa."
      },
      {
        "type": "pagebreak"
      },
      {
        "type": "heading",
        "text": "Tôi của tương lai"
      },
      {
        "type": "poem",
        "text": "Tương lai tôi là người bản lĩnh,\nBước giữa cuộc đời ánh mắt tự tin.\nDẫu phía trước có muôn thử thách,\nTôi kiên cường, chẳng ngại hy sinh.\n\nTương lai tôi mang niềm khát vọng,\nCó ước mơ và có cả niềm tin.\nKhông chùn bước những thất bại,\nBởi vấp ngã làm ý chí thêm bền.\n\nTương lai tôi là người thành công,\nBằng chính đôi tay và sức lực chính mình.\nKhông dựa dẫm, không chờ nâng đỡ,\nTự viết nên cuộc đời bản lĩnh.\n\nTương lai tôi sống đầy toả sáng,\nYêu thương sẻ chia chân thành.\nKhông vì lợi danh mà quên nhân nghĩa,\nKhông vì hào quang mà mất chính mình.\n\nTương lai tôi vẫn luôn nhớ mãi,\nNhững tháng ngày gian khó đã đi qua.\nNhớ mồ hôi trên từng trang sách,\nNhớ đêm dài miệt mài ngủ chẳng yên.\nTương lai tôi là phiên bản rực rỡ,\nKhông hoàn hảo nhưng luôn vươn lên.\nSống có mục tiêu, có niềm kiêu hãnh,\nCó tâm hồn chẳng khuất phục thời gian.\n\nTôi không đứng chờ tương lai phía trước,\nBởi chính tôi đang kiến tạo ngày mai.\nTừng bước chân hôm nay là nền móng,\nĐể ngày mai tôi tỏa sáng giữa cuộc đời.\n\nTôi của tương lai một người xuất sắc,\nCó trí tuệ, bản lĩnh, trái tim.\nTôi không sinh ra để sống đời nhỏ bé,\nTôi sinh ra để tạo dấu ấn của riêng mình!"
      }
    ]
  },
  {
    "id": "bk-con-mua-ha",
    "slug": "con-mua-ha",
    "title": "Cơn mưa hạ",
    "genre": "Truyện ngắn",
    "authorId": "u-vuhoaithuong",
    "coverTemplate": "phuong-do",
    "coverImage": "",
    "effect": "rainbow",
    "hearts": 84,
    "status": "published",
    "createdAt": "2026-11-09",
    "reviewNote": "",
    "synopsis": "Những ngày hạ cuối tháng sáu, cái nắng không còn gắt gỏng mà nhẹ nhàng chạm vào da thịt bằng cái tiết hơi se lạnh. Không khí oi nồng êm ả vây lấy không gian, mang theo vạt nắng mỏng manh hắt lên những bức…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Những ngày hạ cuối tháng sáu, cái nắng không còn gắt gỏng mà nhẹ nhàng chạm vào da thịt bằng cái tiết hơi se lạnh. Không khí oi nồng êm ả vây lấy không gian, mang theo vạt nắng mỏng manh hắt lên những bức tường vôi cũ và hương thơm ngai ngái, êm đềm của cỏ cây. Mọi thứ như ngưng đọng trong một khoảng lặng mơ hồ, chờ đợi một tiếng sấm rền xa xăm đánh thức cơn mưa rào mùa hạ bất chợt đổ xuống, gột rửa vạt nắng chiều và để lại không gian ngan ngát mùi đất ẩm ngập tràn hoài niệm."
      },
      {
        "type": "para",
        "text": "Thành đứng trú dưới hiên của một quán cà phê cũ nằm ở góc phố nhỏ, tay che hờ chiếc cặp sách đã ngấm vài giọt mưa nặng hạt đầu tiên. Đã tám năm trôi qua kể từ ngày anh rời thị trấn để lên thành phố học tập rồi lập nghiệp. Tám năm, khoảng thời gian đủ dài để những dãy nhà vôi xám ngày xưa biến thành các cửa hàng thời trang lấp lánh đèn, đủ để con đường đất ven sông năm nào được rải nhựa phẳng lì. Nhưng cái không khí ngai ngái của chiếc sân gạch cũ khi mưa xuống thì vẫn thế, chẳng hề thay đổi."
      },
      {
        "type": "para",
        "text": "Đang bàng hoàng đuổi theo dòng suy tưởng, Thành bất giác giật mình khi nghe tiếng chuông gió ở cửa quán vang lên khe khẽ. Một người phụ nữ bước ra, trên tay cầm chiếc ô màu xanh ngọc bích đã sờn mép. Chị lặng lẽ cúi xuống nhặt chiếc chậu hoa mười giờ bị gió giật nghiêng bên mép cửa."
      },
      {
        "type": "para",
        "text": "- Kìa... chị An? - Thành thốt lên, giọng lạc đi giữa tiếng mưa bắt đầu xối xả xuống mái tôn."
      },
      {
        "type": "para",
        "text": "Người phụ nữ khựng lại, ngước mắt nhìn. Đôi mắt chị thoáng chút ngỡ ngàng, rồi nhanh chóng nở một nụ cười hiền hậu, dẫu quanh đuôi mắt đã hằn sâu những vết chân chim của thời gian."
      },
      {
        "type": "para",
        "text": "- Thành đấy ư? Trời ơi, lâu lắm rồi mới thấy chú mày đấy! Vẫn cái dáng gầy gò chẳng lẫn đi đâu được!"
      },
      {
        "type": "para",
        "text": "Thành mỉm cười xoa đầu, thấy lòng dấy lên một nỗi niềm khó tả. Chị An là chị họ hàng xa, người từng sống ở gian nhà cấp bốn đối diện nhà anh suốt thời thơ ấu. Trong ký ức của Thành, chị An tuổi hai mươi là một cô gái rực rỡ, luôn mang theo chiếc sổ tay bọc vải gấm màu xanh lục để chép những bài thơ tình tự sáng tác. Chị từng mơ ước trở thành một cô giáo dạy văn ở thủ đô, từng hăng hái kể cho Thành nghe về những cuốn tiểu thuyết chị đọc."
      },
      {
        "type": "para",
        "text": "- Vào nhà đi em, đứng ngoài đấy ướt hết bây giờ!"
      },
      {
        "type": "para",
        "text": "Chị An xắn tay áo, đun lại ấm nước trà trên bếp than nhỏ."
      },
      {
        "type": "para",
        "text": "Thành bước vào không gian chật hẹp tràn ngập mùi gỗ cũ và mùi cà phê rang xay thủ công. Nhìn quanh căn phòng nhỏ vừa là nơi ở vừa là cửa hàng kinh doanh, anh nhận ra chiếc sổ tay bọc vải gấm ngày nào giờ nằm im lìm trên kệ sách, bên cạnh là hàng đống hóa đơn thu chi, sổ sách ghi nợ xếp chồng lên nhau ngăn nắp."
      },
      {
        "type": "para",
        "text": "Thành nhìn chị An tất bật chuẩn bị tách trà nóng, lòng chợt dâng lên một niềm xót xa lặng lẽ. Chị thay đổi nhiều quá. Cô gái mơ mộng ngày nào giờ đây lại thoăn thoắt tay gạt tàn thuốc, tay ghi sổ nợ, gương mặt in hằn những lo toan cơm áo gạo tiền. Cả cái ước mơ đứng trên bệ giảng ngày xưa, có lẽ cũng đã bị những cơn mưa hằng ngày gột rửa sạch sẽ rồi chăng? Chút phấn son vụng về trên má chị sao mà nhạt nhòa, đơn độc đến thế..."
      },
      {
        "type": "para",
        "text": "Mưa bên ngoài ngày càng nặng hạt, đập vào kính cửa sổ từng vệt dài trong suốt. Chị An mang tách trà bốc khói đặt xuống bàn gỗ trước mặt Thành, rồi ngả lưng tựa vào chiếc ghế dựa đã sờn vải. Chị đưa mắt nhìn ra màn mưa trắng xóa ngoài con phố."
      },
      {
        "type": "para",
        "text": "Lúc này, cảnh vật qua đôi mắt chị An không còn là nỗi hoài niệm của một kẻ trở về như Thành, mà là một khoảng trống mênh mông, nặng trĩu. Đối với chị, cơn mưa hạ này thật phiền phức. Nó làm vắng khách, làm ẩm những bao cà phê mới nhập, và khiến cái khớp gối tổn thương từ đợt làm việc quá sức ở xưởng may mấy năm trước lại nhói lên từng hồi. Chị nhìn chiếc ô màu xanh ngọc bích dựng ở góc cửa - vật duy nhất còn sót lại từ thời con gái mộng mơ. Chị đã không thể lên thành phố học tiếp vì biến cố gia đình năm ấy, phải ở lại gánh vác quán xá của cha mẹ. Nhưng nhìn lại đứa em nhỏ năm nào giờ đã thành đạt, mặc bộ vest chỉn chu, chị lại thấy lòng dịu lại. Sự hy sinh của chị, suy cho cùng, không hoàn toàn là vô nghĩa."
      },
      {
        "type": "para",
        "text": "- Chú mày giờ làm việc trên phố lớn, bận rộn lắm phải không? - Chị An cất giọng nhẹ nhàng, phá tan khoảng lặng."
      },
      {
        "type": "para",
        "text": "- Vâng, công việc dạo này cũng nhiều áp lực chị ạ. Nhưng hôm nay có chuyến công tác qua đây, em phải ghé thăm quê ngay. Mà chị... dạo này bán buôn thế nào? Cửa hàng một mình chị lo liệu hết sao?"
      },
      {
        "type": "para",
        "text": "Chị An cười nhạt, xoa xoa hai bàn tay vào nhau cho bớt lạnh:"
      },
      {
        "type": "para",
        "text": "- Thì cũng đong đếm qua ngày chú ạ. Mùa này vắng khách lắm, được cái không gian yên tĩnh. Bố mẹ mất rồi, mình chị chăm sóc căn nhà này. Nhiều lúc cũng mệt, nhưng bỏ đi thì chả đành."
      },
      {
        "type": "para",
        "text": "- Còn việc sáng tác thơ? Chị còn viết không? - Thành ngập ngừng hỏi, mắt hướng về chiếc sổ bọc vải gấm trên kệ."
      },
      {
        "type": "para",
        "text": "Chị An khựng lại một chút, mắt chớp nhẹ rồi ánh nhìn trở nên dịu dàng kỳ lạ. Chị bước đến kệ sách, cầm chiếc sổ tay cũ kỹ xuống, dùng vạt áo lau nhẹ lớp bụi mỏng bám trên bìa."
      },
      {
        "type": "para",
        "text": "- Thơ ca gì nữa tuổi này chú ơi... cơm áo gạo tiền nó đè nặng quá. Nhưng mà...Chị mở trang cuối cùng của cuốn sổ, nơi có ép một chiếc lá bàng khô đã ngả màu nâu trầm. Đôi khi tối muộn, khi mưa đổ xuống như thế này, chị lại mở ra đọc vài dòng. Để biết mình đã từng có một thời tuổi trẻ đẹp đến thế."
      },
      {
        "type": "para",
        "text": "Thành lặng người đi. Cầm chiếc sổ tay từ tay chị, anh lật mở từng trang giấy đã ngả vàng. Chiếc sổ tay bọc vải gấm - kỉ vật gắn liền với chị An từ những ngày xưa cũ - giờ đây không còn chan chứa sự mộng mơ của tuổi trẻ, mà nó chứa đựng toàn bộ nghị lực và tâm hồn thanh sạch của chị giữa những bận rộn, toan tính hằng ngày."
      },
      {
        "type": "para",
        "text": "Cơn mưa rào mùa hạ bất chợt tạnh hẳn như khi nó đến. Mặt trời chiều hắt những vạt nắng vàng nhạt cuối cùng qua khung cửa sổ, rọi thẳng vào chiếc sổ bọc vải gấm đang mở trên bàn. Không gian xung quanh bừng sáng, đọng lại ngan ngát mùi đất ẩm sảng khoái và thanh khiết."
      },
      {
        "type": "para",
        "text": "Thành đứng dậy chào chị An để tiếp tục chuyến đi. Khi bước ra khỏi hiên quán, anh ngoái đầu nhìn lại. Chị An đang cẩn thận đặt chiếc chậu hoa mười giờ trở lại vị trí cũ dưới ánh nắng chiều, tay nâng niu từng cành lá. Thành mỉm cười, lòng bỗng thấy nhẹ nhõm đến kỳ lạ. Cuộc sống có thể làm thay đổi nhiều thứ, nhưng những giá trị đẹp đẽ nép mình trong ký ức thì sẽ mãi còn đó, như mùi đất ẩm nồng nàn luôn xuất hiện sau mỗi cơn mưa hạ."
      }
    ]
  },
  {
    "id": "bk-diu-dang-bong-me",
    "slug": "diu-dang-bong-me",
    "title": "Dịu dàng bóng Mẹ",
    "genre": "Thơ",
    "authorId": "u-vichile",
    "coverTemplate": "troi-som",
    "coverImage": "",
    "effect": "birds",
    "hearts": 76,
    "status": "published",
    "createdAt": "2026-11-09",
    "reviewNote": "",
    "synopsis": "Mẹ là ngọn gió bên thềm, Là hương bưởi thoảng những đêm trăng ngà. Là đôi mắt đã nhạt nhòa, Vẫn luôn dõi bước con qua tháng ngày.",
    "blocks": [
      {
        "type": "heading",
        "text": "Dịu dàng bóng Mẹ"
      },
      {
        "type": "poem",
        "text": "Mẹ là ngọn gió bên thềm,\nLà hương bưởi thoảng những đêm trăng ngà.\nLà đôi mắt đã nhạt nhòa,\nVẫn luôn dõi bước con qua tháng ngày.\n\nMẹ gom nắng, mẹ hong mây,\nGom bao nhọc nhằn đổi lấy tiếng cười.\nDẫu cho năm tháng đầy vơi,\nMẹ vẫn lặng lẽ giữa đời vì con.\n\nMai này con lớn, con khôn,\nĐi qua muôn nẻo vẫn còn nhớ thương.\nBởi trong muôn vạn nẻo đường,\nMẹ là nơi chốn dịu dàng nhất thôi."
      }
    ]
  },
  {
    "id": "bk-duong-chi-nho",
    "slug": "duong-chi-nho",
    "title": "Đường Chỉ Nhỏ",
    "genre": "Truyện ngắn",
    "authorId": "u-hoangthinhuong",
    "coverTemplate": "giay-kraft",
    "coverImage": "",
    "effect": "butterflies",
    "hearts": 37,
    "status": "published",
    "createdAt": "2026-11-07",
    "reviewNote": "",
    "synopsis": "Cuối tuần, tôi thường sang nhà ông bà. Nhà ông bà trong con đường làng, đi qua hàng cau bên con suối là tới. Tôi đã đi con đường ấy từ bé, quen đến mức nhiều khi chẳng cần để ý mình đang rẽ ở đâu. Hai bên…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Cuối tuần, tôi thường sang nhà ông bà. Nhà ông bà trong con đường làng, đi qua hàng cau bên con suối là tới. Tôi đã đi con đường ấy từ bé, quen đến mức nhiều khi chẳng cần để ý mình đang rẽ ở đâu. Hai bên đường là những bờ cỏ thấp, mấy bụi chuối sau vườn nhà và những đống rơm còn thơm mùi nắng. Nhà ông bà cũng chẳng thay đổi mấy: mái ngói cũ, giàn mướp cạnh ao, chiếc ghế gỗ kê bên cửa và ông bà vẫn luôn ở đó. Có lẽ vì thế mà tôi chưa bao giờ nghĩ nhiều về những điều quen thuộc ấy. Chiều thứ bảy hôm đó, tôi dựng xe dưới gốc cau rồi gọi vọng vào:"
      },
      {
        "type": "para",
        "text": "Cháu sang đây!"
      },
      {
        "type": "para",
        "text": "Từ trong bếp, bà đáp:"
      },
      {
        "type": "para",
        "text": "– Ừ, vào đi cháu."
      },
      {
        "type": "para",
        "text": "Tôi chào ông, rồi ngồi xuống chiếc ghế gỗ bên cửa số. Điện thoại vừa rung, tôi lập tức lấy ra xem. Nhóm lớp đang nói chuyện gì đó. Tôi đọc hết tin này đến tin khác, thỉnh thoảng bật cười."
      },
      {
        "type": "para",
        "text": "Ông hỏi:"
      },
      {
        "type": "para",
        "text": "Dạo này học hành thế nào rồi?"
      },
      {
        "type": "para",
        "text": "Bình thường ạ."
      },
      {
        "type": "para",
        "text": "– Có bài kiểm tra gì không?"
      },
      {
        "type": "para",
        "text": "- Có ạ."
      },
      {
        "type": "para",
        "text": "Tôi trả lời mà mắt vẫn nhìn vào màn hình. Một lát sau, bà mang ra một đĩa khoai lang luộc, đặt canh tôi."
      },
      {
        "type": "para",
        "text": "– Ăn đi. Bà mới luộc đấy."
      },
      {
        "type": "para",
        "text": "- Vâng."
      },
      {
        "type": "para",
        "text": "Tôi cầm một củ khoai, vừa bóc vừa lướt điện thoại. Bà ngồi xuống bên cạnh, hỏi tôi mấy chuyện ở trường. Tôi nghe câu được câu mất, chỉ ậm ừ cho qua. Bà định nói gì thêm nhưng thấy tôi đang bận, bà cũng không hỏi nữa."
      },
      {
        "type": "para",
        "text": "Ngoài sân, mấy tàu lá chuối lay động trong gió, đàn gà con của ông chíp chíp đi sau gà mẹ. Ông ngồi xem ti vi. Bà nhặt mấy cọng rau còn sót lại trong chiếc rổ đặt dưới chân. Còn tôi cúi đầu trước chiếc điện thoại. Mọi thứ bình thường đến mức chẳng có gì đáng nhớ."
      },
      {
        "type": "para",
        "text": "Đến gần tối, bà từ trong buồng đi ra, trên tay cầm chiếc áo khoác của tôi."
      },
      {
        "type": "para",
        "text": "- Áo rách rồi này."
      },
      {
        "type": "para",
        "text": "Tôi nhìn xuống khuỷu tay áo. Một đường chỉ đã bung ra, để lộ một khoảng vải sờn."
      },
      {
        "type": "para",
        "text": "Không sao đâu bà, cháu mặc vẫn được."
      },
      {
        "type": "para",
        "text": "- Để bà khâu cho. Không lại rách thêm."
      },
      {
        "type": "para",
        "text": "Bà lấy hộp kim chỉ cũ trong ngăn tủ rồi ngồi xuống bên cửa sổ. Tôi vẫn ngồi đó. Ánh nắng cuối ngày rọi qua khung cửa, đậu lên mái tóc đã bạc của bà. Bà đưa chiếc áo lại gần mắt, loay hoay mãi mới luồn được sợi chỉ qua lỗ kim. Sợi chỉ mảnh quá, cứ tuột khỏi đầu kim. Bà nheo mắt, lần tìm mãi mới được. Tôi nhìn thấy và đã định đặt điện thoại xuống nhưng đúng lúc ấy, màn hình sáng lên, một tin nhắn mới hiện ra tôi cúi xuống xem khi ngắng lên, bà đã khâu xong. Bà đưa áo cho tôi:"
      },
      {
        "type": "para",
        "text": "– Mặc thử xem có chật chỗ nào không.Tôi khoác áo lên người."
      },
      {
        "type": "para",
        "text": "- Vừa rồi bà."
      },
      {
        "type": "para",
        "text": "– Ừ, thế là được."
      },
      {
        "type": "para",
        "text": "Đường chỉ hơi lệch, mấy mũi không đều nhau, nhưng chỗ rách đã kín"
      },
      {
        "type": "para",
        "text": "Bữa cơm tối hôm ấy có cá kho và canh bí. Ông kể cây ổi sau nhà vừa ra quả. Bà gắp cho tôi miếng cá, bảo ăn thêm đi. Tôi vẫn ngồi đó, vẫn nghe những câu chuyện quen thuộc, nhưng chẳng nhớ được bao nhiêu. Ăn xong, tôi chào ông bà rồi đạp xe về và không nghĩ gì về chiếc áo nữa."
      },
      {
        "type": "para",
        "text": "Sáng thứ hai, tôi mặc nó đi học. Đến tiết cuối, lúc đứng dậy lấy sách, khuỷu tay tôi vô tình mắc vào cạnh bàn, tôi giật tay lại, một sợi chỉ nhỏ thò ra khỏi đường may tôi đưa tay chạm vào. Đường chỉ hơi lệch bỗng nhiên tôi nhớ đến bà. Không phải vì tôi cố nhớ mà hình ảnh ấy tự nhiên hiện lên trong đầu: bà ngồi bên cửa số, chiếc áo đặt trên đầu gối, ánh nắng cuối ngày nhạt dần bà đưa sợi chỉ lên trước mắt, nheo mắt một lúc lâu mới xỏ được vào kim. Từ bé đến giờ, áo rách bà khâu. Cúc áo bung bà lại đơm. Quần áo bần bà giặt. Những việc nhỏ như thế cứ diễn ra, ngày này qua ngày khác, đến mức tôi tưởng chúng vốn phải như vậy."
      },
      {
        "type": "para",
        "text": "Tôi nhìn đường chỉ trên tay áo mà thấy trong lòng chùng xuống. Giá hôm ấy mình cất điện thoại đi một lúc thì sao? Chỉ một lúc thôi. Tôi có thể ngồi bên bà, có thể đưa sợi chỉ cho bà, có thể hỏi mắt bà còn nhìn rõ không, hoặc chẳng cần nói gì cả, chỉ ngồi đó cũng được. Tôi đâu có không thương bà chỉ là tôi đã quen với việc bà luôn ở đó đến mức quên mất rằng những việc bà làm cũng cần có một người nhìn thấy."
      },
      {
        "type": "para",
        "text": "Tôi cứ nghĩ cuối tuần này không nói chuyện thì tuần sau nói cũng được. Hôm nay không ngồi cạnh bà thì hôm khác sẽ ngồi nói chuyện sau. Tôi cúi xuống kéo nhẹ sợi chỉ đang thò ra, nó không đứt. Chiều hôm ấy, về nhà, tôi đang làm bài thì mẹ đi làm về, mẹ vừa thay áo vừa nói:"
      },
      {
        "type": "para",
        "text": "- Bà vừa gọi điện hỏi cái áo bà khâu cho con có vừa không đấy."
      },
      {
        "type": "para",
        "text": "Tôi ngẩng lên."
      },
      {
        "type": "para",
        "text": "- Bà hỏi thế thôi a?"
      },
      {
        "type": "para",
        "text": "– Ừ. Bà còn bảo nếu chật thì đem về bà sửa lại."
      },
      {
        "type": "para",
        "text": "Tôi im lặng."
      },
      {
        "type": "para",
        "text": "Bà không trách tôi, bà cũng chẳng biết chiều hôm đó tôi đã ngồi bên bà mà gần như chỉ nhìn vào điện thoại. Chính vì thế, tôi lại càng thấy áy náy, không phải vì tôi đã làm điều gì xấu. Chỉ là tôi bỗng nhận ra mình đã có một buổi chiều ở bên bà mà gần như chẳng thật sự ở cùng bà."
      },
      {
        "type": "para",
        "text": "Cuối tuần sau, tôi sang nhà ông bà sớm hơn mọi khi, bà đang ngồi ngoài hiên nhặt rau. Thấy tôi, bà ngắng lên:"
      },
      {
        "type": "para",
        "text": "-Hôm nay sang sớm thế?"
      },
      {
        "type": "para",
        "text": "- Cháu sang nhặt rau với bà."
      },
      {
        "type": "para",
        "text": "Bà hơi ngạc nhiên rồi cười:"
      },
      {
        "type": "para",
        "text": "- Biết nhặt không đấy?"
      },
      {
        "type": "para",
        "text": "Chưa biết thì bà chỉ."
      },
      {
        "type": "para",
        "text": "Tôi ngồi xuống chiếc ghế bên cạnh, cất điện thoại vào túi rồi kéo rổ rau về phía mình., hai bà cháu chẳng nói với nhau nhiều. Bà nhặt rau, tôi nhặt rau, thỉnh thoảng bà gạt những cọng rau già sang một bên. Gió từ cánh đồng thổi vào mang theo mùi đất và mùi rơm khô. Trongnhà, ông ho khẽ rồi lại im."
      },
      {
        "type": "para",
        "text": "Một lúc lâu sau, tôi hỏi:"
      },
      {
        "type": "para",
        "text": "- Bà này, mắt bà còn nhìn rõ không?"
      },
      {
        "type": "para",
        "text": "Bà cười:"
      },
      {
        "type": "para",
        "text": "Còn. Chứ chưa đến nỗi nào."
      },
      {
        "type": "para",
        "text": "Tôi cũng cười, không nói thêm."
      },
      {
        "type": "para",
        "text": "Đến lúc đứng dậy, tôi lấy chiếc áo khoác trong cặp ra."
      },
      {
        "type": "para",
        "text": "- Bà xem này."
      },
      {
        "type": "para",
        "text": "Bà cầm áo lên. Đường chỉ ở khuỷu tay vẫn còn nguyên, chỉ có một mũi hơi bung ra. Bà và tôi cùng nhìn đường chỉ nhỏ ấy một lúc. tôi nói:"
      },
      {
        "type": "para",
        "text": "Lần sau để cháu khâu."
      },
      {
        "type": "para",
        "text": "Bà bật cười:"
      },
      {
        "type": "para",
        "text": "Cháu biết khâu à?"
      },
      {
        "type": "para",
        "text": "Chưa biết."
      },
      {
        "type": "para",
        "text": "Thế thì bà dạy."
      },
      {
        "type": "para",
        "text": "- Vâng."
      },
      {
        "type": "para",
        "text": "Chỉ một câu nói vậy thôi, chẳng có gì đặc biệt. Nhưng tôi thấy trong lòng nhẹ đi. Chiều hôm ấy, tôi ngồi ngoài hiên lâu hơn mọi lần. Tôi không lấy điện thoại ra nữa. Tôi nghe"
      },
      {
        "type": "para",
        "text": "ông kể chuyện cây ổi, nghe bà gọi với vào hỏi nồi cơm đã cạn nước chưa. Những âm thanh ấy vốn vẫn có ở đó từ bao lâu nay, chỉ là trước đây tôi chưa từng ngồi yên đủ lâu để nghe."
      },
      {
        "type": "para",
        "text": "Trên đường về, tôi mặc chiếc áo có đường chỉ hơi lệch ở khuỷu tay. Tôi đưa tay sờ lên đó."
      },
      {
        "type": "para",
        "text": "Đường chỉ không đẹp, nhưng chắc.nghĩ thầm tôi sẽ không sửa lại đâu bởi mỗi lần nhìn thấy nó, tôi sẽ nhớ đến bà bên cửa số, nhớ đến một buổi chiều rất bình thường và nhớ rằng có những người ta thương không phải vì họ làm những điều lớn lao cho mình, mà bởi họ cứ âm thầm ở đó, làm những việc nhỏ bé đến mức ta tưởng chúng sẽ tồn tại mãi mãi."
      },
      {
        "type": "para",
        "text": "Con đường về nhà vẫn là con đường cũ. hàng cau vẫn nằm im trên con suối, gió chiều vẫn lay những bờ cỏ ven đường. Chỉ có tôi, từ hôm ấy, mỗi lần đi qua con đường này lại thấy muốn đi chậm hơn một chút."
      }
    ]
  },
  {
    "id": "bk-bua-com-chieu",
    "slug": "bua-com-chieu",
    "title": "Bữa Cơm Chiều",
    "genre": "Truyện ngắn",
    "authorId": "u-caongocanh",
    "coverTemplate": "giay-kraft",
    "coverImage": "",
    "effect": "butterflies",
    "hearts": 30,
    "status": "published",
    "createdAt": "2026-11-04",
    "reviewNote": "",
    "synopsis": "Nước mưa trên mái tôn rút dần, chỉ còn những giọt giọt gianh lẻ tẻ gõ nhịp xuống khoảng sân hẹp. Trên chiếc phản gỗ đã tróc sơn, mâm cơm chiều của gia đình tôi được mẹ dọn ra giản dị với bát canh rau ngót…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Nước mưa trên mái tôn rút dần, chỉ còn những giọt giọt gianh lẻ tẻ gõ nhịp xuống khoảng sân hẹp. Trên chiếc phản gỗ đã tróc sơn, mâm cơm chiều của gia đình tôi được mẹ dọn ra giản dị với bát canh rau ngót nghi ngút khói, đĩa cá bống kho tiêu và mấy miếng trứng chiên."
      },
      {
        "type": "para",
        "text": "Đã ba tháng trôi qua kể từ cái ngày anh hai tôi thiếu đúng 0,25 điểm cho nguyện vọng 1 Đại học Y. Anh đã đỗ nguyện vọng 2 ở một trường công nghệ sinh học và anh cũng đã quen với lịch học sáng chiều cùng những ca làm thêm ở quán cà phê đầu ngõ. Mọi chuyện trôi qua êm ả như chưa từng có một cuộc khủng hoảng nào trước đó vậy. Bữa cơm chiều nay của gia đình tôi vẫn dọn ra trên chiếc phản gỗ cũ mà quen thuộc ấy."
      },
      {
        "type": "para",
        "text": "Bố tôi đi làm công trình về, tay chân còn dính vết vôi xám, lặng lẽ ngồi xuống góc phản theo thói quen. Bố với tay bật chiếc tivi cáp cũ, màn hình nhảy sọc xám rồi dừng lại ở chương trình dự báo thời tiết nhưng âm thanh đã được vặn xuống mức nhỏ nhất. Anh Hai ngồi đối diện tôi, vừa đi làm thêm về, tóc còn hơi ẩm nước mưa. Anh xắn tay áo, cẩn thận chìa bát ra đỡ lấy phần cơm từ tay Mẹ."
      },
      {
        "type": "para",
        "text": "“Dạo này đường ngoài chợ hay tắc, mẹ về muộn mất một tẹo.” Mẹ tôi nói câu quen thuộc, tay gạt vạt áo lau mồ hôi trên trán."
      },
      {
        "type": "para",
        "text": "Anh hai tôi chỉ khẽ \"dạ\" một tiếng mỏng dính."
      },
      {
        "type": "para",
        "text": "Mọi thứ bình thường đến mức tưởng như chẳng có gì để kể. Nhưng khi nhìn anh Hai lặng lẽ vành bát ăn cơm, tôi bỗng nhận ra một khoảng trống vô hình vẫn nằm lại giữa mâm. Không ai nhắc lại chuyện cũ nữa. Bố không hỏi về việc thi cử, Mẹ thôi không nhắc đến chiếc máy đo huyết áp anh từng hứa mua. Sự im lặng căng thẳng của ba tháng trước đã biến mất, thay vào đó là một thứ im lặng khác thứ im lặng của những người đã học được cách né tránh vết thương để cùng nhau sống tiếp."
      },
      {
        "type": "para",
        "text": "Bữa cơm chiều nào cũng lặp lại những câu chuyện vặt vãnh không đâu. Hôm thì giá rau ngoài chợ nhích lên vài nghìn, hôm thì chuyện xóm ngoài mở rộng đường, rồi lại lịch đi công trình mới của bố... Mọi người cứ mải mê nói về những chuyện tận đâu đâu ngoài ngõ, như thể để trốn chạy một chuyện nguôi khoai ngay ở đây. Càng cố tỏ ra bình thường, sao lúc đưa đũa gắp miếng thức ăn lại thấy ngập ngừng, ngượng nghịu đến thế?"
      },
      {
        "type": "para",
        "text": "Bố buông đũa, nhấp một ngụm nước trà nguội, mắt nhìn vào màn hình tivi không tiếng động. Trong đầu người đàn ông chai sạn ấy không phải là hình ảnh dự báo thời tiết, mà là nỗi xót xa ngầm ẩn khi nhìn vào kẽ móng tay còn dính vôi vữa của chính mình, ông tự trách mình nghèo nên con phải vất vả, phải đi làm thêm thay vì trọn vẹn theo đuổi ước mơ y khoa. Ngồi đối diện, Mẹ lại lặng lẽ gắp cho anh Hai một khúc cá bống kho sẫm màu. Trong lòng người mẹ chỉ dâng lên một nỗi lo âu sát sạt: liệu đứa con trai giàu tự trọng của bà có đang cố gượng cười để làm vui lòng bố mẹ hay không? Về phần anh Hai, khi đưa miếng trứng chiên vào miệng nhai chậm rãi, anh không còn nuốt những đắng chát của ba tháng trước, mà đang nhẩm tính xem tiền lương ca làm thêm tuần này có đủ mua cho đứa em gái bộ sách tham khảo mới."
      },
      {
        "type": "para",
        "text": "Anh hai ngừng đũa một nhịp. Anh nhìn khúc cá bống, rồi nhìn miếng trứng. Không có giọt nước mắt nào rơi xuống như cái chiều mưa tháng Sáu năm ấy. Anh chỉ cẩn thận xới một thìa cơm, xúc kèm miếng trứng rồi đưa vào miệng, nhai chậm rãi."
      },
      {
        "type": "para",
        "text": "Tôi nhìn anh, rồi ánh mắt tôi trượt dài xuống đôi bàn tay chai sạn của Bố đang đặt trên đùi. Những vết vôi vữa ăn khuyết vào kẽ móng tay Bố chưa kịp rửa sạch. Trong khoảnh khắc ấy, điểm nhìn trong tôi như lắng lại, gạt bỏ hết những diễn biến bên ngoài để rọi thẳng vào miền tâm trạng của bố và anh hai mà tôi cảm nhận được. Tôi thấy trong ánh mắt trầm tư của Bố không hẳn là sự chú ý dành cho bản tin thời tiết, mà là nỗi xót xa ngầm ẩn của một người cha tự trách mình nghèo nên con phải vất vả làm thêm. Và khi nhìn cái cúi đầu lặng lẽ của anh Hai, tôi hiểu anh không còn đắng chát vì điểm thiếu hụt, mà đang nhẩm tính xem tiền lương ca làm thêm tuần này có đủ mua cho tôi bộ sách tham khảo mới hay không."
      },
      {
        "type": "para",
        "text": "- “Tối nay có phải đi ca đêm không con?” Tiếng bố trầm đục cất lên, cắt ngang khoảng lặng."
      },
      {
        "type": "para",
        "text": "- “ Dạ không Bố, tối nay con nghỉ. Con về đọc trước tài liệu buổi học mai.” Anh hai tôi ngẩng lên, trả lời gọn gàng, nụ cười thoáng qua rất nhanh."
      },
      {
        "type": "para",
        "text": "- “Ừ. Làm gì thì làm, giữ cái sức.” - Bố nói ngắn gọn rồi lại nhặt đũa."
      },
      {
        "type": "para",
        "text": "Mẹ tôi mỉm cười, chan thêm cho anh một thìa canh rau ngót nóng hổi. Tôi gắp miếng trứng chiên vào bát mình, nghe tiếng quạt trần tiếp tục đều đặn đập vào khoảng không. Bữa cơm diễn ra trôi chảy, tầm thường như hàng trăm bữa cơm khác của một gia đình lao động. Nhưng trong cái bình thường ấy, bát cơm đầy chuyền tay từ mẹ sang anh vẫn bốc khói ngùn ngụt như một thứ nhịp điệu âm thầm giữ cho căn nhà nhỏ qua khỏi những dư chấn của đời người."
      }
    ]
  },
  {
    "id": "bk-lang-nu-ngay-tro-ve",
    "slug": "lang-nu-ngay-tro-ve",
    "title": "Làng Nủ - ngày trở về",
    "genre": "Truyện ngắn",
    "synopsis": "Giữa những dải núi xanh bất tận của tỉnh Lào Cai, nơi mây trắng quấn quýt bên sườn đồi có một ngôi làng nhỏ bình yên như nét chấm mềm trên bức tranh núi rừng. Ngôi làng ấy…",
    "coverTemplate": "troi-som",
    "coverImage": "",
    "effect": "butterflies",
    "hearts": 65,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-nguyenquynhdiep",
    "createdAt": "2026-11-03",
    "blocks": [
      {
        "type": "heading",
        "text": "Làng Nủ - ngày trở về"
      },
      {
        "type": "dropcap",
        "text": "Giữa những dải núi xanh bất tận của tỉnh Lào Cai, nơi mây trắng quấn quýt bên sườn đồi có một ngôi làng nhỏ bình yên như nét chấm mềm trên bức tranh núi rừng. Ngôi làng ấy mang tên Làng Nủ, nằm dưới chân núi Voi sừng sững. Ở đó có một cô bé tên An Nhiên, sinh ra giữa mùa xuân, khi những nương ngô còn đọng sương lấp lánh dưới ánh bình minh. An Nhiên lớn lên cùng mùi khói bếp, tiếng chày giã bánh dày, những ngày theo mẹ lên nương và những buổi chiều bắt cá dưới suối. Với An Nhiên, không nơi nào trên đời có thể đẹp bằng quê hương mình. Nhưng An Nhiên đâu biết rằng, phía sau những ngày bình yên tưởng như bất tận ấy, một bi kịch đang âm thầm chuẩn bị ập đến - nhanh đến mức chẳng ai kịp trở tay."
      },
      {
        "type": "para",
        "text": "Buổi tối sau khi ăn cơm xong, An Nhiên lại háo hức ngồi xem thời sự. Tối hôm đó, bản tin thời sự chiếu cảnh cơn bão YaGi khủng khiếp gây ra mưa lũ tàn phá nhiều vùng, ngoài trời cũng mưa xối xả như muốn nuốt trọn cả núi rừng. Ngồi ôm gối, An Nhiên lặng người trước những gia đình mất trắng sau bão, lũ, đôi mắt buồn buồn không rời khỏi màn hình, cô bé khẽ nói, giọng run run:"
      },
      {
        "type": "para",
        "text": "- Bố mẹ… mưa lũ đáng sợ thật. Con thấy người ta mất hết cả rồi."
      },
      {
        "type": "para",
        "text": "Mẹ nhìn cô, nhẹ nhàng xoa đầu:"
      },
      {
        "type": "para",
        "text": "- Không sao đâu con, ở đây có bố mẹ. Con đừng sợ."
      },
      {
        "type": "para",
        "text": "Bố cũng thêm vào, giọng trấn an:"
      },
      {
        "type": "para",
        "text": "- Thiên tai thì ghê thật, nhưng mình cẩn thận là được. Con yên tâm nhé."
      },
      {
        "type": "para",
        "text": "Trở vào phòng, cô trằn trọc mãi không ngủ được, cứ như có điều gì bất an đang thì thầm ngay bên tai nhưng lại không sao diễn tả nổi. Đêm ấy, An Nhiên ngủ say nhưng không yên. Bản tin thời sự, mưa bão vẫn còn văng vẳng trong đầu. Bỗng một tiếng “Ầm!” vang rền khắp núi rừng. Nước từ thượng nguồn như thác dữ, ồ ạt tràn xuống, cuốn theo bùn, đá, cây cối và mọi thứ trên đường đi. Chưa kịp hiểu chuyện gì, An Nhiên thấy dòng nước sôi sùng sục tràn vào sân, xô cửa nhà bật tung, cuốn cả ngôi nhà gỗ lim cùng ao cá ra ngoài. “Bố mẹ! Con đây!” – cô bé hét to, đôi tay bấu víu vào cột nhà còn sót lại, nhưng nước cuốn mạnh đến mức cô bị nhấc lên, trôi đi theo dòng lũ. Bên cạnh, tiếng bố mẹ gọi tên cô khàn đặc, giọng đầy tuyệt vọng: “An Nhiên! Giữ chặt! Con phải sống!” Trong vài giây hỗn loạn, bố mẹ lao vào ôm lấy cô, dồn hết sức lực ra ngoài, chống lại dòng nước dữ. Nhưng dòng nước quá mạnh, bùn đá nhấn chìm họ ngay trước mắt An Nhiên. Cô bé bị cuốn đi, lảo đảo giữa dòng lũ, nhưng may mắn bám vào một thân cây lớn, xoay người né các tảng đá và cành cây đang lao tới. An Nhiên bám chặt vào thân cây, cơ thể run rẩy, nước bùn ập vào mặt, va vào người đau nhói. Dòng lũ cuốn qua xoáy mạnh, cô bé cố gắng giữ lấy từng nhịp thở, nhưng sức lực dần cạn kiệt. Mắt cô mờ đi, tay bám cột cây tưởng chừng như sẽ không còn giữ nổi, và cuối cùng, cơ thể bé nhỏ kiệt sức, ngã lịm trên thân cây, mặc cho lũ cuốn."
      },
      {
        "type": "para",
        "text": "Khi tỉnh lại, An Nhiên thấy mình đang nằm trên giường bệnh, trong căn phòng sáng trưng, êm ấm. Cô bé run rẩy, cơ thể vẫn còn mệt lả, nhưng nhận ra mình vẫn còn sống. Ngoài cửa sổ, ánh sáng ban mai len qua rèm, nhìn ra khung cảnh yên bình lạ lùng, khác hẳn với đêm kinh hoàng vừa qua. Ký ức bỗng trỗi dậy: tiếng bố mẹ hét gọi tên cô, đôi tay họ bám lấy cô rồi bị dòng nước dữ cuốn đi. Cô nhận ra bố mẹ có lẽ đã không còn nữa. Những ngày sau đó, An Nhiên trở nên trầm lặng, dường như mất hồn, chỉ còn ám ảnh tiếng nước đêm hôm ấy. Dù được các y tá, bác sĩ trong bệnh viện quan tâm, cô vẫn thu mình lặng lẽ, không phản ứng, khiến mọi người lo sợ."
      },
      {
        "type": "para",
        "text": "Một buổi chiều, khi ánh nắng yếu ớt len qua khung cửa sổ bệnh viện, cô y tá trẻ tên Diệp ngồi cạnh giường, giọng dịu dàng:"
      },
      {
        "type": "para",
        "text": "- An Nhiên, con có muốn kể với cô về bố mẹ không? Cô biết con đang rất buồn, nhưng nếu giấu đi, nỗi đau sẽ càng nặng nề hơn."
      },
      {
        "type": "para",
        "text": "An Nhiên chỉ lặng im, đôi mắt vẫn nhìn ra cửa sổ, cố che đi dòng lệ. Cô Diệp không ép, chỉ nhẹ nhàng đặt tay lên tay em:"
      },
      {
        "type": "para",
        "text": "- Con biết bố mẹ yêu con lắm, và con cũng mạnh mẽ hơn con nghĩ. Hãy tin cô, nếu con muốn, chúng ta có thể cùng nhau nhớ về bố mẹ, không phải để buồn nữa mà để họ vẫn sống trong con."
      },
      {
        "type": "para",
        "text": "Lời nói ấy như ánh sáng le lói trong bóng tối, khiến An Nhiên run run. Cô bé khẽ nhắm mắt, cảm nhận hơi ấm từ bàn tay Diệp, và lần đầu tiên sau nhiều ngày, một tiếng thở dài trôi ra: nhẹ nhõm, vừa đau vừa dịu. Đêm hôm ấy, An Nhiên nằm yên trong chăn, không khóc nữa, nhưng trong lòng bắt đầu chớm nhen nhóm một điều gì đó: hy vọng. Dù bố mẹ chưa trở lại, nhưng cô biết, mình vẫn còn một lý do để sống, để bước tiếp."
      },
      {
        "type": "para",
        "text": "Hai hôm sau, đội cứu hộ báo tin đã tìm thấy bố mẹ cô rồi tổ chức tang lễ cho bố mẹ cô bé thật đơn sơ. An Nhiên nghĩ thầm trong đầu “Đến cuối cùng… bố mẹ cũng không thể có cho mình một nơi yên nghỉ trọn vẹn”. Họ chôn bố mẹ cô ở một gò đất cao tạm an toàn, gần một khóm tre già – nơi tiếng gió thổi nghe như một lời ru buồn. Sau lễ chôn cất, An Nhiên ngồi một mình trước hai nấm mộ mới đắp. Cô khẽ nói, giọng yếu ớt:"
      },
      {
        "type": "para",
        "text": "- Bố mẹ ơi… con ở đây… con sẽ cố sống tốt, để bố mẹ không phải lo nữa… bố mẹ yên tâm nhé…"
      },
      {
        "type": "para",
        "text": "Đúng lúc ấy, một con bướm trắng và một con bướm đen bay tới, nhẹ nhàng đáp xuống mu bàn tay cô, rồi đập cánh khẽ khàng như một cái chạm an ủi. An Nhiên sững lại. Gió thổi qua, khóm tre xào xạc như tiếng ai đang gọi tên cô thật nhẹ. Cô mỉm cười, đôi mắt còn ngấn lệ: “Con biết… bố mẹ vẫn ở đây với con.”. Con bướm lại bay một vòng trước mặt cô, rồi chậm rãi rời đi, để lại một cảm giác ấm áp lan khắp lồng ngực – như vòng tay mà cô tưởng rằng mình đã mất mãi mãi."
      },
      {
        "type": "para",
        "text": "Sau ngày đó, An Nhiên trở về bệnh viện, nhưng lần này ánh mắt cô không còn u tối như trước nữa. Nhìn bản tin thời sự chiếu số người mất tích và thiệt mạng trong cơn lũ, cô cảm thấy nỗi đau vẫn còn, nhưng không còn khiến cô tuyệt vọng. Thay vào đó, một quyết tâm âm thầm nảy nở: cô phải sống, phải trưởng thành, và mang hy vọng trở lại cho ngôi làng bé nhỏ nơi cô sinh ra. Họ hàng muốn cô bé theo họ lên thành phố sống cùng để chăm sóc, nhưng cô khẽ lắc đầu từ chối vì cô không muốn bỏ rơi ngôi làng ở đây, quyết tâm xây dựng lại Làng Nủ."
      },
      {
        "type": "para",
        "text": "Ngôi làng dần được phục dựng nhờ sự giúp đỡ của nhiều người hảo tâm. An Nhiên chứng kiến căn nhà mới của mình dựng xong, với tấm biển: “Nhà của An Nhiên – để em có nơi bắt đầu lại.” Cô nhận ra Làng Nủ sống lại, và mình cũng vậy. Nhiều năm trôi qua như một cái chớp mắt. Từ cô bé ướt sũng bùn đất được cứu trong cơn lũ kinh hoàng năm ấy, An Nhiên giờ đã trở thành một thiếu nữ mạnh mẽ, trầm tĩnh và đầy quyết tâm. Sau khi tốt nghiệp cấp ba, cô thi đỗ vào khoa Du lịch - Quản lý văn hoá của một trường đại học lớn. Ai cũng bất ngờ khi thấy cô bé của Làng Nủ ngày nào nay lại chọn con đường ấy, nhưng chỉ có An Nhiên hiểu rõ hơn ai hết: Cô muốn đưa Làng Nủ sống lại một lần nữa - theo cách đẹp đẽ nhất. Trong những năm học đại học, An Nhiên cố gắng gấp đôi người khác. Cô tham gia các câu lạc bộ, các chuyến đi thực tế, tự học thêm nhiếp ảnh, học kể chuyện văn hoá, học cách tổ chức tour, thậm chí còn xin thực tập ở các khu du lịch cộng đồng nổi tiếng để hiểu rõ cách vận hành. Và khi tấm bằng tốt nghiệp nằm gọn trong tay, An Nhiên không do dự một giây nào - cô trở về Làng Nủ. Ngày trở về, làng đã khác xưa nhiều. Cô biết: mọi thứ mới chỉ bắt đầu. An Nhiên bắt đầu đến từng nhà, trò chuyện cùng bà con, hướng dẫn họ cách đón khách, những cách để bản làng trở thành một khu du lịch. Hằng đêm, ánh đèn trong căn nhà nhỏ của cô vẫn sáng đến khuya. Nhờ sự kiên trì ấy, Làng Nủ dần khoác lên mình một diện mạo mới, ngày càng trở nên nổi tiếng, mỗi năm hàng chục nghìn lượt khách tới tham quan. Từ đó, đời sống người dân được cải thiện đáng kể. Trẻ em được đi học đầy đủ. Người lớn có công việc ổn định. Ngôi làng từng bị lũ xóa sổ, giờ trở thành điểm sáng của du lịch cộng đồng."
      },
      {
        "type": "para",
        "text": "Một buổi chiều, An Nhiên đi dọc con dốc nhỏ dẫn lên ngọn đồi nơi bố mẹ đang yên nghỉ. Mộ đã được lát đá sạch sẽ, trồng thêm vài khóm cúc trắng mà cô chăm hằng tuần. Ngồi xuống, cô vuốt nhẹ mặt đất, giọng thì thầm: “Bố mẹ à…hôm nay làng mình đông lắm. Khách tới nhiều lắm. Ai cũng khen đẹp, khen bình yên. Con làm được rồi… bố mẹ có thấy không?”"
      },
      {
        "type": "para",
        "text": "Gió chiều bỗng nổi lên, mang theo hương hoa rừng dìu dịu. An Nhiên nhìn theo những chú bướm đang bay lượn trên bầu trời đỏ rực, mắt bỗng long lanh nhưng không còn đau nữa - chỉ còn lại một sự ấm áp, tràn đầy. Cô đứng lên, phủi nhẹ bụi đất trên đầu gối, hít một hơi thật sâu. Dưới chân đồi, Làng Nủ lung linh trong ánh nắng cuối ngày, đẹp như một giấc mơ vừa hồi sinh. Tiếng trẻ con cười vang, tiếng ai đó gọi tên cô, tiếng bước chân của những vị khách đang chờ người hướng dẫn của họ. “Bố mẹ ơi… Làng Nủ sống lại rồi. Và con cũng vậy.” Rồi cô chạy xuống đồi, hòa vào những âm thanh sống động của ngôi làng - nơi đã cướp đi tuổi thơ cô, nhưng cũng chính là nơi nuôi dưỡng cô lớn lên lần thứ hai."
      }
    ]
  },
  {
    "id": "bk-mam-cay-cua-nui-rung",
    "slug": "mam-cay-cua-nui-rung",
    "title": "Mầm cây của núi rừng",
    "genre": "Truyện ngắn",
    "synopsis": "Sương sớm phủ lên thung lũng như một lớp khăn mỏng trời quàng qua những mái nhà gỗ thấp bé. . Ở vùng quê sâu của Lào Cai, nơi có những con người dân tộc sinh sống hoà đồng…",
    "coverTemplate": "giay-kraft",
    "coverImage": "",
    "effect": "rainbow",
    "hearts": 40,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-sungthiminhthu",
    "createdAt": "2026-11-02",
    "blocks": [
      {
        "type": "heading",
        "text": "Mầm cây của núi rừng"
      },
      {
        "type": "dropcap",
        "text": "Sương sớm phủ lên thung lũng như một lớp khăn mỏng trời quàng qua những mái nhà gỗ thấp bé. . Ở vùng quê sâu của Lào Cai, nơi có những con người dân tộc sinh sống hoà đồng và an cư, đồi núi xanh ngắt ôm lấy bản làng, cuộc sống trôi chậm rãi như hơi thở của rừng. Không tiếng xe cộ, không khói bụi, chỉ có tiếng gà gáy vọng qua mây mỏng và mùi khói bếp len vào từng vạt lá ngô. Con đường đất nhỏ chạy qua thôn uốn cong theo triền núi. Hai bên đường, những luống chè non rì rào gió núi, nương ngô nối tầng tầng lớp lớp, dưới xa là những đồi quế chạy dài như những đường vân của đất trời. Thiên nhiên ở đây khắc nghiệt thật, nhưng cũng là nguồn sống của bao thế hệ."
      },
      {
        "type": "para",
        "text": "Nhà tôi nằm giữa thôn, một căn nhà cấp bốn dựng bằng gỗ đã cũ, tường vách có chỗ mục đến mức gió thổi là nghe tiếng lật phật như ai gõ nhẹ, có chỗ mất hẳn tấm gỗ được che chắn bởi những tấm khác vân. Mỗi trận mưa to đổ xuống, nước từ mái chảy dọc theo những tấm gỗ loang lổ khắp nền bê tông; có hôm cả căn nhà ướt sũng, mẹ chỉ biết gom lại mấy tấm chăn còn khô để kê tạm chỗ ngủ. Nhưng tôi chưa bao giờ thấy xấu hổ về căn nhà ấy. Nó nghèo thật, còm cõi thật, nhưng đó là nơi chứa tất cả tình thương của gia đình tôi."
      },
      {
        "type": "para",
        "text": "Ngày ấy, bố đi xuất khẩu lao động bên Nhật. Vì khoản nợ của gia đình, vì tương lai của ba chị em, bố đành xa nhà. Chỉ có mẹ - mà tôi vẫn gọi là “dì” - gồng gánh mọi thứ. Dì vốn là vợ hai của bố, mang theo một người con trai riêng. Nhưng trong căn nhà gỗ ẩm thấp đó, chưa bao giờ có bất kỳ ranh giới nào giữa “con ruột” và “con riêng”. Chúng tôi cứ thế lớn lên, chia nhau từng củ khoai, từng manh áo, từng con chữ và từng tiếng cười. Tôi là con cả. Từ nhỏ, tôi rất thích đi học, không muốn nghỉ một ngày nào, bởi tôi yêu những con chữ, những phép toán đầy logic và tư duy. Nhưng đến năm lớp 8, cuộc đời đột ngột đổi hướng. Tôi phát hiện mình mắc một căn bệnh khó chữa hẳn, phải theo dõi lâu dài. Ngày bác sĩ nói câu ấy, tai tôi ù đi. Tôi sợ chết, sợ phải mang bệnh suốt quãng đời còn lại, sợ không thể báo đáp cho cha mẹ, sợ bị bỏ lại với những ước mơ chưa kịp lớn. Lúc đó tôi hoang mang tại sao mình bị bệnh, trong lớp tôi là đứa con gái cá tính, mạnh mẽ nhất cơ mà ? Nhưng ngoài suy nghĩ những chuyện đó tôi còn sợ… không được học tiếp, sợ bị học chậm với các bạn. Nên lúc còn trong bệnh viện, tôi hay nói với mẹ là tôi muốn về trường. Biết tin, bố hỏi han, giọng đặc khàn, nhưng tôi vẫn cười, tôi chỉ bảo “Con không sao, bình thường mà’’. Chỉ nghe giọng bố qua điện thoại cũng biết ông cố kìm lắm để không bật khóc. Xa nhà hàng nghìn cây số, bố không thể đội gió về ngay, không thể ôm con, chỉ biết ôm nỗi lo vào lòng mình."
      },
      {
        "type": "para",
        "text": "Nhưng rồi cuộc sống cũng dần ổn định lại chỉ khác rằng cứ cách hai tháng, mẹ lại cùng tôi xuống Hà Nội để khám lại. Nhưng lần đi lại về số tiền tiêu tốn không hề nhỏ, vì thế càng khó khăn cho gia đình. Tôi thấy có lỗi lắm. Có những hôm nằm trên giường, đang học, tôi tự nghĩ rằng: Phải cố học, nếu bỏ cuộc bây giờ, thì mình khác gì để bệnh tật thắng? Ngoài kia, bao nhiêu người cũng nghèo như tôi, cũng sống trong những ngôi nhà dột nát như tôi, nhưng họ vẫn đi tiếp. Tôi không thể là người dừng lại."
      },
      {
        "type": "para",
        "text": "Những sáng mùa đông, khi sương còn chưa tan, nhưng đâu đó đã nghe thấy tiếng những đứa trẻ trong làng đeo cặp sách xuống trường còn xa xa tít những mảnh nương màu mỡ thấp thoáng những bóng người làm việc. Gió mang theo mùi lá rừng ẩm, lạnh đến tê tay. Đất trời nơi này vốn khắc nghiệt, nhưng cũng là nơi đã dạy tôi biết rằng: chỉ cần kiên trì, thì cái chồi bé cũng có thể xuyên qua đất đá mà lớn."
      },
      {
        "type": "para",
        "text": "Không phải tôi không sợ căn bệnh nhẹ mà nặng này mà tôi cũng từng sợ, từng yếu, từng khóc trong đêm khi không ai nhìn thấy. Nhưng mỗi lần nhớ đến bố ở đất nước xa xôi, nhớ đến mẹ cặm cụi dưới mưa, nhớ đến căn nhà dột nát nhưng đầy ắp tiếng cười, tôi lại tự nhủ: Mình không được phép ngừng cố gắng. Không thể phụ lòng những người thương mình."
      },
      {
        "type": "para",
        "text": "Và vì một điều nữa - điều quan trọng nhất:"
      },
      {
        "type": "para",
        "text": "Vì tôi tin rằng tương lai của Lào Cai cũng bắt đầu từ những đứa trẻ như tôi."
      },
      {
        "type": "para",
        "text": "Những đứa trẻ sinh ra giữa đồi chè, đồi quế."
      },
      {
        "type": "para",
        "text": "Lớn lên trong nhà gỗ dột."
      },
      {
        "type": "para",
        "text": "Nhưng biết mơ."
      },
      {
        "type": "para",
        "text": "Biết học."
      },
      {
        "type": "para",
        "text": "Biết kiên trì."
      },
      {
        "type": "para",
        "text": "Chúng tôi chính là những mầm cây nhỏ xuyên qua đất đá của núi rừng này mà lớn lên, dù chậm nhưng bền."
      },
      {
        "type": "para",
        "text": "Cuộc sống dần tốt lên. Bệnh của tôi không khỏi hẳn, nhưng cũng không nặng thêm. Gia đình vẫn nghèo, vẫn thiếu trước hụt sau, vẫn sống nhờ những nương chè, mảnh ngô và đồng lương mỗi tháng của bố. Nhưng tôi vẫn học, vẫn mơ, vẫn bước trên con đường của mình. Dù đi chậm, tôi vẫn đi."
      },
      {
        "type": "para",
        "text": "Đôi khi, tôi nhìn bản làng còn mờ trong mây và bỗng hiểu thật rõ: Giữa núi rừng này, chỉ cần giữ một ánh sáng nhỏ, con đường đi về phía mai sau nhất định sẽ hiện ra. “Tương lai không phải ở nơi xa. Tương lai bắt đầu ngay từ căn nhà gỗ dột ấy ’’. Và tôi — đứa trẻ của bản nghèo — đang bước từng bước như thế, hướng về ánh sáng của riêng mình."
      },
      {
        "type": "para",
        "text": "Đất trời Lào Cai chưa bao giờ dễ sống. Nhưng người ở đây chưa bao giờ bỏ cuộc."
      }
    ]
  },
  {
    "id": "bk-mam-nui-vuon-may",
    "slug": "mam-nui-vuon-may",
    "title": "Mầm núi vươn mây",
    "genre": "Thơ",
    "authorId": "u-luthiquynhnhu",
    "coverTemplate": "phuong-do",
    "coverImage": "",
    "effect": "rainbow",
    "hearts": 61,
    "status": "published",
    "createdAt": "2026-11-02",
    "reviewNote": "",
    "synopsis": "Nơi vết chân nương theo dốc mây mờ, Em mang vệt thổ cẩm trôi về dưới thung thổ. Trường gõ nhịp chuông qua ngàn khe gầm, ngàn khe suối, Nối lòng thung với chóp đỉnh Hoàng Liên.",
    "blocks": [
      {
        "type": "heading",
        "text": "Mầm núi vươn mây"
      },
      {
        "type": "stage",
        "text": "(Kính tặng mái trường PTDTNT THPT Lào Cai)"
      },
      {
        "type": "poem",
        "text": "Nơi vết chân nương theo dốc mây mờ,\nEm mang vệt thổ cẩm trôi về dưới thung thổ.\nTrường gõ nhịp chuông qua ngàn khe gầm, ngàn khe suối,\nNối lòng thung với chóp đỉnh Hoàng Liên.\n\nCổng trường mở ra - một khoảng trời riêng,\nNơi nốt nhạc Then, điệu Xòe hăm hở,\nGặp ngọn đèn đêm miệt mài bên trang vở,\nỦ ấm những mùa sương muối đi qua.\n\nThầy cô là dòng suối chảy qua đá,\nMài lòng em tròn như viên cội nguồn.\nTừ mầm nhỏ nấp sau vạt váy hoa,\nEm nhú mầm xanh trên tán rừng cổ thụ.\n\nMái trường không chỉ là khoảng sân gạch,\nLà gạch nối giữa điệp trùng và thinh không,\nLà bệ phóng đưa những ước mơ thồ trên lưng núi,\nThành đôi cánh vượt ngàn đỉnh Phan Xi Păng.\n\nMai này dù đi xa góc trời xa thẫm,\nTiếng trống trường vẫn vọng suốt ngực em:\nMột ngọn núi mang dòng máu Dân tộc,\nĐang lớn lên giữa Lào Cai rực sáng bình minh!"
      }
    ]
  },
  {
    "id": "bk-goc-thu",
    "slug": "goc-thu",
    "title": "Góc thu",
    "genre": "Thơ",
    "authorId": "u-nguyenngocvanha",
    "coverTemplate": "giay-kraft",
    "coverImage": "",
    "effect": "butterflies",
    "hearts": 73,
    "status": "published",
    "createdAt": "2026-11-01",
    "reviewNote": "",
    "synopsis": "Thu về nhuộm thắm rừng xa, Lá vàng rơi nhẹ như là chiêm bao. Gió lùa qua khe núi cao, Hương rừng thoang thoảng cuộn vào màn sương.",
    "blocks": [
      {
        "type": "heading",
        "text": "Góc thu"
      },
      {
        "type": "poem",
        "text": "Thu về nhuộm thắm rừng xa,\nLá vàng rơi nhẹ như là chiêm bao.\nGió lùa qua khe núi cao,\nHương rừng thoang thoảng cuộn vào màn sương.\nMột mình cõi tạm vấn vương,\nTrông về lối cũ mà thương kiếp người.\nMây trôi vô định giữa trời..."
      }
    ]
  },
  {
    "id": "bk-ha-va-em",
    "slug": "ha-va-em",
    "title": "Hạ và em",
    "genre": "Thơ",
    "authorId": "u-vungocdiep",
    "coverTemplate": "hong-dao",
    "coverImage": "",
    "effect": "sunbeams",
    "hearts": 42,
    "status": "published",
    "createdAt": "2026-11-01",
    "reviewNote": "",
    "synopsis": "Hạ về hong nắng bên hiên, Ve ru giấc ngủ trưa yên cuối vườn. Phượng hồng thắp lửa con đường, Gió mang hương cỏ vấn vương tóc mềm.",
    "blocks": [
      {
        "type": "heading",
        "text": "Hạ và em"
      },
      {
        "type": "poem",
        "text": "Hạ về hong nắng bên hiên,\nVe ru giấc ngủ trưa yên cuối vườn.\nPhượng hồng thắp lửa con đường,\nGió mang hương cỏ vấn vương tóc mềm.\n\nMây trôi qua phía trời êm,\nSen hồng khẽ nở bên thềm nước trong.\nEm ngồi hong nắng bên sông,\nNghe mùa hạ chảy giữa lòng dịu êm.\n\nHạ ơi, xin chớ vội thêm,\nĐừng hong khô những dịu mềm tuổi xanh.\nĐừng cho phượng phải lìa cành,\nĐừng cho tiếng ve hóa thành xa xôi.\n\nMai này hạ khuất chân trời,\nVe thôi ngân khúc, nắng rời mái hiên.\nEm còn cất giữ bình yên,\nMột mùa hoa nở, một miền trời xanh."
      }
    ]
  },
  {
    "id": "bk-can-phong-khong-the-mang-the",
    "slug": "can-phong-khong-the-mang-theo",
    "title": "Căn Phòng Không Thể Mang Theo",
    "genre": "Truyện ngắn",
    "authorId": "u-laithuyduong",
    "coverTemplate": "giay-kraft",
    "coverImage": "",
    "effect": "butterflies",
    "hearts": 89,
    "status": "published",
    "createdAt": "2026-10-30",
    "reviewNote": "",
    "synopsis": "------------------------------------------------------------ Huy vừa bước lên cầu thang thì nghe thấy tiếng người lạ trong phòng mình. Cửa mở toang, một người đàn ông ngoài khoảng bốn mươi đang đứng bên…",
    "blocks": [
      {
        "type": "stage",
        "text": "* * *"
      },
      {
        "type": "dropcap",
        "text": "Huy vừa bước lên cầu thang thì nghe thấy tiếng người lạ trong phòng mình. Cửa mở toang, một người đàn ông ngoài khoảng bốn mươi đang đứng bên cửa sổ, tay cầm thước dây, vừa đo tường vừa nói chuyện với mẹ. Chiếc bàn học bị kéo ra giữa phòng, mấy quyển sách nằm chổng chơ trên giường, ngăn tủ lúc nhúc cái mở cái đóng. Huy khựng lại, chiếc ba lô vẫn đeo trên vai. Mẹ nhìn thấy cậu, người khẽ cứng lại, nhưng chỉ cười bảo: “Huy về rồi à con? Sao chẳng báo mẹ?” Huy định đáp lại mẹ thì tiếng cười khằng khặc của người đàn ông vang lên, nếu ông ta mua được nhà thì sẽ sửa lại tầng trên, chỗ này có thể ngăn thành một phòng nhỏ. Huy nhìn ông ta, khẽ nhíu mày hướng ánh mắt về phía mẹ mẹ. Đến tận bấy giờ, cậu mới hiểu tại sao mẹ lại gọi cậu về vào thời gian này"
      },
      {
        "type": "para",
        "text": "Nhà sắp bán."
      },
      {
        "type": "para",
        "text": "Mẹ nói chuyện đó khi người đàn ông đã bước xuống. Bà vừa xếp lại mấy quyển sách vừa bảo cuối tháng sẽ chuyển đi, nếu mọi chuyện thuận lợi thì khoảng một tháng nữa căn nhà này sẽ sang tên cho người khác. Huy đứng giữa phòng, chưa biết nên hỏi gì trước. Cậu hỏi tại sao, mẹ bảo nhà cũ rồi, sửa lại cũng tốn tiền, hơn nữa sau này chỉ còn bà ở thì giữ làm gì. Huy hỏi bố có biết không. Mẹ gật đầu, bảo bố biết. Câu trả lời ngắn đến mức Huy không hỏi thêm. Cậu nhìn ra cửa sổ. Con ngõ phía dưới vẫn thế, chỉ có quán tạp hóa đầu ngõ đã đổi biển. Huy mới xa nhà chưa đầy một năm, vậy mà có những thứ thay đổi nhanh hơn cậu tưởng."
      },
      {
        "type": "para",
        "text": "Mẹ đưa cho cậu mấy chiếc túi lớn, bảo tối nay dọn những thứ cần mang đi. Sáng mai người ta sẽ quay lại xem nhà lần nữa. Huy ngồi xuống nền, bắt đầu lôi đồ từ dưới gầm giường ra. Mấy cuốn truyện cũ, hộp bút, giấy kiểm tra, vài tấm ảnh, một chiếc áo đồng phục đã chật. Thứ nào cũng có vẻ từng quan trọng, nhưng bây giờ cầm lên lại chẳng biết giữ để làm gì. Cậu bỏ được một túi rác đầy mà căn phòng vẫn chẳng vơi bao nhiêu. Mẹ đứng ở cửa nhìn một lúc rồi bước vào, cầm một chồng vở lên. Bà lật vài trang, thấy toàn những bài kiểm tra cũ thì bảo bỏ đi. Huy giật lại, nói để cậu tự dọn. Mẹ đặt chồng vở xuống, không nói gì rồi đi ra."
      },
      {
        "type": "para",
        "text": "Huy tiếp tục mở tủ."
      },
      {
        "type": "para",
        "text": "Ở ngăn cuối cùng là chiếc áo khoác màu xám bố mua cho cậu từ mấy năm trước. Hồi ấy áo vừa người, bây giờ tay áo đã ngắn, cổ áo cũng bạc màu. Huy nhớ mình từng mặc nó suốt một mùa đông rồi chê xấu, sau đó quẳng vào tủ. Cậu cầm lên, định cho vào túi đồ cũ nhưng lại dừng. Bên ngoài hành lang, mẹ đang cúi người nhặt mấy quyển sách. Bà nhìn thấy chiếc áo trong tay Huy thì chỉ nói: “Cái đấy bỏ đi cũng được.” Huy hỏi sao mẹ chưa vứt từ lâu. Mẹ đáp: “Mẹ tưởng có lúc con về lấy.” Huy nghe xong chẳng nói gì, gấp chiếc áo lại rồi để riêng."
      },
      {
        "type": "para",
        "text": "Lúc ấy, dưới tầng có tiếng bố gọi mẹ."
      },
      {
        "type": "para",
        "text": "Huy ngẩng lên. Đã lâu rồi cậu không nghe giọng bố ở nhà. Cậu định xuống nhưng mẹ đóng cửa phòng lại, nói bố chỉ ghé qua lấy ít đồ. Một lúc sau, tiếng hai người nói chuyện vọng lên, không rõ từng câu. Huy chỉ nghe được vài từ như “tiền”, “ngân hàng”, “chuyển đi”. Cậu ngồi yên trên sàn. Vậy là không phải chỉ vì căn nhà cũ."
      },
      {
        "type": "para",
        "text": "Mẹ lên phòng sau đó khá lâu. Trên tay bà là một chiếc hộp giấy cũ. Bà đặt nó lên bàn rồi bảo Huy nghỉ một lát. Huy nhìn chiếc hộp, hỏi trong đó có gì. Mẹ bảo giấy tờ cũ. Nhưng cách bà đặt chiếc hộp xuống khiến Huy không tin. Cậu mở nắp."
      },
      {
        "type": "para",
        "text": "Bên trong là những hóa đơn sửa nhà, giấy vay tiền và một xấp giấy đã cũ. Huy đọc từng tờ. Có một khoản vay đứng tên bố, ngày vay đúng vào năm căn nhà được sửa lại. Số tiền ấy đến giờ vẫn còn một phần chưa trả. Huy ngẩng lên hỏi mẹ có phải vì khoản này mà bán nhà không."
      },
      {
        "type": "para",
        "text": "Mẹ không trả lời."
      },
      {
        "type": "para",
        "text": "Chỉ một lúc sau, bà mới bảo: “Ừ.”"
      },
      {
        "type": "para",
        "text": "Huy thấy cổ họng mình nghẹn lại. Cậu hỏi sao mẹ không nói với cậu. Mẹ bảo nói để làm gì, cậu đang đi học, tiền học còn bao nhiêu thứ phải lo. Huy hỏi nếu bán nhà thì bố sẽ làm gì. Mẹ nhìn xuống chiếc hộp, bảo bố sẽ dùng phần tiền của mình để trả nợ, còn bà mua một căn nhỏ khác. Huy hỏi vậy căn nhà này thì sao."
      },
      {
        "type": "para",
        "text": "Mẹ im lặng."
      },
      {
        "type": "para",
        "text": "Huy bỗng thấy bực. Bao nhiêu năm cậu vẫn nghĩ căn nhà này là thứ chắc chắn nhất trong cuộc đời mình. Đi học xa có thể nhớ nhà, nhưng ít nhất cậu vẫn biết cuối cùng mình sẽ có một nơi để về. Bây giờ mẹ chỉ nói vài câu là căn nhà ấy sắp thành của người khác. Cậu hỏi tại sao mẹ cứ quyết định mọi thứ mà không nói với cậu. Mẹ cũng mất bình tĩnh, bảo cậu thử nghĩ xem từ lúc đi học đến giờ đã bao lần chủ động hỏi xem ở nhà có chuyện gì. Huy không trả lời được."
      },
      {
        "type": "para",
        "text": "Căn phòng im hẳn."
      },
      {
        "type": "para",
        "text": "Mẹ nhìn con trai đang ngồi giữa đống đồ cũ. Cậu đã cao hơn bà từ lúc nào, vai rộng hơn, khuôn mặt cũng khác trước. Hồi nhỏ, mỗi lần dọn phòng, bà chỉ cần gọi một tiếng là Huy đã chạy vào phụ, vừa làm vừa than. Bây giờ cậu ngồi đó, không biết phải giữ lại thứ gì, mà bà cũng chẳng biết nên bảo cậu bỏ thứ gì. Mẹ nhìn lên bức tường phía sau chiếc bàn. Những vạch bút chì vẫn còn nguyên. Bà nhớ từng lần mình kê quyển sách lên đầu con, bảo đứng thẳng, vậy mà Huy cứ lén nhón chân. Khi ấy bà chẳng nghĩ có ngày mình phải đứng trong chính căn phòng này và tính xem thứ gì có thể mang đi trước khi bán nhà."
      },
      {
        "type": "para",
        "text": "Mẹ quay mặt đi, bảo Huy dọn tiếp."
      },
      {
        "type": "para",
        "text": "Nhưng lần này giọng bà nhỏ hơn."
      },
      {
        "type": "para",
        "text": "Huy kéo chiếc bàn ra khỏi tường. Một lớp bụi mỏng rơi xuống nền, để lộ những vạch bút chì mà lâu nay chiếc bàn che mất. Có vạch ghi năm, có vạch ghi ngày tháng, có vạch chỉ là một con số nguệch ngoạc. Huy ngồi xổm xuống, đưa tay phủi bụi. Cậu nhớ hồi lớp sáu mình từng đứng ở đây, mẹ bảo đã cao hơn năm ngoái hai phân. Hồi lớp tám, cậu nhón chân lên bị mẹ phát hiện. Hồi lớp mười, cậu cao gần bằng bố. Những chuyện nhỏ xíu ấy cứ nằm trên bức tường này từ năm này qua năm khác mà chẳng ai nghĩ đến việc xóa chúng."
      },
      {
        "type": "para",
        "text": "Mẹ đứng phía sau bảo ngày mai người ta sẽ sơn lại."
      },
      {
        "type": "para",
        "text": "Huy hỏi: “Sơn hết à?”"
      },
      {
        "type": "para",
        "text": "“Ừ.”"
      },
      {
        "type": "para",
        "text": "“Cả cái này?”"
      },
      {
        "type": "para",
        "text": "Mẹ nhìn những vạch bút chì rồi bảo: “Chắc vậy.”"
      },
      {
        "type": "para",
        "text": "Huy không nói nữa. Cậu lấy điện thoại ra chụp lại. Chụp xong, cậu nhìn màn hình rồi chụp thêm một lần vì ảnh đầu bị tối. Mẹ không ngăn. Bà chỉ quay sang nhặt mấy quyển sách còn nằm dưới đất."
      },
      {
        "type": "para",
        "text": "Tối hôm đó, hai mẹ con dọn đến gần mười giờ. Cuối cùng căn phòng chỉ còn lại chiếc bàn, chiếc giường và mấy món đồ Huy quyết định mang theo. Chiếc cốc xanh bị nứt ở miệng cũng được cậu bỏ vào túi. Mẹ nhìn thấy nhưng không hỏi. Đến chiếc áo khoác màu xám, Huy cũng mang theo."
      },
      {
        "type": "para",
        "text": "Trước khi ngủ, Huy mở chiếc điện thoại cũ trong hộp giấy. Nó vừa đủ pin để bật lên. Trong máy còn vài bức ảnh từ nhiều năm trước. Có một bức chụp căn phòng này khi mới sửa xong. Chiếc bàn còn mới, tường chưa có vết bẩn, cửa sổ chưa bong sơn. Trong ảnh, Huy còn bé, đứng cạnh bố, còn mẹ đang ở phía sau cầm một chiếc thước. Huy nhìn bức ảnh rất lâu rồi tắt máy."
      },
      {
        "type": "para",
        "text": "Sáng hôm sau, người mua lại đến.Người đàn ông hôm qua bước vào phòng, nhìn quanh rồi bảo phải sơn lại tường, thay cửa sổ và bỏ chiếc bàn cũ. Ông ta kéo chiếc bàn ra khỏi tường.Những vạch bút chì hiện lên.Ông ta nhìn qua rồi nói: “Cái này sơn một lớp là hết.”Huy đứng bên cửa.Mẹ đang ở phía sau cậu.Một lúc sau, mẹ nói: “Phòng này để sau đi.”Người đàn ông hơi ngạc nhiên nhưng cũng không hỏi. Ông ta đi xuống cùng bố.Huy quay sang nhìn mẹ.Mẹ không nhìn cậu, chỉ cúi xuống nhặt một cục tẩy dưới chân bàn rồi đặt lên mặt bàn.“Con chụp lại chưa?”Huy gật đầu.Mẹ bảo: “Ừ.”Hai mẹ con đứng trong phòng thêm một lúc. Không ai nói về chuyện bán nhà nữa."
      },
      {
        "type": "para",
        "text": "Huy dọn nốt đồ. Căn phòng gần như trống hẳn. Trên tường vẫn còn những vạch bút chì. Huy đưa tay chạm vào vạch cao nhất, nơi có ngày tháng mẹ ghi bên cạnh. Ngón tay cậu dừng lại một lúc rồi buông xuống.Chiếc bàn được kéo về chỗ cũ.Cái cốc xanh nằm trong túi.Chiếc áo khoác màu xám được gấp ngay ngắn.Huy xách đồ xuống dưới. Mẹ đang đứng ở cửa, trên tay là chùm chìa khóa. Bố đã đi trước. Bà khóa cửa rồi đưa chìa khóa cho người mua. Huy đứng ngoài cổng, quay lại nhìn tầng hai.Cửa phòng vẫn mở. Những vạch bút chì vẫn còn trên tường.Mẹ gọi cậu đi.Huy quay người, bước theo mẹ.Lần này, cậu không mang được căn phòng theo.Chỉ mang theo chiếc cốc xanh, chiếc áo cũ và một tấm ảnh chụp những vạch bút chì trên tường."
      },
      {
        "type": "stage",
        "text": "* * *"
      },
      {
        "type": "para",
        "text": "“Có lẽ điều quý giá nhất không phải là thứ ta có thể giữ mãi, mà là những gì dù đã mất đi vẫn đủ sức khiến ta muốn níu giữ cả đời.”"
      },
      {
        "type": "para",
        "text": "[Nhật kí sáng tác]"
      },
      {
        "type": "para",
        "text": "Tuy rằng câu chuyện chỉ kể về những việc bình thường của gia đình nhưng từng chi tiết, từng đồ vật trong đó lại mang đầy hoài niệm và chan chứa kí ức của những ngày bé thơ của một người. Phải tạm biệt một thứ đã gắn bó với suốt thời gian trong sáng và tươi đẹp nhất, thật chẳng dễ dàng. Như việc mình níu giữ một thứ vốn đã mất mãi mãi, chỉ còn lại vài mảnh vụn vặt, nhưng đó lại là thứ duy nhất mình muốn, vậy thì vài mảnh vụn đó cũng đáng giá cả một gia tài..."
      },
      {
        "type": "para",
        "text": "Truyện viết về đề tài gia đình, ký ức tuổi thơ và sự chia lìa với không gian sống thân thuộc. Qua việc Huy cùng mẹ dọn khỏi căn nhà sắp bán, những đồ vật bình thường như “chiếc áo khoác màu xám”, “cái cốc xanh” hay “những vạch bút chì” trên tường trở thành nơi lưu giữ những kỉ niệm tuổi thơ. Từ đó, truyện gợi nhắc về giá trị của gia đình, quê nhà và những kí ức tưởng nhỏ bé nhưng không dễ gì quên được."
      },
      {
        "type": "para",
        "text": "Tình huống truyện được xây dựng từ sự việc Huy bất ngờ trở về và biết căn nhà sắp được bán: “Nhà sắp bán.” Việc phải rời khỏi ngôi nhà quen thuộc khiến Huy cùng mẹ dọn lại những đồ vật cũ, từ đó những kỉ niệm về tuổi thơ và gia đình lần lượt hiện lên. Tình huống tưởng bình thường nhưng lại tạo nên sự thay đổi trong tâm trạng nhân vật, giúp làm nổi bật nỗi lưu luyến trước sự mất đi của một không gian gắn bó với cả tuổi thơ."
      },
      {
        "type": "para",
        "text": "Truyện được kể theo ngôi thứ ba, người kể chuyện giấu mình, gọi nhân vật là “Huy”, “mẹ”, “bố”. Điểm nhìn chủ yếu đặt vào Huy, thể hiện qua những cảm nhận như: “Huy thấy cổ họng mình nghẹn lại”, “cậu bỗng thấy bực”. Tuy nhiên, điểm nhìn có lúc chuyển sang người mẹ, giúp người đọc hiểu thêm những suy nghĩ, hồi ức của bà: “Hồi nhỏ, mỗi lần dọn phòng, bà chỉ cần gọi một tiếng là Huy đã chạy vào phụ”. Cách lựa chọn và di chuyển điểm nhìn giúp câu chuyện vừa gần gũi với cảm xúc của Huy, vừa khắc họa được tình yêu thương âm thầm của người mẹ."
      },
      {
        "type": "para",
        "text": "Lời văn trần thuật mộc mạc, tự nhiên, giàu tính đời thường, phù hợp với câu chuyện về một gia đình bình dị, chủ yếu sử dụng những câu văn ngắn, cách kể chậm rãi như: “Huy tiếp tục mở tủ”, “Mẹ không trả lời”, “Căn phòng im hẳn”. Bên cạnh đó, lời kể cũng tinh tế khi đi sâu vào cảm xúc nhân vật qua những chi tiết như “Huy thấy cổ họng mình nghẹn lại”, tạo nên không khí trầm lắng, bâng khuâng và đầy hoài niệm."
      },
      {
        "type": "para",
        "text": "Chi tiết “những vạch bút chì” trên tường là chi tiết nghệ thuật nổi bật và được lặp lại xuyên suốt truyện. Ban đầu, đó chỉ là những dấu mốc chiều cao gắn với tuổi thơ của Huy: “Hồi lớp sáu... mẹ bảo đã cao hơn năm ngoái hai phân”, “Hồi lớp tám, cậu nhón chân lên bị mẹ phát hiện”. Đến cuối truyện, khi căn nhà được bán, những vạch bút chì ấy vẫn còn: “Những vạch bút chì vẫn còn trên tường”. Chi tiết này từ một dấu vết bình thường đã trở thành biểu tượng của thời gian, tuổi thơ và tình cảm gia đình. Huy không thể mang căn phòng theo, nhưng có thể giữ lại “một tấm ảnh chụp những vạch bút chì trên tường”, khiến chi tiết trở nên có sức nặng và để lại dư âm về những điều đã mất nhưng vẫn sống trong kí ức."
      },
      {
        "type": "para",
        "text": "Ngôn ngữ nhân vật mang đặc điểm của ngôn ngữ nói, tự nhiên và phù hợp với từng người. Lời của mẹ ngắn gọn, gần gũi: “Huy về rồi à con? Sao chẳng báo mẹ?”, “Cái đấy bỏ đi cũng được”, thể hiện sự quan tâm nhưng có phần dè dặt, giấu những lo lắng về gia đình. Lời Huy cũng giản dị, trực tiếp qua những câu hỏi: “Sao mẹ không nói với cậu?”, “Cả cái này?”, cho thấy sự bất ngờ và lưu luyến của một người con trước việc phải rời xa ngôi nhà. Những lời thoại ngắn, đời thường giúp nhân vật chân thực, gần gũi và góp phần bộc lộ tình cảm gia đình một cách tự nhiên."
      }
    ]
  },
  {
    "id": "bk-canh-cua-phia-ben-trong",
    "slug": "canh-cua-phia-ben-trong",
    "title": "Cánh Cửa Phía Bên Trong",
    "genre": "Truyện ngắn",
    "authorId": "u-lephuonganh",
    "coverTemplate": "troi-som",
    "coverImage": "",
    "effect": "birds",
    "hearts": 43,
    "status": "published",
    "createdAt": "2026-10-28",
    "reviewNote": "",
    "synopsis": "Người ta không thích Nam. Ở con phố nhỏ ấy, chỉ cần nhìn thấy hắn từ xa, vài người đã tự động kéo con mình tránh sang một bên. Những bà mẹ đang ngồi trước cửa gọi con vào nhà, mấy đứa trẻ đang chơi bóng…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Người ta không thích Nam. Ở con phố nhỏ ấy, chỉ cần nhìn thấy hắn từ xa, vài người đã tự động kéo con mình tránh sang một bên. Những bà mẹ đang ngồi trước cửa gọi con vào nhà, mấy đứa trẻ đang chơi bóng cũng thôi không chạy ngang qua chỗ hắn. Nam biết điều đó. Hắn biết mái tóc lúc nào cũng rối, chiếc áo khoác đen đã bạc màu, đôi mắt ít khi nhìn thẳng vào người khác khiến mình trông chẳng giống một người dễ gần. Hắn cũng biết giọng nói cộc cằn và vẻ mặt lạnh lùng của mình luôn khiến người khác dè chừng."
      },
      {
        "type": "para",
        "text": "Có lần, một người đi ngang qua nói nhỏ với bạn: “Nhìn cái mặt là biết không phải người tử tế.” Nam nghe thấy nhưng không quay lại. Hắn chỉ khẽ nhếch môi. Ngày trước, hắn từng sợ người khác không thích mình. Bây giờ thì không."
      },
      {
        "type": "para",
        "text": "Buổi chiều hôm ấy, Nam vừa bước ra khỏi một quán nước thì xảy ra cãi vã với một người đàn ông. Chuyện chẳng có gì lớn, chỉ là một câu nói khó nghe, một cái nhìn không vừa ý, rồi hai bên bắt đầu lời qua tiếng lại. Nam vốn chẳng phải người biết nhường. Mấy người xung quanh lập tức im bặt. Nam lại thấy thích cái im lặng ấy. Ít nhất lúc hắn nổi giận, người ta nhìn hắn."
      },
      {
        "type": "para",
        "text": "Trên đường về, trời bất chợt đổ mưa. Nam kéo khóa áo lên, đi qua một dãy nhà cũ. Đến đầu ngõ, hắn nhìn thấy một đứa trẻ đang ngồi trên bậc cửa. Thằng bé mặc đồng phục tiểu học, chiếc cặp đặt bên cạnh, cứ vài phút lại ngẩng lên nhìn ra đường. Nam đi ngang qua thì nghe nó hỏi bố bao giờ về. Bố nó đã hứa hôm nay sẽ về sớm. Nam định đi tiếp nhưng chẳng hiểu sao lại đứng đó."
      },
      {
        "type": "para",
        "text": "“Không về thì chờ.”"
      },
      {
        "type": "para",
        "text": "Thằng bé ngẩng lên hỏi chờ đến bao giờ. Nam không trả lời. Mưa rơi xuống mái hiên, từng giọt đập vào nền xi măng. Bỗng nhiên, hắn nhớ ra mình đã từng chờ một người như thế."
      },
      {
        "type": "para",
        "text": "Ngày ấy, Nam là một đứa trẻ ngoan. Ở trường, cậu gần như chưa bao giờ khiến cô giáo phải gọi phụ huynh. Vở luôn sạch sẽ, bài tập làm đầy đủ, những bài kiểm tra được điểm cao được cậu cẩn thận giữ lại. Cuối mỗi học kỳ, cái tên Nam thường nằm ở những dòng đầu tiên của danh sách học sinh giỏi."
      },
      {
        "type": "para",
        "text": "Mẹ là giáo viên nên đặc biệt quan tâm đến việc học của con. Mỗi buổi tối, sau khi ăn cơm, mẹ thường ngồi bên cạnh xem bài cho Nam. Bố cũng thường hỏi về việc học. Mỗi lần Nam mang bài kiểm tra điểm cao về, bố đều vui vẻ khen con giỏi rồi xoa đầu cậu. Nam thích những lúc ấy. Không phải vì cậu thích điểm mười đến thế, mà vì cậu thích cảm giác khi bố mẹ nhìn mình và thật sự nhìn thấy mình."
      },
      {
        "type": "para",
        "text": "Những bữa cơm ngày ấy cũng luôn có tiếng nói cười. Nam kể đủ thứ chuyện ở trường, từ những chuyện rất nhỏ như bạn làm rơi hộp bút, cô giáo viết nhầm trên bảng hay một đứa bạn bị ngã ngoài sân. Bố mẹ vẫn nghe. Có khi mẹ đang gắp thức ăn cũng ngẩng lên, có khi bố đang uống nước cũng bật cười. Nam kể hết mà chẳng bao giờ phải tự hỏi liệu câu chuyện của mình có đáng để kể hay không."
      },
      {
        "type": "para",
        "text": "Mỗi lần bố về nhà, Nam đều chạy ra mở cửa. Chỉ cần nghe tiếng chìa khóa lách cách ngoài cổng là cậu lập tức bỏ bút xuống. Ngày ấy, cánh cửa là thứ nối Nam với những người cậu yêu thương."
      },
      {
        "type": "para",
        "text": "Nhưng rồi bố được thăng chức. Công việc nhiều hơn, những chuyến công tác dài hơn. Mẹ cũng ngày càng bận ở trường với giáo án, bài kiểm tra, những cuộc họp và công việc chủ nhiệm. Mọi thứ trong nhà không thay đổi ngay lập tức. Chỉ là những chuyện nhỏ bắt đầu bị bỏ quên."
      },
      {
        "type": "para",
        "text": "Có một lần, bố hứa cuối tuần sẽ đưa Nam đi xem một trận bóng. Nam mong từ thứ hai đến tận thứ bảy, còn đặt sẵn đôi giày cạnh cửa. Nhưng sáng hôm đó, công ty có việc đột xuất, bố phải đi. Ông hứa sẽ đưa Nam đi vào một dịp khác. Nam chỉ im lặng gật đầu."
      },
      {
        "type": "para",
        "text": "Chiều hôm ấy, mẹ cũng có việc ở trường. Nam ngồi một mình trước chiếc tivi đang phát trận bóng mà lẽ ra cậu phải xem ngoài sân. Cậu không khóc. Chỉ nghĩ lần sau sẽ đi. Nhưng những “lần sau” cứ thế ít dần."
      },
      {
        "type": "para",
        "text": "Sinh nhật Nam năm mười tuổi cũng là một lần chờ đợi. Bố đi công tác, mẹ hứa sẽ về sớm để mua bánh nhưng lại bị giữ ở trường vì một cuộc họp đột xuất. Đến tối muộn, mẹ mới trở về với một túi đồ ăn. Bà xin lỗi và hứa hôm sau sẽ mua bánh cho cậu. Nam không trách mẹ, cũng không nhắc lại chuyện đó. Nhưng ngày hôm sau, mẹ quên mất."
      },
      {
        "type": "para",
        "text": "Những chuyện như thế không đủ lớn để gọi là một tổn thương. Chúng chỉ nằm lại, hết chuyện này đến chuyện khác, trong một đứa trẻ vốn chẳng biết phải gọi tên cảm giác của mình là gì."
      },
      {
        "type": "para",
        "text": "Có lần Nam bị sốt. Mẹ đang chấm bài ngoài phòng khách. Bà đo nhiệt độ, lấy thuốc, kéo chăn cho con rồi lại trở về với những tập bài còn dang dở. Nam hỏi bố đâu, mẹ chỉ nói bố chưa về và có lẽ sẽ về muộn. Cậu nằm một mình trong căn phòng tối, nghe tiếng bút của mẹ chạy trên giấy ở ngoài kia. Nam không trách mẹ. Mẹ bận mà. Ngày hôm sau, mẹ vẫn nhớ mua thuốc, bố vẫn hỏi cậu đã hết sốt chưa. Những điều cần thiết, họ chưa bao giờ quên. Chỉ là đêm ấy, Nam nằm nhìn trần nhà rất lâu, nghe tiếng giấy lật ngoài phòng khách, rồi kéo chăn lên tận cằm."
      },
      {
        "type": "para",
        "text": "Cậu không biết phải nói điều đó thế nào."
      },
      {
        "type": "para",
        "text": "Câu hỏi “Hôm nay con thế nào?” dần biến thành “Hôm nay có bài kiểm tra không?”, “Bài tập làm xong chưa?”, “Mai con học tiết gì?”, “Bao giờ thi học kỳ?”. Nam vẫn trả lời, vẫn ngoan, vẫn học giỏi."
      },
      {
        "type": "para",
        "text": "Cậu bắt đầu nghĩ rằng nếu mình không thể khiến bố mẹ chú ý bằng những câu chuyện vụn vặt, thì có lẽ điểm số sẽ làm được điều đó."
      },
      {
        "type": "para",
        "text": "Nam càng học nhiều hơn. Một lần, cậu được điểm mười môn Toán và chạy vào phòng khách khoe với mẹ. Mẹ đang chấm bài, chỉ ngẩng lên khen một câu rồi lại cúi xuống công việc. Nam đứng đó thêm một lúc. Tờ giấy điểm mười vẫn còn trên tay, góc giấy bị cậu vô thức miết đến cong lên. Cuối cùng, Nam lặng lẽ quay về phòng và cất nó vào ngăn bàn."
      },
      {
        "type": "para",
        "text": "Nam tự nhủ nếu mình cố gắng thêm một chút, có lẽ bố mẹ sẽ lại chú ý đến mình như trước. Điểm chín thành điểm mười. Những bài kiểm tra ngày càng tốt hơn. Rồi Nam được chọn vào đội tuyển học sinh giỏi của trường. Cậu đã rất vui. Sau nhiều tháng chuẩn bị, Nam bước vào kỳ thi học sinh giỏi cấp tỉnh với một niềm hy vọng mà chính cậu cũng không dám nói ra. Bố mẹ biết ngày thi. Mẹ dặn cậu đừng quá áp lực, bố đang chuẩn bị đi công tác cũng động viên con cố gắng. Nam nghĩ lần này có lẽ sẽ khác. Có lẽ sau khi thi xong, mẹ sẽ đứng ngoài cổng trường. Có lẽ bố sẽ gọi điện hỏi cậu làm bài thế nào."
      },
      {
        "type": "para",
        "text": "Nhưng ngày thi, sân trường đông kín phụ huynh. Người đưa nước cho con, người dặn dò, người đứng chờ ngoài cổng. Có người còn hứa thi xong sẽ đưa con đi ăn. Nam đứng giữa đám đông mà chỉ có một mình. Cậu tự nhủ bố bận, mẹ cũng bận, chuyện đó bình thường."
      },
      {
        "type": "para",
        "text": "Ba tiếng sau, khi Nam bước ra khỏi phòng thi, những học sinh khác chạy về phía cha mẹ. Một người bạn kể bố sẽ đưa cậu đi ăn, mẹ đã chuẩn bị nước từ trước. Nam lấy điện thoại ra. Không có tin nhắn, không có cuộc gọi nhỡ, không có câu hỏi nào về bài thi."
      },
      {
        "type": "para",
        "text": "Cậu mở khung chat với mẹ, định nhắn rằng mình đã thi xong nhưng rồi lại xóa đi. Một lúc sau, mẹ mới nhắn hỏi cậu đã thi xong chưa và nhớ về nhà ăn cơm. Nam nhìn dòng chữ ấy rất lâu. Mẹ không hề quên cậu đi thi. Nhưng giữa sân trường đầy những người đang chờ con mình, Nam vẫn cảm thấy câu hỏi ấy lạnh đến lạ."
      },
      {
        "type": "para",
        "text": "Trên đường về, cậu chợt nghĩ: Giá mà hôm nay mình không thi tốt thì có ai hỏi không?"
      },
      {
        "type": "para",
        "text": "Nam đi chậm hơn bình thường. Từ hôm ấy, mỗi khi nghĩ về kỳ thi, điều cậu nhớ nhất không phải đề bài, cũng chẳng phải những câu mình đã làm được hay làm sai. Cậu chỉ nhớ cánh cổng trường và những người đứng phía bên kia cánh cổng."
      },
      {
        "type": "para",
        "text": "Nam vẫn tiếp tục học. Cuối học kỳ, cậu đứng đầu lớp. Tờ giấy khen được đặt trên bàn ăn trong một căn nhà mà bố vẫn đang đi công tác, còn mẹ vừa trở về sau một cuộc họp. Mẹ nhìn thấy, khen Nam giỏi rồi hỏi cậu đã ăn cơm chưa. Sau đó bà nói mình mệt và đi nghỉ."
      },
      {
        "type": "para",
        "text": "Nam ăn cơm một mình. Tờ giấy khen vẫn nằm trên bàn. Một lúc sau, cậu cầm nó lên, gấp lại thật ngay ngắn rồi cất vào ngăn kéo cùng những bài kiểm tra điểm mười trước đó. Từ đó, việc học dần không còn khiến Nam vui. Cậu vẫn ngồi trước những trang sách đến khuya, vẫn cẩn thận với từng con điểm. Chỉ có điều, mỗi khi nhận được một bài kiểm tra điểm cao, cậu không còn tìm bố mẹ đầu tiên nữa. Những tờ giấy được xếp ngay ngắn vào ngăn bàn, nằm cạnh những tờ giấy khác, im lặng như thể chưa từng có ý nghĩa."
      },
      {
        "type": "para",
        "text": "Nam từng nhiều lần muốn nói chuyện với bố mẹ. Có lần cậu mang bài kiểm tra điểm mười về nhưng bố đang gọi điện công việc, mẹ cũng đang bận. Có lần cậu đứng bên bàn chấm bài của mẹ và muốn kể một chuyện gì đó, nhưng mẹ bảo đợi chấm xong. Nam trở về phòng. Đến khi mẹ xong việc thì cậu đã giả vờ ngủ."
      },
      {
        "type": "para",
        "text": "Cậu cũng từng định nói với bố trong một buổi tối hiếm hoi ông về sớm, nhưng điện thoại lại reo. Bố đi ra ngoài nghe máy. Nam ngồi lại một mình và tự nhủ thôi, bố đang bận. Nam bắt đầu nghĩ rằng có lẽ mình không quan trọng đến thế. Có lẽ nếu mình không nói thì cũng chẳng ai nhận ra. Có lẽ bố mẹ chỉ thích một Nam ngoan, học giỏi, biết nghe lời. Những ý nghĩ ấy cứ ở lại. Cậu không nói chúng với ai, bởi mỗi lần nhìn thấy bố mẹ mệt mỏi, cậu lại nuốt những lời định nói xuống. Điểm số của Nam bắt đầu giảm. Từ mười xuống chín, rồi tám. Có bài kiểm tra cậu bỏ trắng. Cô giáo hỏi Nam có chuyện gì nhưng cậu chỉ trả lời rằng mình bình thường."
      },
      {
        "type": "para",
        "text": "Mẹ được gọi lên trường. Giáo viên nói Nam từng học rất tốt nhưng gần đây trở nên ít nói, kết quả học tập giảm rõ rệt. Khi được hỏi ở nhà có chuyện gì không, mẹ không biết phải trả lời thế nào. Bởi trong suy nghĩ của bà, gia đình vẫn bình thường. Bố mẹ vẫn lo cho con, vẫn đóng học phí, vẫn mua những thứ Nam cần. Không ai nhận ra điều Nam thiếu không phải là những thứ ấy."
      },
      {
        "type": "para",
        "text": "Rồi Nam bắt đầu gây chuyện. Ban đầu là cãi nhau, sau đó là đánh nhau, bỏ tiết. Mỗi lần như vậy, giáo viên, phụ huynh và bạn bè đều chú ý đến cậu. Nam nhận ra ít nhất khi mình gây rối, người ta sẽ nhìn mình."
      },
      {
        "type": "para",
        "text": "Một lần mẹ gọi điện hỏi chuyện đánh nhau. Bà nói mình đã rất mệt vì phải giải quyết những chuyện Nam gây ra. Nam im lặng một lúc rồi buông một câu:"
      },
      {
        "type": "para",
        "text": "“Mẹ lúc nào chẳng mệt.”"
      },
      {
        "type": "para",
        "text": "Nói xong, cậu lập tức thấy hối hận. Nhưng lời nói đã ra rồi. Nam muốn xin lỗi nhưng cuối cùng chỉ tắt máy. Từ đó, Nam càng lún sâu hơn. Cậu bắt đầu chơi với những người chẳng quan tâm đến điểm số hay tương lai. Họ không biết Nam từng là học sinh giỏi, cũng chẳng biết cậu từng được bố mẹ tự hào như thế nào. Họ chỉ biết một Nam hiện tại: cộc cằn, lạnh lùng và dễ nổi nóng. Ban đầu Nam đau vì người khác nghĩ mình là người xấu. Sau này, cậu dần chấp nhận điều đó. Nếu ai cũng nghĩ mình là người xấu, vậy thì việc trở thành người xấu dường như cũng chẳng còn khó khăn đến thế."
      },
      {
        "type": "para",
        "text": "Đến năm hai mươi tuổi, Nam đã trở thành người mà cả khu phố tránh mặt. Nhưng đằng sau những câu chửi cộc lốc, những cái nhìn lạnh lùng và vẻ ngoài bất cần ấy vẫn còn một đứa trẻ từng chạy ra mở cửa mỗi khi nghe tiếng chìa khóa. Một đứa trẻ từng ôm tờ giấy điểm mười đứng trước phòng mẹ. Một đứa trẻ từng ngồi ngoài phòng khách chờ bố về. Một đứa trẻ từng đứng giữa sân trường nhìn người khác chạy về phía cha mẹ mình."
      },
      {
        "type": "para",
        "text": "“Chú ơi.”"
      },
      {
        "type": "para",
        "text": "Nam giật mình. Đứa trẻ lúc nãy vẫn đang ngồi trước cửa."
      },
      {
        "type": "para",
        "text": "“Bố cháu về rồi!”"
      },
      {
        "type": "para",
        "text": "Một người đàn ông từ cuối con ngõ chạy đến. Ông xin lỗi vì về muộn rồi cúi xuống lau nước mưa trên tóc con. Thằng bé chạy tới ôm bố. Nam đứng cách đó không xa, nhìn cảnh ấy rất lâu rồi quay người."
      },
      {
        "type": "para",
        "text": "Khi Nam về đến nhà, mẹ đang ở trong bếp. Bà đã già hơn rất nhiều so với ký ức của hắn, mái tóc có thêm những sợi bạc. Trên bàn vẫn có những tập bài. Mẹ nhìn thấy Nam và bảo hắn ngồi xuống ăn cơm. Bữa cơm chỉ có hai người. Lâu lắm rồi họ mới ngồi đối diện nhau như thế."
      },
      {
        "type": "para",
        "text": "“Dạo này con thế nào?”"
      },
      {
        "type": "para",
        "text": "Đũa trong tay Nam dừng lại. Câu hỏi ấy, hắn đã từng chờ rất lâu. Lâu đến mức bây giờ khi nghe lại, hắn không biết phải trả lời thế nào."
      },
      {
        "type": "para",
        "text": "“Bình thường.”"
      },
      {
        "type": "para",
        "text": "Một lúc sau, mẹ nhắc lại chuyện ngày bé Nam thường chạy ra mở cửa mỗi khi bố về. Bà nhớ cả những lần cậu ngồi ngoài cửa chờ bố đến ngủ quên. Nam cũng nhớ. Những ký ức ấy đã cũ, nhưng chưa bao giờ biến mất."
      },
      {
        "type": "para",
        "text": "Mẹ nhìn con, do dự rất lâu rồi hỏi có phải bà đã bỏ lỡ nhiều chuyện của Nam không."
      },
      {
        "type": "para",
        "text": "Nam cúi đầu."
      },
      {
        "type": "para",
        "text": "“Con cũng có lỗi.”"
      },
      {
        "type": "para",
        "text": "Mẹ lắc đầu."
      },
      {
        "type": "para",
        "text": "“Không phải chuyện ai có lỗi.”"
      },
      {
        "type": "para",
        "text": "Nam nhìn mẹ. Hắn nhận ra người phụ nữ trước mặt cũng chỉ là một con người đã từng cố gắng hết sức để làm một người mẹ tốt. Bà đã dạy rất nhiều đứa trẻ cách trở thành người tử tế, chỉ là trong những năm tháng bận rộn nhất, bà không nhận ra con trai mình cũng đang cần được lắng nghe."
      },
      {
        "type": "para",
        "text": "Một lúc lâu sau, Nam mới hỏi:"
      },
      {
        "type": "para",
        "text": "“Mẹ, hồi đó… nếu con nói nhiều hơn thì mẹ có nghe không?”"
      },
      {
        "type": "para",
        "text": "Mẹ nhìn con và trả lời rằng có."
      },
      {
        "type": "para",
        "text": "Nam không nói thêm. Có những điều giữa họ không cần phải giải thích nữa."
      },
      {
        "type": "para",
        "text": "Đêm hôm ấy, Nam đứng trước cửa phòng mình. Bàn tay hắn đặt lên tay nắm cửa. Ngày bé, cánh cửa này luôn là thứ hắn chạy đến mở ra mỗi khi nghe tiếng chìa khóa ngoài cổng. Sau này, nó trở thành thứ hắn đóng lại mỗi khi không muốn nói chuyện."
      },
      {
        "type": "para",
        "text": "Phía sau lưng, mẹ gọi hắn."
      },
      {
        "type": "para",
        "text": "“Nam.”"
      },
      {
        "type": "para",
        "text": "“Mẹ?”"
      },
      {
        "type": "para",
        "text": "“Mai… con có về ăn cơm không?”"
      },
      {
        "type": "para",
        "text": "Nam nhìn mẹ rất lâu rồi đáp:"
      },
      {
        "type": "para",
        "text": "“Có.”"
      },
      {
        "type": "para",
        "text": "Mẹ gật đầu."
      },
      {
        "type": "para",
        "text": "Nam mở cửa bước vào. Cánh cửa khép lại sau lưng hắn. Lần đầu tiên sau nhiều năm, hắn không khóa cửa."
      }
    ]
  },
  {
    "id": "bk-mua-xuan",
    "slug": "mua-xuan",
    "title": "Mùa xuân",
    "genre": "Thơ",
    "authorId": "u-hoangkhanhlinh",
    "coverTemplate": "troi-som",
    "coverImage": "",
    "effect": "birds",
    "hearts": 145,
    "status": "published",
    "createdAt": "2026-10-28",
    "reviewNote": "",
    "synopsis": "Nắng ấm tràn về xua tan lạnh giá, Én nhỏ chao nghiêng dệt lại khoảng trời. Mai cúc khoe sắc bên hiên nhà cũ, Gió thoảng hương xuân nhẹ nhàng buông lơi.",
    "blocks": [
      {
        "type": "heading",
        "text": "Mùa xuân"
      },
      {
        "type": "poem",
        "text": "Nắng ấm tràn về xua tan lạnh giá,\nÉn nhỏ chao nghiêng dệt lại khoảng trời.\nMai cúc khoe sắc bên hiên nhà cũ,\nGió thoảng hương xuân nhẹ nhàng buông lơi.\nBếp lửa chiều gieo từng vệt khói vương,\nBánh chưng xanh thắm đậm đà tình thương.\nNgười xa trở về tìm vệt nắng ấm,\nKhép lại ưu tư những ngày đông muộn,\nMở rộng lòng mình đón buổi bình minh.\nXuân trao bao hy vọng cùng ước hẹn,\nĐất trời bừng lên một cõi nhân tình."
      }
    ]
  },
  {
    "id": "bk-mua-dong",
    "slug": "mua-dong",
    "title": "Mùa đông",
    "genre": "Thơ",
    "synopsis": "Giữa mùa đông đơn lẻ mịt mù, Chỉ còn bóng dáng em mỏng mảnh như cánh hoa Làn gió mơn man mái tóc thướt tha, Em đứng lặng, mắt nhìn xa vời vợi. Nỗi nhớ nương theo mùa đông…",
    "coverTemplate": "troi-som",
    "coverImage": "",
    "effect": "butterflies",
    "hearts": 74,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-nguyenthiphuclinh",
    "createdAt": "2026-10-27",
    "blocks": [
      {
        "type": "heading",
        "text": "Mùa đông"
      },
      {
        "type": "poem",
        "text": "Giữa mùa đông đơn lẻ mịt mù,\nChỉ còn bóng dáng em mỏng mảnh như cánh hoa\nLàn gió mơn man mái tóc thướt tha,\nEm đứng lặng, mắt nhìn xa vời vợi.\nNỗi nhớ nương theo mùa đông thao thức,\nGăm vào tim từng nhịp buốt tê.\nMưa bụi giăng trên lối vắng lê thê,\nLòng se lạnh, biết cùng ai san sẻ?\nCô gái nhỏ  đơn côi, chiếc dù cũ nghiêng che,\nKhóe mắt đượm buồn, hàng mi rớm lệ.\nNgười từng hứa… giờ xa xăm, chẳng thấy,\nChuyến tàu cuối rồi, đợi nữa mà chi?\nĐêm đen buông xuống bờ ruộng thầm thì,\nCô gái ngắm những vì sao nhấp nháy.\nGió mơn nhẹ qua vai mềm hiền dịu,\nLòng bỗng nhẹ nhàng, quên hết phiền lo\nTiếng ai hát mơ màng bên vạt cỏ,\nGiọng ngọt ngào… sao đến giờ mới hay?\nCô gái mỉm cười trong trẻo hôm nay,\nThấy an yên tràn về theo từng nhịp thở.\nĐêm làng vắng đẹp như miền cổ tích,\nXóa muộn phiền chỉ còn lại bình yên."
      }
    ]
  },
  {
    "id": "bk-mua",
    "slug": "mua",
    "title": "Mưa",
    "genre": "Truyện ngắn",
    "authorId": "u-lungphambaongoc",
    "coverTemplate": "giay-kraft",
    "coverImage": "",
    "effect": "butterflies",
    "hearts": 34,
    "status": "published",
    "createdAt": "2026-10-24",
    "reviewNote": "",
    "synopsis": "Chiều hôm ấy, trời mưa từ lúc tan học. Sân trường vắng dần, chỉ còn vài chiếc xe đạp dựng dưới mái hiên và tiếng nước rơi đều trên những tán cây. Lam vẫn ngồi trong lớp, chậm rãi xếp sách vào cặp. Cô…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Chiều hôm ấy, trời mưa từ lúc tan học. Sân trường vắng dần, chỉ còn vài chiếc xe đạp dựng dưới mái hiên và tiếng nước rơi đều trên những tán cây. Lam vẫn ngồi trong lớp, chậm rãi xếp sách vào cặp. Cô không mang ô, nhưng cũng chưa có ý định chạy về. Những ngày mưa thường khiến cô muốn ở lại lâu hơn một chút, chờ cho sân trường vơi người rồi mới bước ra. Có tiếng ghế kéo ở phía sau. Một bạn nữ mới chuyển đến lớp từ đầu tuần đặt cặp xuống chiếc bàn trống bên cạnh Lam. Hai người chưa nói chuyện với nhau bao giờ, ngoài vài lần giáo viên gọi tên trong giờ học."
      },
      {
        "type": "para",
        "text": "- Cho tớ ngồi đây được không ?"
      },
      {
        "type": "para",
        "text": "Lam nhìn chiếc ghế rồi nhìn bạn ấy."
      },
      {
        "type": "para",
        "text": "- Tùy cậu."
      },
      {
        "type": "para",
        "text": "Bạn nữ ngồi xuống. Cô mở vở, loay hoay chép nốt mấy dòng bài tập còn thiếu. Một lúc sau, thấy Lam vẫn chưa về, cô hỏi:"
      },
      {
        "type": "para",
        "text": "- Cậu không có ô à?"
      },
      {
        "type": "para",
        "text": "- Không."
      },
      {
        "type": "para",
        "text": "- Tớ cũng không."
      },
      {
        "type": "para",
        "text": "Lam quay sang nhìn, thấy cô bạn đang cười. Chẳng hiểu có gì đáng cười, nhưng Lam cũng khẽ cong môi. Đến khi mưa nhẹ đi, hai người mới cùng đứng dậy. Bạn nữ kia đi được vài bước lại quay sang hỏi tên Lam. Lam nói tên mình, rồi hỏi lại. Cô bạn đáp Hạ. Cái tên nghe đơn giản, Lam chỉ gật đầu, chẳng nghĩ rằng sau này mình sẽ nhớ lâu đến thế."
      },
      {
        "type": "para",
        "text": "Từ hôm đó, Hạ thường kéo ghế sang ngồi cạnh Lam vào giờ ra chơi. Ban đầu Lam chỉ nghe, bởi Hạ có thể kể đủ thứ chuyện, từ việc cô giáo đổi chỗ ngồi đến chuyện một con mèo cứ nằm trước cổng trường. Về sau Lam cũng bắt đầu nói nhiều hơn, dù phần lớn vẫn là những câu rất ngắn. Hai đứa thân nhau lúc nào chẳng ai để ý. Hạ thỉnh thoảng mua sữa cho Lam. Có khi đi ngang qua cửa hàng, thấy đúng vị Lam hay uống thì tiện tay lấy một hộp, có khi chẳng có lý do gì đặc biệt cả. Hạ mua, Lam nhận, rồi hai đứa tiếp tục câu chuyện đang nói dở như thể đó là một chuyện rất đỗi bình thường. Những ngày ấy trôi qua nhẹ đến mức Lam từng nghĩ chúng sẽ cứ như vậy mãi. Cô quen với việc mỗi sáng trên bàn có một hộp sữa, quen với tiếng Hạ kéo ghế, quen cả câu hỏi rất tự nhiên mỗi khi thấy cô im lặng quá lâu."
      },
      {
        "type": "para",
        "text": "- Hôm nay mệt à?"
      },
      {
        "type": "para",
        "text": "Lam thường lắc đầu."
      },
      {
        "type": "para",
        "text": "- Không."
      },
      {
        "type": "para",
        "text": "Hạ chẳng hỏi thêm. Có lẽ cô biết có những lúc người ta nói không thì cứ để người ta nói không."
      },
      {
        "type": "para",
        "text": "Một buổi chiều, Hạ rủ Lam về nhà lấy sách. Trời hôm đó cũng có mưa, nhưng chỉ lất phất. Lam ngồi ở phòng khách trong lúc Hạ vào phòng tìm đồ. Căn nhà khá yên tĩnh, mọi thứ được xếp ngay ngắn, trên bàn còn có một chậu cây nhỏ đang ra lá non. Lam nhìn mưa ngoài cửa kính một lúc rồi cúi xuống nghịch chiếc móc khóa trên cặp. Bên trong phòng vang lên tiếng đồ vật rơi xuống."
      },
      {
        "type": "para",
        "text": "- Đợi tớ một chút."
      },
      {
        "type": "para",
        "text": "Lam đứng dậy định vào giúp, nhưng Hạ đã bảo không cần. Cô quay lại ghế, vừa ngồi xuống thì nhìn thấy một tập giấy nằm trên sàn, chắc vừa rơi khỏi ngăn tủ. Lam cúi xuống nhặt giúp. Cô vốn chỉ định đặt nó lên bàn, nhưng một cái tên trên trang giấy khiến bàn tay cô dừng lại."
      },
      {
        "type": "para",
        "text": "Lam nhìn thêm lần nữa."
      },
      {
        "type": "para",
        "text": "Cái tên ấy cô từng thấy ở đâu đó. Không phải trong một cuốn sách, cũng không phải trên một tờ giấy bình thường. Nó nằm trong những hồ sơ cũ mà cô đã từng nhìn thấy khi còn nhỏ, những trang giấy liên quan đến đêm mưa năm ấy, khi bố mẹ cô không còn trở về nữa. Chỉ là một cái tên thôi. Có thể chỉ là trùng hợp. Trên đời này có bao nhiêu người mang cùng một cái tên, chẳng lẽ chỉ vì một dòng chữ mà cô lại nghĩ đến chuyện đã qua?"
      },
      {
        "type": "para",
        "text": "Nhưng những ngón tay Lam lạnh đi."
      },
      {
        "type": "para",
        "text": "- Cậu tìm thấy chưa?"
      },
      {
        "type": "para",
        "text": "Hạ từ trong phòng bước ra. Lam ngẩng lên, cố nhìn cô như mọi ngày. Vẫn là gương mặt ấy, mái tóc ấy, chiếc áo đồng phục cô đã nhìn không biết bao nhiêu lần. Chỉ có điều, từ khoảnh khắc ấy, tất cả những thứ quen thuộc bỗng mang một nghĩa khác. Lam đưa tập giấy cho Hạ, chậm rãi hỏi:"
      },
      {
        "type": "para",
        "text": "- Cái này của cậu à?"
      },
      {
        "type": "para",
        "text": "Hạ nhìn qua rồi gật đầu."
      },
      {
        "type": "para",
        "text": "- Ừ. Mẹ tớ để ở đây lâu rồi."
      },
      {
        "type": "para",
        "text": "Cô nhận lại tập giấy, chẳng hỏi thêm. Lam cũng không nói gì. Ngoài cửa sổ, mưa vẫn rơi lất phất. Với Lam, căn phòng vừa trở nên chật hẹp đến khó thở; còn Hạ chỉ thấy buổi chiều hôm ấy giống như bao buổi chiều khác, mưa ngoài hiên, sách vở chưa xếp xong, người bạn ngồi chờ ở phòng khách. Cô không biết một cái tên vừa kéo cả quá khứ trở về trước mắt Lam."
      },
      {
        "type": "para",
        "text": "Trên đường về, Lam đi rất chậm. Cô cứ nghĩ mãi về tập giấy, về cái tên ấy, rồi lại nghĩ đến Hạ. Nếu thật sự là người cô nghĩ đến thì sao? Hạ có biết không? Nếu biết, tại sao Hạ chưa từng nói? Còn nếu không biết, Lam phải làm gì với tất cả những chuyện vừa xảy ra trong những năm qua? Cô không có câu trả lời. Điều khiến cô khó chịu nhất là dù cố thế nào, cô vẫn nhớ rất rõ Hạ đã từng đặt hộp sữa lên bàn mình vào một buổi sáng, từng ngồi bên cạnh cô suốt những buổi chiều, từng hỏi cô có mệt không. Những chuyện nhỏ bé ấy đáng lẽ phải thuộc về một phần ký ức khác."
      },
      {
        "type": "para",
        "text": "Sau hôm đó, Lam bắt đầu tránh Hạ. Không phải ngay lập tức, cũng không đến mức Hạ không nhận ra. Chỉ là cô ít ngồi cạnh hơn, những hộp sữa Hạ mua đôi khi vẫn còn nguyên đến cuối buổi. Hạ nhận ra sự thay đổi ấy nhưng không hỏi ngay. Một chiều, hai người đứng dưới mái hiên chờ mưa tạnh. Hạ nhìn sân trường một lúc lâu rồi mới lên tiếng."
      },
      {
        "type": "para",
        "text": "- Dạo này cậu sao vậy?"
      },
      {
        "type": "para",
        "text": "- Không sao."
      },
      {
        "type": "para",
        "text": "- Cậu tránh tớ."
      },
      {
        "type": "para",
        "text": "Lam không trả lời. Một lúc sau, Hạ hỏi:"
      },
      {
        "type": "para",
        "text": "- Vì bố tớ à?"
      },
      {
        "type": "para",
        "text": "Lam quay sang. Hạ vẫn nhìn ra ngoài sân, như thể câu hỏi vừa rồi chẳng có gì đặc biệt."
      },
      {
        "type": "para",
        "text": "- Cậu biết?"
      },
      {
        "type": "para",
        "text": "- Ừ."
      },
      {
        "type": "para",
        "text": "Lam siết chặt bàn tay. Cô đã nghĩ mình sẽ hỏi rất nhiều, nhưng đến lúc thật sự đứng trước Hạ, những câu hỏi lại trở nên khó nói."
      },
      {
        "type": "para",
        "text": "- Biết từ bao giờ?"
      },
      {
        "type": "para",
        "text": "Hạ im lặng một lúc."
      },
      {
        "type": "para",
        "text": "- Lâu rồi."
      },
      {
        "type": "para",
        "text": "- Vậy sao cậu không nói?"
      },
      {
        "type": "para",
        "text": "Hạ cúi xuống nhìn mũi giày."
      },
      {
        "type": "para",
        "text": "- Cậu có hỏi đâu."
      },
      {
        "type": "para",
        "text": "Mưa ngoài mái hiên rơi đều. Lam không biết phải giận Hạ vì điều gì. Vì Hạ đã biết mà im lặng, hay vì dù biết rồi, cô vẫn không thể ghét người đang ngồi trước mặt mình. Cô chỉ thấy những ngày tháng trước đây giống như một căn phòng vừa bị ai đó mở cửa, để ánh sáng chiếu vào một nơi cô đã cố giấu kín."
      },
      {
        "type": "para",
        "text": "Từ đó, hai người vẫn gặp nhau nhưng không còn ngồi cạnh nhau thường xuyên nữa. Hạ không ép Lam nói chuyện. Lam cũng không nói rằng mình đã tha thứ hay chưa, bởi chính cô còn chưa biết mình có quyền tha thứ cho chuyện gì. Một hôm, Hạ đặt hộp sữa lên bàn Lam như mọi khi. Lam nhìn nó rất lâu rồi mới cầm lên."
      },
      {
        "type": "para",
        "text": "- Cậu muốn tớ đi không?"
      },
      {
        "type": "para",
        "text": "Lam ngẩng lên. Câu hỏi ấy khiến cô nhớ đến buổi chiều đầu tiên, khi Hạ kéo chiếc ghế bên cạnh và hỏi có thể ngồi đó không. Khi ấy Lam đã nói Tùy cậu. Một câu nói đơn giản đến mức chẳng ai nghĩ nó sẽ có ngày trở nên khó nói như vậy."
      },
      {
        "type": "para",
        "text": "Lần này Lam không nói."
      },
      {
        "type": "para",
        "text": "- Cậu về đi."
      },
      {
        "type": "para",
        "text": "Hạ nhìn cô một lúc rồi gật đầu."
      },
      {
        "type": "para",
        "text": "- Ừ."
      },
      {
        "type": "para",
        "text": "Chiều hôm ấy, bầu trời thấp và đặc quánh một màu xám đục. Những tầng mây nặng trĩu vần vũ ép sát trên đầu, bủa vây lấy khoảng sân trường rộng lớn bằng một thứ áp lực nghẹt thở, chực trào buông xuống những giọt mưa giông bão bất cứ lúc nào, thế nhưng suốt buổi chiều hôm ấy, trời vẫn không chịu đổ mưa."
      },
      {
        "type": "para",
        "text": "Có những khoảng thời gian trôi qua không có một dấu mốc rõ ràng. Người ta đổi trường, chuyển nhà, gặp thêm những người mới, rồi dần quen với việc không còn một người từng xuất hiện trong mọi ngày của mình. Lam cũng lớn lên như thế. Có những hôm trời mưa, cô vẫn đi ngoài đường mà không còn thấy khó chịu như trước. Có những lần đi ngang cửa hàng tiện lợi, cô nhìn thấy những hộp sữa xếp thành hàng rồi bước qua. Cô tưởng mình đã quên."
      },
      {
        "type": "para",
        "text": "Cho đến một chiều, sau một cơn mưa, Lam đứng dưới mái hiên của một cửa hàng nhỏ chờ đường khô bớt. Khi bước ra, cô nhìn thấy một người ở phía bên kia đường. Không cần nhìn rõ khuôn mặt, Lam vẫn nhận ra Hạ. Cách cô ấy đeo túi trên vai, cách đưa tay kéo lại tay áo, dáng đứng hơi nghiêng khi chờ người khác đi qua. Hạ cũng nhìn thấy Lam. Hai người cùng chậm bước. Không ai gọi ai."
      },
      {
        "type": "para",
        "text": "Khi đi ngang qua nhau, Lam bỗng nhớ đến chiếc ghế năm nào, những hộp sữa đặt trên bàn, câu hỏi Hạ từng hỏi mỗi khi thấy cô im lặng. Cô cũng nhớ cái tên trên tập giấy, nhớ những điều chưa từng hỏi, và nhớ câu nói mà ngày ấy cô đã không thể nói ra."
      },
      {
        "type": "para",
        "text": "Họ đi qua nhau mà không ai quay đầu."
      },
      {
        "type": "para",
        "text": "Lam đi thêm vài bước rồi mới cảm thấy có thứ gì đó chạm lên gò má. Cô đưa tay lau theo bản năng. Đầu ngón tay ướt. Lam ngẩng lên nhìn bầu trời. Những đám mây xám vẫn còn nằm thấp trên mái nhà, và một giọt nước nữa rơi xuống mi mắt cô. Lần này Lam không lau nữa. Cô chỉ đứng yên, để nó trượt xuống gò má, hòa vào thứ chát mặn chẳng thể gọi tên, thứ nước rơi từ trời hay từ chính cõi lòng đã mục rữa từ lâu."
      },
      {
        "type": "para",
        "text": "Không ai biết cơn mưa đã bắt đầu từ lúc nào…"
      }
    ]
  },
  {
    "id": "bk-thuong-nho-mot-mien-que",
    "slug": "thuong-nho-mot-mien-que",
    "title": "Thương nhớ một miền quê",
    "genre": "Thơ",
    "authorId": "u-giangthikhanhly",
    "coverTemplate": "hong-dao",
    "coverImage": "",
    "effect": "sunbeams",
    "hearts": 48,
    "status": "published",
    "createdAt": "2026-10-24",
    "reviewNote": "",
    "synopsis": "Quê hương ơi, nhớ những chiều, Con đường rợp bóng, cánh diều chao nghiêng. Hàng tre đung đưa trước hiên, Tiếng chim ríu rít gọi miền tuổi thơ.",
    "blocks": [
      {
        "type": "heading",
        "text": "Thương nhớ một miền quê"
      },
      {
        "type": "poem",
        "text": "Quê hương ơi, nhớ những chiều,\nCon đường rợp bóng, cánh diều chao nghiêng.\nHàng tre đung đưa trước hiên,\nTiếng chim ríu rít gọi miền tuổi thơ.\n\nNhớ dòng sông nhỏ lững lờ,\nCon đò bến cũ đợi chờ người qua.\nNhớ vườn cây trái sau nhà,\nNhớ lời mẹ gọi thiết tha mỗi chiều.\n\nXa quê mới hiểu bao điều,\nMới thương bếp lửa, mới yêu mái nhà.\nNhớ sao giọng nói ông bà,\nNhớ bao kỉ niệm chan hòa yêu thương.\n\nDẫu đi muôn nẻo dặm trường,\nQuê hương vẫn mãi là phương trời gần.\nDẫu cho cách trở bao lần,\nTrong tim vẫn giữ tình thân quê nhà."
      }
    ]
  },
  {
    "id": "bk-khuc-ru-cua-bien",
    "slug": "khuc-ru-cua-bien",
    "title": "Khúc Ru Của Biển",
    "genre": "Thơ",
    "authorId": "u-caongocanh",
    "coverTemplate": "giay-kraft",
    "coverImage": "",
    "effect": "butterflies",
    "hearts": 68,
    "status": "published",
    "createdAt": "2026-10-23",
    "reviewNote": "",
    "synopsis": "Dưới đáy đại dương dòng nước biếc, Giấu kín ngàn năm giấc ngủ sâu. Sợi tơ dệt kén thương đau khép, Chẳng để bão giông vương mái đầu.",
    "blocks": [
      {
        "type": "heading",
        "text": "Khúc Ru Của Biển"
      },
      {
        "type": "poem",
        "text": "Dưới đáy đại dương dòng nước biếc,\nGiấu kín ngàn năm giấc ngủ sâu.\nSợi tơ dệt kén thương đau khép,\nChẳng để bão giông vương mái đầu.\n\nMặt nước loang lờ vầng nguyệt sáng,\nHạt tuyết muối rơi phủ kín bờ.\nBên ngoài cô quạnh chờ mong mỏi,\nGiữa lòng biển cả hóa trơ vơ.\n\nRồi đến một ngày bừng tỉnh giấc,\nKhung trời mở hội khúc ca vang.\nChỉ còn ánh sáng nguyên sơ nhất,\nĐọng lại trong ngần ánh dịu dàng.\n\nBọt nước tan đi thành tiếng gọi,\nVọng vào nhịp thở của ngàn khơi.\nMảnh hồn trôi dạt qua tăm tối,\nTrở lại ngày xanh giữa đất trời.\n\nKhúc ru của biển ngân vang mãi,\nGột rửa muôn vàn giọt lệ sầu.\nSóng vỗ lăn tăn ru giấc dài,\nÔm trọn bình yên đến ngàn sau."
      }
    ]
  },
  {
    "id": "bk-khong-the-cuon-troi",
    "slug": "khong-the-cuon-troi",
    "title": "Không thể cuốn trôi",
    "genre": "Truyện ngắn",
    "synopsis": "A Minh - một chàng trai vùng cao, sinh ra và lớn lên trong một bản nhỏ nằm trên triền núi Sa Pa. Tuổi thơ của Minh gắn liền với những buổi sáng sương phủ trắng bản làng,…",
    "coverTemplate": "xanh-ngoc",
    "coverImage": "",
    "effect": "birds",
    "hearts": 98,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-nguyenhoangtu",
    "createdAt": "2026-10-19",
    "blocks": [
      {
        "type": "heading",
        "text": "Không thể cuốn trôi"
      },
      {
        "type": "dropcap",
        "text": "A Minh - một chàng trai vùng cao, sinh ra và lớn lên trong một bản nhỏ nằm trên triền núi Sa Pa. Tuổi thơ của Minh gắn liền với những buổi sáng sương phủ trắng bản làng, tiếng gà gáy vọng từ thung lũng, và bước chân cha mẹ gùi củi, làm rẫy trên những bậc ruộng bậc thang. Cuộc sống nơi đây nghèo khó, mùa mưa bão thường đe dọa cuốn trôi nương ngô, ruộng lúa, nhưng trong ánh mắt của người dân bản vẫn luôn sáng lên niềm kiên cường. Minh lớn lên giữa cái nghèo dai dẳng ấy, đôi bàn tay chai sần từ nhỏ đã quen với đất và nương, nhưng trong lòng cậu vẫn nuôi một khát vọng: sống mạnh mẽ, không để số phận vùng cao níu chân mình."
      },
      {
        "type": "para",
        "text": "Cuối năm ấy, miền Bắc hứng chịu một siêu bão dữ dội. Tin tức về bão lan khắp nơi, khiến người dân từ đồng bằng đến thành phố đều bất an. Ở đô thị, người ta lo ngại cảnh ngập lụt, nước dâng tràn vào nhà cửa, đường phố biến thành sông. Còn ở vùng núi cao như bản của Minh, nỗi sợ lại khác: sạt lở đồi, lũ quét, lũ ống có thể ập xuống bất cứ lúc nào, cuốn trôi cả nương ngô, ruộng lúa và những mái nhà gỗ nhỏ bé. Không khí trong bản trở nên nặng nề, từng cơn gió rít qua khe núi như lời cảnh báo của thiên nhiên. Người dân nhìn nhau, ánh mắt thấp thỏm, bởi ai cũng hiểu rằng một khi bão đã chạm tới núi rừng, hậu quả sẽ khôn lường."
      },
      {
        "type": "para",
        "text": "Nhà Minh không có tivi, sóng điện thoại lại chập chờn, nên cậu gần như không biết gì về tình hình bão đang hoành hành khắp miền Bắc. Sáng hôm ấy, mưa nặng hạt hơn, gió thổi mạnh hơn, nhưng Minh vẫn khoác chiếc áo cũ, mang theo dao và chiếc gùi tre lên đồi săn thú rừng, hái thảo mộc như bao ngày. Núi rừng quen thuộc, nhưng trong tiếng gió rít và mưa xối, dường như đang ẩn giấu một điều gì đó bất thường mà Minh chưa kịp nhận ra. Bất ngờ, mặt đất dưới chân Minh rung lên dữ dội. Từ xa vọng lại tiếng ầm ầm như núi đang gãy, từng khối đất đá đổ xuống thành một trận sạt lở kinh hoàng. Minh giật mình, tim đập thình thịch, mắt nhìn về phía thung lũng. Khói bụi mù mịt, cây cối bị cuốn đi như những chiếc que nhỏ bé. Trong khoảnh khắc ấy, Minh hoảng hốt nghĩ đến cha mẹ và bản làng. Nhưng rồi cậu nhận ra nơi sạt lở nằm xa bản mình, chưa ảnh hưởng trực tiếp. Dẫu vậy, nỗi lo vẫn dấy lên trong lòng, như một bóng mây đen phủ kín. Minh vội vã quay xuống núi, bước chân nặng trĩu, chỉ mong gia đình và bà con được bình an trước cơn thịnh nộ của thiên nhiên. Tối đến, Minh ngồi bên bếp lửa, ngọn lửa nhỏ hắt bóng lên vách gỗ cũ. Ngoài kia, gió rít qua khe núi như tiếng hú dài, khiến lòng cậu bồn chồn không yên. Không có sóng điện thoại, không thể liên lạc với ai, Minh chỉ biết chắp tay cầu trời cho bản làng bình an. Trong đầu cậu, hình ảnh cha mẹ và những mái nhà nhỏ bé cứ hiện lên, khiến tim nặng trĩu."
      },
      {
        "type": "para",
        "text": "Sáng hôm sau, Minh vẫn cố tiếp tục công việc thường ngày. Nhưng khi đang bước trên triền đồi, bất ngờ mặt đất rung chuyển, cả mảng đất dưới chân sạt xuống. Minh hoảng hốt, cơ thể rơi theo dòng đất đá, trong khoảnh khắc chỉ kịp đưa tay bám vào một cành cây. Bàn tay rớm máu, tim đập dồn dập, cậu treo lơ lửng giữa khoảng không, cảm nhận rõ rệt sự mong manh của sự sống. Chưa kịp hoàn hồn, lũ quét đã tràn qua bản. Nước đục ngầu cuốn theo đất đá, cây cối, tiếng người la hét hòa cùng tiếng trâu bò chạy loạn. Minh lao xuống, không kịp nghĩ cho bản thân. Cậu dùng dây thừng buộc vào thắt lưng, buộc vào một tảng đá chắc chắn rồi nhảy vào dòng nước dữ. Từng người một, Minh dìu lên gò cao, đôi tay rát bỏng, cơ thể rã rời nhưng ánh mắt vẫn kiên định. Trong khoảnh khắc ấy, cậu chỉ có một ý nghĩ: phải cứu người, phải giữ lấy sự sống cho bản làng. Nhờ sức khỏe và tinh thần thương thân thương ái, Minh cứu được nhiều người dân. Nhưng khi quay về tìm gia đình, cậu chỉ thấy căn nhà gỗ đã bị cuốn trôi, tiếng gọi cha mẹ lạc trong tiếng nước siết vô vọng. Minh quỵ xuống bên bờ nước, đôi mắt bỗng trống rỗng. Nỗi đau mất mát dội vào tim như nhát dao lạnh. Cậu đã cứu được bao nhiêu người, nhưng không thể cứu chính những người thân yêu nhất của mình."
      },
      {
        "type": "para",
        "text": "Sau thảm họa đó, Minh như người bị rút hết sinh lực, sống khép mình, ít nói, tránh tiếp xúc với mọi người. Mỗi lần nghe tiếng mưa rơi trên mái nhà, cậu lại giật mình, tim đập nhanh như thể lũ quét đang trở lại. Nhưng một đêm, khi đi qua khu rừng, tiếng trẻ con kêu cứu lại vang lên, xé toang sự im lặng. Bản năng trỗi dậy, Minh không kịp nghĩ ngợi, lao vào dòng nước lạnh. Nước xiết quất vào người, bùn đất bám đầy chân tay, nhưng cậu vẫn gắng sức lội đi. Cuối cùng, Minh tìm thấy một đứa trẻ đang chới với, chính là con trai của người bạn thân đã mất trong trận lũ trước. Minh ôm chặt lấy nó, kéo ra khỏi dòng nước, hơi thở gấp gáp nhưng ánh mắt kiên định. Trong khoảnh khắc ấy, Minh hiểu rằng dù bản thân mang nỗi đau không thể xóa, cậu vẫn không thể bỏ mặc sự sống của người khác. Sau những ngày kinh hoàng, Minh cùng bà con còn sống sót được di dời tới một khu vực an toàn để tạm trú. Dưới những mái nhà tạm dựng vội, tiếng trẻ con khóc xen lẫn tiếng gió rít, ai cũng mang trong lòng nỗi sợ hãi chưa kịp nguôi. Minh ngồi lặng, đôi mắt vẫn ám ảnh bởi dòng nước dữ, nhưng bàn tay anh chưa bao giờ thôi sẵn sàng nắm lấy người khác khi cần."
      },
      {
        "type": "para",
        "text": "Thế rồi, bão lại tiếp tục đổ bộ. Gió gào thét, mái tôn rung bần bật, từng cơn mưa quất vào vách nhà như roi da. Trong khoảnh khắc hỗn loạn ấy, một đứa trẻ vô tình chạy ra ban công, tiếng cười ngây thơ chưa kịp dứt thì thân hình nhỏ bé bị gió cuốn nhấc bổng lên. Tiếng hét thất thanh vang khắp căn nhà. Không kịp nghĩ, Minh lao ra giữa mưa bão. Gió quất vào mặt, nước mưa xối xuống người, nhưng anh vẫn vươn tay chộp lấy chân đứa trẻ. Cả cơ thể anh chao đảo, tưởng như sẽ bị cuốn đi cùng cơn gió dữ. Trong giây phút sinh tử, bà con trong nhà đồng loạt lao tới, nắm chặt lấy Minh, kéo anh và đứa trẻ vào trong. Khi cánh cửa đóng sập lại, mọi người ôm lấy nhau, thở dốc. Minh ngồi bệt xuống nền, tay vẫn giữ chặt đứa trẻ run rẩy trong lòng. Ánh mắt anh đỏ hoe, nhưng sâu trong đó là sự kiên định: dù thiên tai có dữ dội đến đâu, anh cũng không thể để một sinh mạng nhỏ bé bị cuốn đi trước mắt mình."
      },
      {
        "type": "para",
        "text": "Bão vừa tan, nhưng lũ lụt lại dâng lên, cuốn theo đất đá, cây cối, mọi thứ trên đường. Khu phố - nơi Minh tạm trú chìm trong cảnh hoang tàn. Khi đội công an nhân dân mang hàng tiếp tế đến, Minh không ngồi yên. Anh xin đi theo, đôi mắt ánh lên sự quyết tâm: nếu còn sức, anh phải góp phần cứu người. Trong lúc cứu nạn, giữa tiếng nước gầm và tiếng người hô hoán, Minh bất chợt nghe thấy tiếng khóc lớn của trẻ con, xen lẫn tiếng kêu thất thanh của một người phụ nữ. Âm thanh ấy như mũi dao xuyên vào tim, khiến Minh không thể chờ đợi. Không kịp báo cho đội cứu hộ, anh tự mình lần theo tiếng khóc, lao qua dòng nước xiết."
      },
      {
        "type": "para",
        "text": "Trước mắt Minh là một ngôi nhà ngập nửa thân, nơi lan can gỗ mục, một cặp mẹ con đang cố bám chặt để không bị cuốn trôi. Người mẹ kiệt sức, đứa trẻ khóc nấc, đôi tay nhỏ bé run rẩy. Minh không nghĩ ngợi, trèo lên mái, vươn tay kéo họ lên cao. Trong lúc gắng sức, chân anh vô tình trượt vào một mảnh kim loại nhọn, đâm sâu vào thịt. Máu hòa cùng nước lũ, đau buốt đến tận óc. Nhưng Minh mặc kệ. Anh nghiến răng, đôi tay run rẩy nhưng vẫn siết chặt, kéo hai mẹ con lên khỏi dòng nước. Khi họ đã an toàn trên mái nhà, Minh mới hét lớn gọi đội cứu hộ đến. Đôi mắt anh nhòe đi vì mưa và máu, nhưng trong ánh nhìn vẫn sáng lên một niềm tin: dù thân thể rách nát, anh không thể bỏ mặc sự sống trước mắt mình. Khi thiên tai tạm lắng, Minh quyết định quay trở lại nơi rừng núi - quê ngoại của cậu. Anh mong tìm chút bình yên giữa những triền đồi quen thuộc, nơi tuổi thơ từng gắn bó. Nhưng chỉ ở được một ngày, đất trời lại nổi cơn dữ. Một quả đồi bất ngờ sạt xuống, cuốn trôi cả một ngôi nhà. Tiếng người hô hoán vang khắp bản, ai nấy đều đứng nhìn trong hoảng loạn. Chỉ có Minh, mang trong mình nỗi đau mất gia đình và ám ảnh từ những trận lũ trước, không chần chừ. Anh lao mình vào dòng đất đá, đôi tay quờ quạng, đôi chân rớm máu, chỉ khao khát kéo được ai đó ra khỏi tử thần. Trong khoảnh khắc ấy, Minh không còn nghĩ đến bản thân, chỉ còn tiếng gọi của lòng nhân ái thúc giục. Một hồi sau, đất chỗ đó lại sạt xuống lần nữa. Tiếng đất đá vỡ tung, tiếng người hét thất thanh. Nhưng không ai thấy Minh quay về. Chỉ có một đứa trẻ òa khóc chạy ra từ đống đổ nát, đôi mắt hoảng loạn nhưng thân thể còn nguyên vẹn. Người dân lặng đi, hiểu rằng chính Minh đã trao sự sống cho đứa trẻ bằng chính mạng sống của mình."
      },
      {
        "type": "para",
        "text": "Câu chuyện về Minh lan khắp bản, rồi vượt ra khỏi núi rừng. Người ta nhắc đến anh không chỉ như một chàng trai vùng cao, mà như biểu tượng của tình thương và lòng quả cảm. Bởi dù thiên tai có thể cuốn trôi tất cả, nhưng không thể cuốn đi lòng nhân ái và khát vọng sống của con người."
      }
    ]
  },
  {
    "id": "bk-nu-cuoi-trong-suong",
    "slug": "nu-cuoi-trong-suong",
    "title": "Nụ cười trong sương",
    "genre": "Truyện ngắn",
    "synopsis": "Tôi gặp em vào một buổi sáng mùa xuân, trong làn sương bảng lảng của Sa Pa. Hôm ấy, trời vừa dứt mưa đêm, con dốc trước chợ vẫn còn trơn, và những áng mây trắng như tấm…",
    "coverTemplate": "kem-nang",
    "coverImage": "",
    "effect": "sunbeams",
    "hearts": 92,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-lythiphiyen",
    "createdAt": "2026-10-19",
    "blocks": [
      {
        "type": "heading",
        "text": "Nụ cười trong sương"
      },
      {
        "type": "dropcap",
        "text": "Tôi gặp em vào một buổi sáng mùa xuân, trong làn sương bảng lảng của Sa Pa. Hôm ấy, trời vừa dứt mưa đêm, con dốc trước chợ vẫn còn trơn, và những áng mây trắng như tấm khăn bông lững lờ quấn quanh những ngôi nhà gỗ lợp mái pơmu. Tôi ngồi trong quán nhỏ, tay ôm cốc cacao nóng, thì thấy một cô bé người Mông đi qua. Em nhỏ lắm, chừng mười hai, mười ba tuổi, tóc tết hai bên, khoác chiếc áo chàm đã sờn vai. Trên vai em là giỏ hàng đầy những chiếc vòng thổ cẩm, túi nhỏ, móc khóa xinh xắn."
      },
      {
        "type": "para",
        "text": "Em dừng lại bên cửa sổ, mỉm cười và nói bằng giọng Kinh còn vụng:"
      },
      {
        "type": "para",
        "text": "– Anh mua vòng đi, em làm đấy. Mỗi cái mười lăm nghìn thôi."
      },
      {
        "type": "para",
        "text": "Tôi bật cười, mua một chiếc vòng và hỏi:"
      },
      {
        "type": "para",
        "text": "– Em đi học chưa?"
      },
      {
        "type": "para",
        "text": "Em gật đầu, mắt sáng lên:"
      },
      {
        "type": "para",
        "text": "– Em học buổi chiều. Buổi sáng em đi bán để giúp mẹ. Sau này, em muốn làm hướng dẫn viên du lịch. Em muốn nói với khách nước ngoài rằng Sa Pa đẹp lắm, người Mông hiền lắm."
      },
      {
        "type": "para",
        "text": "Câu nói hồn nhiên của em khiến tôi lặng người. Giữa sương núi lạnh buốt, nụ cười em như ngọn lửa nhỏ sưởi ấm cả không gian. Một cô bé nơi vùng cao, trong khi bao đứa trẻ thành phố còn được cha mẹ che chở, lại đang tự mình mưu sinh, nhưng vẫn giữ trong tim một ước mơ trong trẻo và lớn lao – trở thành cầu nối đưa hình ảnh quê hương đến với thế giới."
      },
      {
        "type": "para",
        "text": "Tôi hỏi tên em, em bảo:"
      },
      {
        "type": "para",
        "text": "– Em tên là Súa. Ở bản Cát Cát. Nhà em có mẹ, có hai đứa em nhỏ. Mẹ em nói chỉ có học mới đỡ khổ thôi."
      },
      {
        "type": "para",
        "text": "Giọng nói em vừa nhẹ, vừa kiên định. Khi ấy, tôi không chỉ thấy một cô bé bán hàng, mà như thấy cả một thế hệ mới của Lào Cai – những đứa trẻ mang trong mình khát vọng học tập, vươn lên để đổi đời và đổi thay quê hương."
      },
      {
        "type": "para",
        "text": "Nhiều năm sau, tôi trở lại Sa Pa. Con dốc trước chợ giờ đã lát đá sạch sẽ, phố xá rực sáng ánh đèn. Những tòa nhà mới mọc lên, những khách sạn hiện đại, những khu du lịch sinh thái thu hút hàng triệu du khách mỗi năm. Đường cao tốc nối từ Hà Nội lên, đưa khách đến Lào Cai chỉ trong vài giờ. Tôi vừa ngỡ ngàng, vừa xúc động – vùng đất từng chìm trong mây sương ấy giờ đã thật sự vươn mình mạnh mẽ."
      },
      {
        "type": "para",
        "text": "Tình cờ, tôi gặp lại Súa. Em không còn là cô bé gùi giỏ hàng nữa. Giờ em mặc áo dài dân tộc, đeo bảng tên, đứng ở cổng khu du lịch Fansipan, giọng nói trong trẻo hướng dẫn du khách bằng cả tiếng Việt lẫn tiếng Anh. Khi tôi cất tiếng gọi, em nhận ra tôi ngay, nở nụ cười rạng rỡ:"
      },
      {
        "type": "para",
        "text": "– Anh còn nhớ em à? Em làm hướng dẫn viên rồi! Em vẫn kể cho khách nghe về Sa Pa, về Lào Cai mình đấy."
      },
      {
        "type": "para",
        "text": "Tôi không kìm được niềm vui. Trong giây phút ấy, tôi thấy rõ hình ảnh một Lào Cai đang vươn tới tương lai – không chỉ bằng những công trình hiện đại, mà bằng chính con người, bằng trí tuệ và ước mơ. Lào Cai hôm nay không còn chỉ là vùng núi cao nghèo khó. Đó là miền đất của khát vọng: khát vọng học tập, khát vọng phát triển, khát vọng được vươn ra thế giới mà vẫn giữ lấy hồn quê. Những cánh đồng ruộng bậc thang vẫn óng vàng mỗi mùa gặt, những phiên chợ vùng cao vẫn rộn ràng tiếng nói cười, nhưng bên cạnh đó là trường học khang trang, là khu công nghiệp, là du lịch xanh và nông nghiệp công nghệ cao. Từ cô bé Súa năm nào đến bao người con Lào Cai hôm nay, tất cả đang âm thầm góp sức để viết tiếp hành trình đi lên của quê hương. Họ là minh chứng rằng tương lai không phải là điều xa xôi, mà được xây từ những ước mơ nhỏ bé, từ những bàn tay cần cù và trái tim luôn hướng về phía trước."
      },
      {
        "type": "para",
        "text": "Khi chia tay Súa, em nói với tôi:"
      },
      {
        "type": "para",
        "text": "– Anh ơi, Lào Cai mình bây giờ khác lắm rồi, nhưng em vẫn thích nhất là những buổi sáng có sương. Vì trong sương, mọi thứ đều như mới bắt đầu."
      },
      {
        "type": "para",
        "text": "Câu nói ấy khiến tôi nghĩ mãi. Phải chăng, Lào Cai đang trong chính buổi sớm của tương lai – khi ánh mặt trời đang dần xé tan màn sương, chiếu rọi lên đỉnh núi, lên ruộng bậc thang, lên gương mặt rạng rỡ của những con người đang không ngừng vươn lên."
      },
      {
        "type": "para",
        "text": "Và tôi tin, dù thời gian có trôi, dù sương có mờ, thì trên đỉnh núi nơi biên cương, vẫn luôn rực sáng nụ cười của cô gái nhỏ năm nào – nụ cười của một Lào Cai kiên cường, nhân hậu và đầy khát vọng, đang từng ngày vươn tới tương lai."
      }
    ]
  },
  {
    "id": "bk-tieng-goi-cua-rung",
    "slug": "tieng-goi-cua-rung",
    "title": "Tiếng gọi của rừng",
    "genre": "Truyện ngắn",
    "synopsis": "Nếu rừng bị chặt, linh hồn tổ tiên sẽ tan vào hư không, Mị ngã quỵ. Rừng đang van xin. Sáng hôm sau, cô cố thuyết phục bản không ký hợp đồng. Nhưng một số người mệt mỏi…",
    "coverTemplate": "giay-kraft",
    "coverImage": "",
    "effect": "rainbow",
    "hearts": 80,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-vangphuongthao",
    "createdAt": "2026-10-17",
    "blocks": [
      {
        "type": "heading",
        "text": "Tiếng gọi của rừng"
      },
      {
        "type": "dropcap",
        "text": "Nếu rừng bị chặt, linh hồn tổ tiên sẽ tan vào hư không, Mị ngã quỵ. Rừng đang van xin. Sáng hôm sau, cô cố thuyết phục bản không ký hợp đồng. Nhưng một số người mệt mỏi với cái nghèo phản đối: “Nhà mình sập tường, con đói, ai lo? Rừng có cho cái ăn không?” “Mị bịa chuyện thôi! Cây nói thì sao không nói với ta?” Mị cắn môi, không biết nói thế nào để họ tin. Đêm ấy, rừng Già nổi giận. Không mưa mà sương dày nghẹt thở. Suối đột nhiên gầm như thú dữ. Một nhóm trai bản tò mò đi vào rừng “coi thử”, liền gặp đất lở dưới chân, suýt bị cuốn trôi. Già Chứ run giọng:"
      },
      {
        "type": "para",
        "text": "- Rừng báo rồi…"
      },
      {
        "type": "para",
        "text": "Sáng hôm sau, đoàn công ty trở lại, thúc ép ký giấy nhưng Già Chứ do dự nhìn Mị, nhìn dân bản rồi nhìn lại vào chiếc lá đang khẽ lay thì Mị bước lên, giọng run nhưng kiên quyết:"
      },
      {
        "type": "para",
        "text": "- Nếu các anh muốn biết rừng sống thế nào, hãy theo tôi."
      },
      {
        "type": "para",
        "text": "Cô dẫn cả đoàn lên gốc Thông. Rừng chìm trong tĩnh lặng lạ lùng, như đang nín thở. Mị đặt tay lên thân cây. Ánh sáng từ vỏ Thông lan ra thành những hoa văn cổ — họa tiết người Mông xưa: vòng xoáy, sừng ram, đường thẳng như mũi tên. Những người xung quanh choáng váng khi nghe thấp thoáng tiếng khèn vọng từ sâu trong đất, tiếng bước chân chạy, tiếng gọi nhau của những linh hồn đã nằm lại nơi đây. Một kỹ sư trẻ run rẩy:"
      },
      {
        "type": "para",
        "text": "- Rừng… sống thật sao?"
      },
      {
        "type": "para",
        "text": "Mị quay lại, nước mắt long lanh:"
      },
      {
        "type": "para",
        "text": "- Đại ngàn này là xương máu tổ tiên chúng tôi. Nếu các anh chặt rừng tức là chặt bỏ đi sự sống của chúng tôi."
      },
      {
        "type": "para",
        "text": "Không ai nói thêm lời nào. Trong sự im lặng ấy, rừng Già như đang đứng cạnh họ, chờ phán quyết. Già Chứ hít sâu, giọng vang dội:"
      },
      {
        "type": "para",
        "text": "- Bản H’mong không bán rừng. Không đổi linh hồn tổ tiên lấy tiền bạc."
      },
      {
        "type": "para",
        "text": "Đoàn công ty lặng lẽ rút đi, để lại phía sau sự bối rối mà họ không sao lý giải."
      },
      {
        "type": "para",
        "text": "Từ ngày ấy, Mị được chọn làm người giữ rừng của bản. Cô dạy lũ trẻ nghe tiếng nước, phân biệt gió tốt gió xấu, đi trong rừng như đi trong nhà. Rừng không còn khóc nữa. Mỗi tối, khi Mị ngồi dưới gốc Thông, đại ngàn lại thì thầm:"
      },
      {
        "type": "para",
        "text": "- Cảm ơn con… con đã giữ chúng ta lại."
      },
      {
        "type": "para",
        "text": "Một chiều, bé Súa hỏi:"
      },
      {
        "type": "para",
        "text": "- Chị Mị ơi, rừng nói gì thế?"
      },
      {
        "type": "para",
        "text": "Mị cười, nhìn vào tán cây đang đung đưa như người khẽ gật đầu:"
      },
      {
        "type": "para",
        "text": "- Rừng bảo… nếu ta giữ rừng, rừng sẽ giữ ta. Tương lai của bản mình nằm ở đây, trong từng chiếc lá này."
      },
      {
        "type": "para",
        "text": "Gió rừng Già thổi qua, mang theo tiếng cười của tổ tiên."
      }
    ]
  },
  {
    "id": "bk-may-va-hoang-hon-tren-pho",
    "slug": "may-va-hoang-hon-tren-pho",
    "title": "Mây Và Hoàng Hôn Trên Phố",
    "genre": "Thơ",
    "authorId": "u-vuhoangduy",
    "coverTemplate": "phuong-do",
    "coverImage": "",
    "effect": "rainbow",
    "hearts": 85,
    "status": "published",
    "createdAt": "2026-10-16",
    "reviewNote": "",
    "synopsis": "Chiều buông tơi tả gót chân vàng, Gió lùa khẽ gọi bóng mây sang. Ta đứng bên thềm ôm khoảng rộng, Nghe hồn mây trắng dạt màng tang.",
    "blocks": [
      {
        "type": "heading",
        "text": "Mây Và Hoàng Hôn Trên Phố"
      },
      {
        "type": "poem",
        "text": "Chiều buông tơi tả gót chân vàng,\nGió lùa khẽ gọi bóng mây sang.\nTa đứng bên thềm ôm khoảng rộng,\nNghe hồn mây trắng dạt màng tang.\n\nSợi nắng vắt ngang qua mái ngói,\nRơi vào nỗi nhớ thuở chưa quen.\nHoàng hôn gối đầu lên ngọn núi,\nNhuộm tím cả chiều ngực ấm êm.\n\nBỗng thấy lòng mình như gió lộng,\nBay qua góc phố, vượt ngàn non.\nGom chút hương ngàn gom khói mỏng,\nHóa thành tinh tú giữa hoàng hôn."
      }
    ]
  },
  {
    "id": "bk-ngoi-truong-cua-nhung-uoc-mo",
    "slug": "ngoi-truong-cua-nhung-uoc-mo-xanh",
    "title": "Ngôi Trường Của Những Ước Mơ Xanh",
    "genre": "Thơ",
    "authorId": "u-phamhavi",
    "coverTemplate": "hong-dao",
    "coverImage": "",
    "effect": "sunbeams",
    "hearts": 29,
    "status": "published",
    "createdAt": "2026-10-14",
    "reviewNote": "",
    "synopsis": "Kìa, nắng vàng đổ xuống khoảng sân vuông,",
    "blocks": [
      {
        "type": "heading",
        "text": "Ngôi Trường Của Những Ước Mơ Xanh"
      },
      {
        "type": "poem",
        "text": "Kìa, nắng vàng đổ xuống khoảng sân vuông,\nRực rỡ sắc hoa giấy, hồng tươi như môi cười em.\nNgôi trường đứng đó, uy nghi mà gần gũi quá,\nTừng dãy nhà cao tầng, chào đón những bước chân.\n\nHàng cây xanh tỏa bóng, hòa cùng gió đại ngàn,\nMàu gạch đỏ, mái ngói vàng, điểm tô sắc màu quê hương.\nNơi đây, những đứa con của núi rừng hội tụ,\nTừ rẻo cao, bản xa, mang theo ước mơ xanh.\n\nTiếng cười rộn rã, vang vọng cả sân trường,\nTrong ánh mắt ngây thơ, rạng rỡ niềm hy vọng.\nNhững bộ quần áo dân tộc, sắc màu sặc sỡ,\nCùng nhau dệt nên, bức tranh văn hóa đa dạng.\n\nCô Hiệu trưởng Lê Ngọc Quỳnh, dịu dàng mà quyết đoán,\nNgười mẹ hiền, dìu dắt bao thế hệ học trò.\nLàm gương sáng, soi đường, truyền lửa đam mê,\nGiáo dục bằng tình yêu, bằng cả trái tim mình.\n\nSát cánh cùng các em, trên con đường chinh phục tri thức,\nXây dựng một tương lai rạng rỡ cho quê hương.\nTrường PTDTNT THPT Lào Cai, niềm tự hào của chúng tôi,\nMột mái nhà chung, ấm áp tình thầy trò.\n\nNơi nuôi dưỡng những tài năng, những ước mơ bay cao,\nSẵn sàng bước vào đời, đóng góp cho đất nước.\nMãi mãi ghi nhớ, những kỷ niệm đẹp đẽ nơi đây,\nTrường tôi thật tuyệt vời, một điểm sáng giữa núi rừng."
      }
    ]
  },
  {
    "id": "bk-nguoi-mang-nui-xuong-pho",
    "slug": "nguoi-mang-nui-xuong-pho",
    "title": "Người mang núi xuống phố",
    "genre": "Truyện ngắn",
    "synopsis": "Sáng sớm, mây còn nằm ngủ vắt ngang sườn núi Fansipan, phủ lên bản nhỏ một màu trắng mềm như tấm chăn lớn của trời. Gió từ những triền đồi cao xô vào mái nhà gỗ cũ, làm…",
    "coverTemplate": "phuong-do",
    "coverImage": "",
    "effect": "fireflies",
    "hearts": 63,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-nguyenhoangtu",
    "createdAt": "2026-10-13",
    "blocks": [
      {
        "type": "heading",
        "text": "Người mang núi xuống phố"
      },
      {
        "type": "dropcap",
        "text": "Sáng sớm, mây còn nằm ngủ vắt ngang sườn núi Fansipan, phủ lên bản nhỏ một màu trắng mềm như tấm chăn lớn của trời. Gió từ những triền đồi cao xô vào mái nhà gỗ cũ, làm cửa kêu cọt kẹt. Lử - một chàng học sinh ở Sapa, ngồi trước hiên, đôi bàn tay chai sần ôm chén nước nóng, hơi nước bốc lên quyện cùng hơi sương tạo thành những vệt mờ ảo như khói nhẹ."
      },
      {
        "type": "para",
        "text": "Từ bé, cuộc sống của Lử đã gắn liền với đất và nương. Cha mẹ quanh năm gùi củi, làm rẫy, mỗi mùa mưa bão lại đứng trước nguy cơ mất trắng. Cái nghèo ở vùng cao thật dai dẳng, bám vào từng tảng đá, từng bậc ruộng, từng mái nhà cũ. Nhưng trong đôi mắt cha mẹ, Lử luôn thấy có thứ gì đó sáng lên - một niềm hy vọng nhỏ bé nhưng bền bỉ. Ngày Lử nhận giấy báo trúng tuyển đại học, bản nhỏ như rộn lên. Trẻ con chạy quanh, người lớn chúc tụng. Cha Lử uống vài chén rượu ngô rồi lặng lẽ nhìn con trai như nhìn một con đường mới mở ra giữa núi. Còn mẹ ôm lấy Lử, tay run, giọng nghèn nghẹn:"
      },
      {
        "type": "para",
        "text": "- Con cố lên nhé… Đừng để làm cha mẹ buồn. Con là hy vọng của cả làng mình đó!"
      },
      {
        "type": "para",
        "text": "Hôm ấy, gió thổi mạnh. Lá rơi nhiều. Lử cảm giác như cả núi rừng đang tiễn mình bước vào con đường mới. Thành phố Lào Cai rộng lớn đến mức Lử thấy mình như hạt cát bị gió cuốn. Không còn tiếng suối, không còn mùi củi đốt, không còn bầy gà chạy ngoài sân. Thay vào đó là xe cộ, là bụi, là những tòa nhà cao ngất."
      },
      {
        "type": "para",
        "text": "Phòng trọ của Lử chỉ rộng bằng cái bếp ở nhà. Mùa nồm, tường ướt như sương đọng. Mùa nóng, gió chẳng chịu vào. Lử vừa học vừa làm thêm - phục vụ quán ăn, giao hàng, rửa bát. Ngày dài lê thê, đêm thì lạnh và cô độc. Nhiều hôm, ăn mì tôm xong Lử nằm xuống giường mà cứ thấy mắt cay. Có lần, Lử đứng trước cửa sổ nhìn những ánh đèn chạy thành dòng dưới phố, rồi bấm điện thoại nhắn định gửi cho mẹ: “Con mệt quá, con muốn về.” Nhưng cuối cùng cậu không gửi mà xóa đi. Bởi ở đâu đó trong tim, Lử nghe tiếng của cha: “Đi đi con. Cái nghèo không giữ được chân người quyết tâm.”"
      },
      {
        "type": "para",
        "text": "Một buổi chiều đầu hạ, Lử đến câu lạc bộ sinh viên. Anh đến muộn vì vừa giao hàng dưới mưa. Chiếc áo khoác ướt dính, mặt mũi lấm lem. Lử ngại ngùng ngồi cuối, không nói gì. Rồi có người đặt trước mặt anh một tờ khăn giấy. Tiếng nói nhẹ như lá rừng chạm vào nhau:"
      },
      {
        "type": "para",
        "text": "Lau đi kẻo lạnh."
      },
      {
        "type": "para",
        "text": "Lử ngẩng lên. Là Mẩy. Cô gái vùng cao giống cậu nhưng khác khoa, đôi mắt đen trong, mái tóc dài, nụ cười hiền như nắng cuối thu. Cô nhận ra Lử vì cũng… từng vất vả như thế."
      },
      {
        "type": "para",
        "text": "Họ nói chuyện. Chỉ vậy thôi, mà tưởng như biết nhau từ lâu. Mẩy kể: Nhà cô nghèo hơn cả nhà Lử. Mẹ mất sớm. Cô từng bỏ học ba lần vì không đủ tiền trọ. Nhưng rồi mỗi lần định về, bà ngoại lại nắm tay mà bảo: “Cháu học đi, để đời cháu không khổ như đời mẹ.”"
      },
      {
        "type": "para",
        "text": "Câu chuyện của Mẩy làm ngực Lử như thắt lại. Lần đầu tiên kể từ khi rời bản, Lử thấy có người hiểu nỗi mệt của mình đến thế. Từ đó, Mẩy trở thành bạn đồng hành của Lử. Họ cùng nhau đi làm thêm, cùng ôn bài trong thư viện đến khuya, cùng chia đôi những hộp cơm rẻ nhất. Có hôm trời mưa lớn, hai người đứng dưới mái hiên xiêu vẹo, cười với nhau như thể đang thách thức cả bầu trời."
      },
      {
        "type": "para",
        "text": "- Mệt… cũng phải cố chứ! - Mẩy nói."
      },
      {
        "type": "para",
        "text": "- Ừ! Không từ bỏ! - Lử đáp."
      },
      {
        "type": "para",
        "text": "Chính những câu nói tưởng chừng đơn giản ấy đã gieo trong tim Lử một điều gì đó. Một chút ấm. Một chút hy vọng. Một chiều cuối tuần, Lử nhận được gùi nông sản mẹ gửi xuống: mận đỏ, khoai tím, vài bẹ cải mèo, ít mộc nhĩ khô. Mẩy nhìn rồi thốt lên:"
      },
      {
        "type": "para",
        "text": "- Ôi, đặc sản núi của tụi mình mà!"
      },
      {
        "type": "para",
        "text": "Cô ngẫm một lúc:"
      },
      {
        "type": "para",
        "text": "- Anh Lử này… sao mình không bán những thứ này nhỉ?"
      },
      {
        "type": "para",
        "text": "Lử tròn mắt."
      },
      {
        "type": "para",
        "text": "- Ai mua đâu?"
      },
      {
        "type": "para",
        "text": "- Người thành phố thiếu gì thiếu gì người thích đồ sạch. Quan trọng là mình kể được câu chuyện của núi rừng!"
      },
      {
        "type": "para",
        "text": "Câu nói đó đã tạo cho Lử một động lực vô hình. Anh tạo một trang bán nông sản. Những ngày đầu, chẳng ai để ý. Đơn lèo tèo vài người, có khi còn bị khách mắng vì ship lâu. Có hôm mệt quá, Lử ngủ quên, làm hỏng đơn hàng. Anh ngồi nhìn những củ khoai bị dập mà tưởng như nhìn thấy cả tương lai sụp xuống. Lử định bỏ cuộc. Nhưng Mẩy lại đến, cầm tay anh, giọng nhỏ mà kiên quyết:"
      },
      {
        "type": "para",
        "text": "- Hạt giống phải nằm trong bóng tối trước khi lên khỏi mặt đất. Anh cũng vậy! Đừng dừng lại khi chưa nở hoa!"
      },
      {
        "type": "para",
        "text": "Lử ngẩng lên, thấy mắt Mẩy ươn ướt dưới ánh đèn. Và anh hiểu mình không thể bỏ giữa đường."
      },
      {
        "type": "para",
        "text": "Lử chuyển hướng: thay vì chỉ đăng bán sản phẩm, anh kể câu chuyện của từng thửa nương, từng người nông dân, cuộc sống từng loại thực phẩm. Clip những buổi sớm mờ sương, những đứa trẻ chân đất chạy trên ruộng bậc thang, những bàn tay mẹ xếp rau trong gian bếp gỗ… dần lan ra. Những người thành phố cảm nhận được sự chân thật trong từng hình ảnh. Họ bắt đầu mua ủng hộ nhiều hơn, rồi giới thiệu cho bạn bè. Đơn hàng tăng dần. Bà con trong bản bắt đầu gửi nông sản cho Lử nhiều hơn. Anh còn được họ gọi là “thằng Lử bán núi xuống phố”. Lử chỉ cười. Trong lòng anh, một niềm vui lặng lẽ cứ lớn dần - như thể cuối cùng anh đã tìm thấy con đường của mình."
      },
      {
        "type": "para",
        "text": "Giữa những ngày tỏa sáng nhất của mình, Lử cảm nhận có điều gì đó lạ mà bản thân không biết đó là gì? Mẹ cậu ít gọi hơn, thường chỉ nhắn vội:"
      },
      {
        "type": "para",
        "text": "- Mẹ bận tí… lát gọi con."
      },
      {
        "type": "para",
        "text": "Có lần, nghe giọng cha qua điện thoại ngày càng khô và đứt quãng, có lần ho dài đến mức Lử phải dừng tay lại để lắng nghe. Anh thoáng lo, nhưng mẹ bảo chỉ là cảm lạnh. Lử tin vậy. Một buổi chiều, đang gói hàng, điện thoại rung liên tục. Lử giật mình. Là mẹ. Giọng bà run như lá trước gió:"
      },
      {
        "type": "para",
        "text": "- Con ơi… bố con nặng rồi… thở không ra hơi… mẹ đang đưa xuống viện… mà… tiền thuốc thì… mẹ lo lắm…"
      },
      {
        "type": "para",
        "text": "Chỉ nghe đến đó, Lử thấy chân mình như khụy xuống. Anh ngồi bệt xuống nền phòng trọ lạnh ngắt, tay ôm trán. Đơn hàng vẫn nằm ngổn ngang trên bàn. Mùi cải mèo thơm mát bỗng trở nên đắng nghẹn. Anh đứng trước ngã ba khắc nghiệt nhất đời mình: Về quê phụ cha? Hay ở lại học, mặc cho gia đình tự xoay xở?"
      },
      {
        "type": "para",
        "text": "Đêm đó là đêm dài nhất đời Lử. Mưa đập vào mái tôn như tiếng nấc. Mẩy đứng ở ngoài cầm hộp cơm nghe thấy toàn bộ cuộc gọi của Lử. Cô im lặng bước vào căn phòng trọ nhỏ, nhìn thấy Lử ngồi ôm đầu. Cô không nói gì, chỉ ngồi cạnh rất lâu. Rồi thì thầm:"
      },
      {
        "type": "para",
        "text": "- Nếu anh về bây giờ… niềm tin của cha mẹ anh sẽ gãy mất."
      },
      {
        "type": "para",
        "text": "Lử nấc:"
      },
      {
        "type": "para",
        "text": "- Nhưng anh sợ…"
      },
      {
        "type": "para",
        "text": "- Anh sợ vì anh thương họ. Nhưng chính vì thương, anh càng phải đứng vững."
      },
      {
        "type": "para",
        "text": "Ánh mắt Mẩy lúc ấy giống như ánh sáng nhỏ trong đêm bão. Nó không lớn, nhưng đủ để Lử nhìn thấy đường. Lử làm thêm nhiều hơn, cải thiện chất lượng nông sản, mở rộng cộng tác với bản mình. Cũng nhờ vậy, dự án nhỏ trở nên vững vàng. Một doanh nghiệp sạch ở thành phố đề nghị hợp tác lâu dài. Bản của Lử cũng lần đầu có nguồn thu ổn định ngoài mùa vụ. Cha anh khỏi dần. Mẹ anh cười nhiều hơn. Lử thì chẳng biết đã bao nhiêu lần rơi nước mắt - vì mừng, vì biết mình đã đi đúng đường."
      },
      {
        "type": "para",
        "text": "Ngày tốt nghiệp, Lử đứng trên sân khấu, mặc chiếc áo cử nhân hơi rộng, bên dưới là đôi giày đã theo anh qua biết bao đêm sóng gió. Mẩy ngồi dưới, tay ôm bó mận đỏ - thứ quả mà lần đầu họ chia nhau trong căn phòng trọ bé nhỏ. Gió nhẹ thổi qua ô cửa hội trường. Lử cất tiếng, giọng run mà ấm:"
      },
      {
        "type": "para",
        "text": "- Tôi sinh ra ở nơi có mây quấn chân người đi, có đất ôm lấy những bàn tay lam lũ. Tôi từng nghĩ mình không thể đi xa. Nhưng mỗi lần tưởng gục ngã… luôn có người kéo tôi dậy."
      },
      {
        "type": "para",
        "text": "Lử nhìn xuống hàng ghế, nơi Mẩy đang lặng lẽ lau nước mắt."
      },
      {
        "type": "para",
        "text": "- Nhờ họ, tôi học được rằng: không từ bỏ không phải là mạnh mẽ. Không từ bỏ là vì có người tin mình."
      },
      {
        "type": "para",
        "text": "Cả khán phòng vỗ tay. Cha mẹ Lử đứng ở cuối dãy ghế, bàn tay nắm chặt nhau. Mẹ khóc. Cha cũng cúi đầu, mắt đỏ hoe. Sau tốt nghiệp, nông sản của bản được đưa vào chuỗi bán hàng sạch. Người ta không còn gọi anh là “thằng Lử bán núi xuống phố” nữa. Mà là “người đem núi đi xa”. Nhưng Lử chỉ cười, bảo:"
      },
      {
        "type": "para",
        "text": "- Con chỉ gom lại tình thương của làng mình, mang xuống nơi thành thị cho người ta thấy thôi."
      },
      {
        "type": "para",
        "text": "Lử mở quỹ học bổng giúp học sinh nghèo vùng cao. Những đứa trẻ từng giống anh giờ được cầm trên tay cuốn vở mới, đôi chân chạy tung tăng giữa sân trường mà không sợ thiếu thốn. Một buổi chiều, Lử trở lại làng trong sương trắng. Nơi con suối cũ, Mẩy đứng chờ, gió thổi tung mái tóc dài. Lử bước đến, im lặng nhìn cô rất lâu như để bù cho những năm tháng chỉ biết chạy theo cuộc sống."
      },
      {
        "type": "para",
        "text": "- Cảm ơn em. - Lử nói nhẹ."
      },
      {
        "type": "para",
        "text": "- Vì điều gì?"
      },
      {
        "type": "para",
        "text": "- Vì đã không bỏ anh lúc anh rơi xuống vực sâu, vì đã cứu lấy anh ra khỏi bóng tối của cuộc sống!"
      },
      {
        "type": "para",
        "text": "Mẩy mỉm cười, nụ cười hiền như ánh nắng cuối ngày:"
      },
      {
        "type": "para",
        "text": "- Lử này… ai đi qua bóng tối mà không cần một bàn tay đâu."
      },
      {
        "type": "para",
        "text": "Lử nắm tay Mẩy. Tay cô ấm. Tay anh cũng ấm. Như hai mảnh của một hành trình cuối cùng đã tìm thấy nhau. Gió chiều thổi qua những bậc ruộng, khiến cả làng như hóa thành biển lúa óng vàng trong gió. Mây từ đỉnh Hoàng Liên trườn xuống ôm lấy hai người. Lử ngước nhìn bầu trời, khe khẽ nói - như nói với chính mình, với núi rừng, với cả những năm tháng đã qua:"
      },
      {
        "type": "para",
        "text": "- Cảm ơn vì ngày đó… mình đã không từ bỏ."
      }
    ]
  },
  {
    "id": "bk-suong-tren-nui",
    "slug": "suong-tren-nui",
    "title": "Sương trên núi",
    "genre": "Truyện ngắn",
    "synopsis": "Sáng sớm ở Bắc Hà, sương giăng trắng như sữa phủ lên những mái nhà trình tường vàng cam. Tiếng gà gáy vọng từ chân núi, hòa vào tiếng vó ngựa lốc cốc trên con đường đá. An…",
    "coverTemplate": "xanh-ngoc",
    "coverImage": "",
    "effect": "birds",
    "hearts": 82,
    "votes": 0,
    "status": "published",
    "reviewNote": "Tác phẩm dự thi cuộc thi “Lào Cai - Vươn tới tương lai” — Trường PT Dân tộc Nội trú THPT Lào Cai.",
    "authorId": "u-trangthipa",
    "createdAt": "2026-10-11",
    "blocks": [
      {
        "type": "heading",
        "text": "Sương trên núi"
      },
      {
        "type": "dropcap",
        "text": "Sáng sớm ở Bắc Hà, sương giăng trắng như sữa phủ lên những mái nhà trình tường vàng cam. Tiếng gà gáy vọng từ chân núi, hòa vào tiếng vó ngựa lốc cốc trên con đường đá. An – cậu học sinh lơp chín, khoác chiếc áo ấm, đeo vội chiếc balo nhỏ rồi bước nhanh đến chợ phiên. Hôm nay An được thầy giao nhiệm vụ thu thập tư liệu cho bài dự án: “Lào Cai – Vươn tới tương lai”. An rất thích nhiệm vụ này. Cậu sinh ra ở Bắc Hà, nơi có những đồi mận Tam Hoa nở trắng trời mỗi độ tháng ba. Với An, cậu nhận rõ được quê hươg mình đẹp là vậy, nhưng đang phải đối diện với nhiều đổi thay: Nhiều người trẻ rời bản xuống phố, người lớn đi làm ăn xa, ruộng nương bỏ hoang… Và An mang một nỗi lo lắng về tương lai quê hương đất nước, nhiều lần tự hỏi mình rằng: rồi Lào Cai sẽ đi đâu vè đâu trong thời đã xã hội bùng nổ phát triển?"
      },
      {
        "type": "para",
        "text": "Chợ phiên hôm đó nhộn nhịp hơn thường ngày. Mùi thắng cố, mùi quế khô, mùi thảo quả,… tất cả hòa quyện vào nhau tạo nên một hương vị rất đặc trưng của người miền núi cao. Người đồng bào Tày mang những bó rau rừng tươi xanh đến bán. Còn người Nùng dắt theo vài chú ngựa nhỏ để trao đổi với khách. Mọi thứ cứ thế diện ra một cách nhộn nhịp, vui vẻ. An đang ghi chép thì gặp ông Páo – người đã gắn bó với nghề trồng mận hơn ba mươi năm. Ông quàng chiếc khăn chàm cũ, đôi mắt hiền và sâu như biết nhiều hơn những gì ông kể."
      },
      {
        "type": "para",
        "text": "- Ông ơi, theo ông thì Lào Cai mình sẽ làm gì để phát triển hơn ạ? – An hỏi"
      },
      {
        "type": "para",
        "text": "- Phát triển á? Dễ mà cũng khó. Đất mình giàu, người mình cũng giỏi. Nhưng muốn vươn xa, phải biết gữ những gì là của mình."
      },
      {
        "type": "para",
        "text": "- Giữ… tức là giữ bản sắc ạ?"
      },
      {
        "type": "para",
        "text": "- Ừ. Giữ rừng, giữ suối, giữ nghề truyền thống. Người trẻ như cháu phải học cái mới nhưng đừng quên cái cũ. Hai thứ đó mà kết hợp được, Lào Cai chắc chắn sẽ không thua ai!"
      },
      {
        "type": "para",
        "text": "Những lời ấy khiến An suy nghĩ mãi. Buổi chiều An theo mẹ lên đồi mận cũ. Mẹ An đang thử mô hình trồng mận theo hướng hưu cơ để bán cho khách du lịch."
      },
      {
        "type": "para",
        "text": "- Cuộc sống bây giờ khác rồi! – Mẹ An nói khi đang tưới nước cho gốc cây mận non."
      },
      {
        "type": "para",
        "text": "- Nông sản muốn bán được phải sạch, phải đẹp, phải có thương hiệu. Lào Cai muốn phát triển thì Lào Cai phải biết cách làm nông mới, biết ứng dụng công nghệ cao vào trồng trọt."
      },
      {
        "type": "para",
        "text": "An nhìn những giọt nước long lanh đọng trên lá mận, lòng bỗng thấy rõ ràng hơn. Ông Páo nói đúng và mẹ cũng nói đúng. Lào Cai phải giữ những gì của núi rừng nhưng cũng phải thao đuổi kịp thời đại."
      },
      {
        "type": "para",
        "text": "Chiều muộn, bóng hoàng hôn đỏ rực bao trùm cả một vùng trời, An đứng trên đỉnh đồi ngắm nhìn thị trến Bắc Hà bỗng lòng nổi lên những cảm xúc khó tả. Những mái nhà mới, những con đường bê tông nối dài vào bản, tiếng trẻ con vang rộn chơi đùa dưới sân trường. Tất cả như đang hòa vào nhau tạo thành một bức tranh vừa hiện đại, vừa thân thuộc."
      },
      {
        "type": "para",
        "text": "Ngày thuyết trình dự án, lớp học đầy tiếng xì xào hồi hộp. Khi đến lượt mình, An mang lên bục giảng một mô hình nhỏ: một “bản làng tương lai”, có những ngôi nhà truyền thống, có khu trồng mận hữu cơ, có tuyến đường du lịch đi bộ dẫn khách khám phá văn hóa địa phương, có cả góc công nghệ giúp bà con bán sản phẩm online."
      },
      {
        "type": "para",
        "text": "An nói chậm rãi nhưng chắn chắn:"
      },
      {
        "type": "para",
        "text": "- Tớ tin rằng Lào Cai có thể vương tới tương lai nết biết kết hợp giữa truyền thống và hiện đại. Không đánh mất bản sắc, nhưng cũng không ngại cái mới. Và từ những điều nhỏ như bảo vệ rừng, giũ sạch suối, dến những điều lớn như du lịch thông minh, nông nghiệp công nghệ cao… Tất cả đều là những bước chân cho con người đi tới ngày mai."
      },
      {
        "type": "para",
        "text": "Khi kết thúc cả lớp vỗ tay rào rào. Thầy chủ nhiệm mỉm cười đầy tự hào. Chiều hôm đó, An về lại đồi mận, sương đang tan dần, từng vệt nắng xuyên qua lớp mây dày chiếu lân những gốc mận non. Cậu hít một hơi thật sâu, lòng nhẹ như mây trôi."
      },
      {
        "type": "para",
        "text": "An khẽ nói, như muốn gửi lời cho chính mình của tương lai."
      },
      {
        "type": "para",
        "text": "- Mình sẽ sống và lớn lên cùng mảnh đất Lào Cai này. Sẽ có gắng để nơi này đẹp hơn, tốt hơn và vươn xa hơn nữa."
      },
      {
        "type": "para",
        "text": "Cũng trong khoảnh khắc ấy An thấy rõ con đường trước mắt – con đường của những người trẻ dám mơ ước dám làm, dám sống và dám gìn giữ quê hương. Lào Cai – mảnh đất của sương mờ và nắng mới, đang bước đi từng ngày để vươn tới một tương lai rực sáng."
      }
    ]
  },
  {
    "id": "bk-dong-song-khong-chay-nguoc",
    "slug": "dong-song-khong-chay-nguoc",
    "title": "Dòng Sông Không Chảy Ngược",
    "genre": "Truyện ngắn",
    "authorId": "u-luanhduc",
    "coverTemplate": "kem-nang",
    "coverImage": "",
    "effect": "fireflies",
    "hearts": 86,
    "status": "published",
    "createdAt": "2026-10-10",
    "reviewNote": "",
    "synopsis": "Làng tôi nằm ven sông Đáy, nơi những bãi bồi quanh năm ngập tràn màu xanh của ngô và chuối. Dạo ấy, ông Nội tôi đã ngoài bảy mươi nhưng ngày nào cũng ngồi bên hiên nhà, cẩn thận lau chùi từng chiếc cối…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Làng tôi nằm ven sông Đáy, nơi những bãi bồi quanh năm ngập tràn màu xanh của ngô và chuối. Dạo ấy, ông Nội tôi đã ngoài bảy mươi nhưng ngày nào cũng ngồi bên hiên nhà, cẩn thận lau chùi từng chiếc cối xay đá cũ kỹ chất đầy ngoài sân. Mẹ tôi vẫn thường cằn nhằn vì lũ cối đá chiếm hết khoảng sân phơi lúa, nhưng ông chỉ cười nhẹ, ánh mắt xa xăm nhìn ra dòng sông trước nhà."
      },
      {
        "type": "para",
        "text": "Chiều nay, trời đổ mưa rào đột ngột. Tôi phụ ông che bạt cho dãy cối đá thì bất ngờ thấy ông nâng niu một chiếc cối nhỏ, bị vỡ một góc ở phần đế. Ông vuốt nhẹ lên bề mặt đá nhẵn thín rồi thì thầm: “Cái này là của cụ cố để lại, ngày xưa cả làng này chung nhau xay bột làm bánh ngày Tết đấy cháu ạ.”"
      },
      {
        "type": "para",
        "text": "Tôi nhìn chiếc cối đá sứt mẹo, xám xịt dưới làn mưa. Mấy cái đồ đá thô kệch này thì có gì mà quý giá đến thế? Bây giờ người ta dùng máy xay điện bấm nút một cái là xong, ai còn tốn sức ngồi quay từng vòng cối nặng trịch này nữa. Tôi lén nhìn nét mặt ông, chợt thấy những nếp nhăn trên trán ông như xô lại, đượm một nỗi buồn sâu thẳm."
      },
      {
        "type": "para",
        "text": "Đúng lúc đó, anh Bằng – con trai bác Cả, vừa từ thành phố trở về sau hơn năm năm đi làm xa. Anh bước vào cổng, trên tay xách chiếc vali sang trọng nhưng khuôn mặt lại thấm đượm vẻ mệt mỏi, gầy guộc. Anh chào ông và bố mẹ tôi rồi ngồi xuống ghế nhựa ngay ngoài hiên, mắt đăm đăm nhìn dãy cối đá dưới mưa."
      },
      {
        "type": "para",
        "text": "Anh Bằng kéo tay áo, chỉ vào vết sẹo nhỏ trên cổ tay rồi khẽ nói với ông: – Ông còn nhớ vết sẹo này không? Năm mười tuổi, con đòi quay thử cái cối đá này rồi bị kẹp tay. Hôm đó ông đã mắng con một trận lôi đình."
      },
      {
        "type": "para",
        "text": "Ông Nội mỉm cười, giọng trầm xuống: – Mắng là vì sợ anh hỏng tay, chứ cái cối đá này mòn thì thay được, chứ bàn tay con người xây dựng tương lai thì hỏng sao được. Dạo này làm ăn trên đó vất vả lắm phải không?"
      },
      {
        "type": "para",
        "text": "Anh Bằng lặng người. Anh cúi đầu, bàn tay run run chạm vào chiếc cối đá bị vỡ góc. Anh thú nhận rằng công ty riêng trên thành phố vừa phá sản, anh trắng tay và trở về vì không còn nơi nào để đi. Anh sợ làm gia đình thất vọng, sợ những ánh nhìn soi mói của họ hàng."
      },
      {
        "type": "para",
        "text": "Ông Nội không thở dài, cũng không trách móc. Ông đứng dậy, nắm lấy bàn tay gầy gộc của anh Bằng, đặt vào tay quay của chiếc cối đá cũ: – Con nhìn xem, chiếc cối đá này muốn xay ra dòng bột mịn thì phải chịu lực ép rất nặng từ hai phiến đá thô ráp. Cuộc đời con người cũng vậy. Dòng sông trước nhà có thể chảy xiết, nhưng phiến đá chân cối thì bao năm vẫn ở lại đây. Ngã ở đâu thì đứng lên ở đó, nhà mình còn đất, còn người, sợ gì không làm lại được?"
      },
      {
        "type": "para",
        "text": "Mưa tạnh hẳn, ánh nắng chiều hắt qua kẽ lá chiếu lên chiếc cối đá xám bỗng ửng lên màu vàng ấm áp. Anh Bằng nhìn ông rồi gật đầu thật mạnh, ánh mắt như trút bỏ được tảng đá nặng nề bấy lâu nay."
      }
    ]
  },
  {
    "id": "bk-duoi-vom-troi-nam-17",
    "slug": "duoi-vom-troi-nam-17",
    "title": "Dưới vòm trời năm 17",
    "genre": "Truyện ngắn",
    "authorId": "u-giangthikhanhly",
    "coverTemplate": "xanh-ngoc",
    "coverImage": "",
    "effect": "petals",
    "hearts": 58,
    "status": "published",
    "createdAt": "2026-10-10",
    "reviewNote": "",
    "synopsis": "_____________________________________ Nắng thu ấm áp, dịu nhẹ , ánh vàng lên đôi vai mỏng manh của thiếu nữ , chiếu sáng ánh mắt tràn đầy nhựa sống của thiếu nam tuổi 17. Gió đầu thu liu diu làm bay vài…",
    "blocks": [
      {
        "type": "stage",
        "text": "* * *"
      },
      {
        "type": "dropcap",
        "text": "Nắng thu ấm áp, dịu nhẹ , ánh vàng lên đôi vai mỏng manh của thiếu nữ , chiếu sáng ánh mắt tràn đầy nhựa sống của thiếu nam tuổi 17. Gió đầu thu liu diu làm bay vài lọn tóc của các cô gái đang tung tăng cười đùa dưới tán cây bàng, vương vào trong đó một mùi hương thoang thoảng đậm sắc tươi tắn của tuổi học trò. Năm 17 tuổi của tôi cũng vậy, thật đẹp ! Ở đó đọng lại biết bao kỉ niệm đẹp của tôi trên hàng ghế học sinh và cũng mang theo bao tiếc nuối mà tôi còn bỏ ngỏ."
      },
      {
        "type": "para",
        "text": "Từ ngày vào trường nội trú, tôi dần quen với cảm giác xa nhà. Ở đây, một ngày của tôi bắt đầu bằng tiếng nhạc báo thức rộn ràng, hối thúc bước chân của mỗi học sinh, kéo các bạn từ chiếc giường êm ái xuống sân tập thể dục để khởi động cho một ngày mới tràn đầy năng lượng lúc sáu giờ sáng và kết thúc khi những dãy đèn hành lang lần lượt tắt, tiếng kẻng báo đã đến giờ thư giãn sau một ngày hoạt động hết mình. Giữa hai khoảng thời gian ấy là những tiết học chính khóa, giờ tự học trên lớp, những bữa cơm tập thể và những buổi tối cùng bạn bè ngồi nói chuyện phiếm trên trời dưới biển những vấn đề thường được cái bạn học sinh yêu thích và quan tâm đến."
      },
      {
        "type": "para",
        "text": "Ban đầu, tôi chưa thích nghi được với cuộc sống này lắm. Tôi nhớ căn phòng nhỏ ở nhà, nhớ tiếng mẹ gọi mỗi sáng và cả những bữa cơm mà chẳng cần nhìn đồng hồ cũng biết đến giờ. Nhưng rồi mọi thứ cũng trở thành quen thuộc- trở thành một phần kí ức đẹp đẽ của những năm tháng cấp 3 tràn đầy ưu tư của tôi."
      },
      {
        "type": "para",
        "text": "Tôi vốn khá hòa đồng. Dù trong lớp hay ở phòng, tôi vẫn thường xuyên trò chuyện, đùa vui cùng mọi người. Duy chỉ có Dũng là khác. Dù đã học cùng nhau hết năm lớp 10 nhưng giữa tôi và cậu ấy vẫn có một khoảng cách nhỏ vô hình mà cả hai chưa từng nghĩ đến chuyện bước qua."
      },
      {
        "type": "para",
        "text": "Dũng học cùng lớp với tôi, chỗ ngồi của cậu ấy ở cuối dãy phía trong cùng của lớp học, trong lớp cậu ấy là người khá ít nói và thường chỉ lên tiếng khi giáo viên hỏi bài. Hai đứa học chung đã hơn một năm nhưng ngoài những câu chào hỏi bình thường, chúng tôi chẳng nói với nhau được bao nhiêu. Tôi từng nghĩ Dũng là kiểu người có thể sống một mình mà chẳng cần đến ai. Cho đến một buổi chiều tháng mười."
      },
      {
        "type": "para",
        "text": "Hôm ấy, từ sáng trời đã âm u. Những đám mây xám xịt kéo thấp xuống mái trường. Trong giờ học cuối cùng, tiếng mưa bắt đầu lộp bộp trên mái tôn rồi nhanh chóng trở nên nặng hạt. Tôi nhìn qua cửa sổ và chợt nhớ đến mẩu chuyện mau sáng các bạn cùng phòng các bạn đã nhắc nhở nhau nhớ phải mang ô đi học vì có khả năng về trưa trời sẽ đổ mưa: Châu – Trưởng phòng tôi : “Trời dạo này hay mưa, nhớ xíu đi học cầm theo ô nhé.” Tôi đã gật đầu rất chắc chắn. Nhưng đến khi tôi nhớ ra thì chiếc ô lại đang nằm gọn trên chiếc vali trong phòng, ban sáng tiện tay tôi đã để đó. Khi tiếng trống tan học vang lên, cả lớp nhanh chóng trở nên ồn ào. Mọi người lần lượt bắt cặp với nhau mở ô chạy về khu kí túc. Tôi đứng trước thềm cửa tầng 1, nhìn sân trường trắng xóa trong mưa. Lúc ấy, tôi vừa bực mình vừa tự trách vì sự bất cẩn của bản thân: “Đúng là nhớ gì không nhớ, lại quên đúng thứ cần nhất”. Tôi kéo quai cặp lên vai rồi thở dài. Tôi định bụng che cặp sách lên đầu rồi chạy một mạch về kí túc nhưng rồi lại do dự vì khu kí túc cách dãy lớp học một đoạn khá xa. Chạy dưới cơn mưa này chắc chắn sẽ ướt hết quần áo. Tôi đang loay hoay không biết phải làm gì thì nghe thấy một giọng nói phía sau:"
      },
      {
        "type": "para",
        "text": "– Dung chưa về à?"
      },
      {
        "type": "para",
        "text": "Tôi quay lại, nheo mắt nhìn rồi nhìn ra đó là Dũng- người bạn cùng lớp của tôi. Trên tay cậu là một chiếc ô màu xanh."
      },
      {
        "type": "para",
        "text": "– Ừ... Mình quên mang ô rồi."
      },
      {
        "type": "para",
        "text": "Tôi nói xong thì hơi ngượng. Dũng và tôi vốn không thân, tôi sợ cậu chỉ hỏi cho có rồi sẽ đi trước. Nhưng Dũng nhìn ra sân trường, sau đó hỏi:"
      },
      {
        "type": "para",
        "text": "– Phòng Dung ở khu nào?"
      },
      {
        "type": "para",
        "text": "– Khu A."
      },
      {
        "type": "para",
        "text": "– Vậy đi chung đi. Mình cũng về khu A."
      },
      {
        "type": "para",
        "text": "Tôi hơi bất ngờ. Trong vài giây, tôi đứng im, trong đầu xuất hiện một câu hỏi rất nhỏ: “Cậu ấy có thật sự muốn cho mình đi cùng không?”. Nhưng rồi tôi nhìn cơn mưa trước mặt và khẽ gật đầu."
      },
      {
        "type": "para",
        "text": "– Ừm. Cảm ơn Dũng nhé."
      },
      {
        "type": "para",
        "text": "Hai đứa bước ra khỏi thềm cửa tầng 1. Chiếc ô màu xanh không lớn lắm. Tôi cố đứng sát về phía mình để Dũng không bị ướt, nhưng chỉ đi được một đoạn, tôi đã nhận ra vai áo của cậu đang dần thấm nước. Tôi ngại ngùng nói:"
      },
      {
        "type": "para",
        "text": "–Bạn nghiêng ô về phía bạn đi. Mình né được mà."
      },
      {
        "type": "para",
        "text": "– Không sao. Mình cao hơn."
      },
      {
        "type": "para",
        "text": "Tôi bật cười trước vẻ ngây ngô đang chăm chú với chiếc ô trên tay của Dũng:"
      },
      {
        "type": "para",
        "text": "– Cao hơn mà bị ướt thì vẫn ướt thôi."
      },
      {
        "type": "para",
        "text": "Dũng cũng cười. Đó là lần đầu tiên tôi thấy cậu cười thoải mái như vậy. Con đường từ khu lớp học về khu nội trú vốn ngày nào tôi cũng đi qua, vậy mà hôm ấy lại có cảm giác khác hẳn. Chỉ với đoạn đường đó thôi mà hai đứa nói với nhau đủ thứ chuyện. Tôi biết Dũng thích đọc sách, thích bóng rổ và thường thức khuya học bài. Việc Dũng thích chơi bống rổ tôi không bất ngờ lắm vì cậu ấy có ngoại hình rất cao ráo và tương đối ưa nhìn, cậu ấy còn tham gia câu lạc bộ Bóng rổ của trường nữa, nhưng đó chỉ là tôi biết nhờ vào các tờ đăng kí câu lạc bộ trên lớp chứ tôi chưa từng được xem trực tiếp Dũng khi chơi bóng sẽ mang dáng vẻ thế nào. Tôi nghĩ chắc chắn khi ấy xung quanh cậu sẽ tràn ngập sức khí của tuổi 17, phóng khoáng giống như một cơn gió mùa hạ, không chịu sự ràng buộc, đắm mình trong những đường bóng với đam mê cháy bỏng. Minh biết tôi rất sợ những bài kiểm tra bất ngờ và thi thoảng quên mang theo đồ dùng học tập. Những chuyện dù rất nhỏ nhưng không hiểu sao tôi lại thấy vui. Tôi chợt nhận ra mình đã học cùng Minh hơn một năm mà những điều tôi biết về cậu lại quá ít ỏi. Có lẽ chúng tôi không thiếu thời gian để trở thành bạn, chỉ là trước đây chẳng ai chủ động bước đến gần ai."
      },
      {
        "type": "para",
        "text": "Khi gần đến khu A, Dũng đột nhiên dừng lại."
      },
      {
        "type": "para",
        "text": "– Dung đi thẳng về phòng nhé, mình còn có việc phải đi trước không đưa cậu về đến tận phòng được."
      },
      {
        "type": "para",
        "text": "Tôi rất lấy làm cảm kích khi Dũng chủ động cho tôi đi cùng ô, rồi tôi lại nhìn sang bên vai bị ướt phân nửa của cậu ấy vì ban nãy đã nhường quá nửa ô để tôi không bị ướt, trong tôi dấy lên một cảm giác áy náy. Tôi chưa kịp nói lời cảm ơn với Dũng thì cậu ấy đã quay người chạy vèo lên cầu thang tầng trên. Tôi vẫn đứng ở đó nhìn theo sải chân dài của cậu. Không hiểu sao lúc ấy tôi thấy lòng mình nặng xuống.Tôi muốn gọi Dũng lại nhưng cuối cùng chỉ đứng đó, nắm chặt chiếc ô mà Dũng đưa cho tôi dặn tôi chiều có mưa thì nhớ cầm đi học. Tôi thầm nghĩ trong bụng : “Chiều nay đi học cậu ấy cũng có thể bị ướt mà...”"
      },
      {
        "type": "para",
        "text": "Tối hôm đó, tôi đặt chiếc ô màu xanh ngay cạnh bàn học. Tôi tự nhủ đợi hết tiết tự học tôi sẽ cảm ơn Dũng và trả lại cho cậu ấy chiếc ô. Nhưng cho đến sáng hôm sau, chỗ ngồi cuối lớp vẫn trống không. Các bạn cùng phòng Dũng bước vào và đặt đơn xin nghỉ ốm của Dũng lên bàn học nói Dũng bị sốt vì hôm qua dầm mưa. Tôi ngồi im. Cả tiết học hôm ấy, tôi gần như không tập trung được. Những dòng chữ trên bảng cứ trôi qua trước mắt. Tôi liên tục nghĩ đến hình ảnh Dũng vì để mình không dính mưa mà hi sinh bản thân để cho mình bị ướt mưa. Nếu hôm qua tôi phản ứng nhanh hơn chút, không nhận chiếc ô thì có lẽ cậu đã không bị ướt. Tôi thấy áy náy trong lòng. Tan học, tôi mang theo vỉ sữa và gói bánh đến phòng của Dũng. Đây là lần đầu tiên tôi chủ động đến thăm một người bạn cùng lớp. Khi Dũng nhìn thấy tôi, cậu có vẻ bất ngờ."
      },
      {
        "type": "para",
        "text": "– Dung đến làm gì vậy?"
      },
      {
        "type": "para",
        "text": "Tôi đặt túi đồ xuống cạnh giường"
      },
      {
        "type": "para",
        "text": "– Đến thăm bệnh nhân. Với lại trả ô cho bạn."
      },
      {
        "type": "para",
        "text": "Dũng nhìn chiếc ô màu xanh rồi cười."
      },
      {
        "type": "para",
        "text": "– Dung cứ giữ đi."
      },
      {
        "type": "para",
        "text": "– Không được! Ô của bạn mà."
      },
      {
        "type": "para",
        "text": "Tôi ngồi xuống mép giường. Căn phòng yên tĩnh hơn phòng tôi rất nhiều. Ngoài cửa sổ, những giọt mưa hắt vào hành lang vẫn còn đọng lại trên hành lang ẩm ướt. Một lúc sau, tôi hỏi:"
      },
      {
        "type": "para",
        "text": "– Hôm qua sao Dũng lại đưa ô cho tớ?"
      },
      {
        "type": "para",
        "text": "Dũng im lặng vài giây rồi trả lời:"
      },
      {
        "type": "para",
        "text": "– Vì mình thấy Dung đứng một mình."
      },
      {
        "type": "para",
        "text": "Câu trả lời đơn giản đến mức tôi chẳng biết phải nói gì. Tôi cúi đầu."
      },
      {
        "type": "para",
        "text": "– Cảm ơn Dũng."
      },
      {
        "type": "para",
        "text": "Dũng cười:"
      },
      {
        "type": "para",
        "text": "– Có gì đâu. Bạn bè mà."
      },
      {
        "type": "para",
        "text": "Hai chữ ấy khiến tôi im lặng rất lâu “bạn bè mà”. Tôi tự hỏi từ bao giờ chúng tôi đã trở thành bạn. Có lẽ tình bạn không bắt đầu bằng một lời tuyên bố nào cả, có khi nó chỉ bắt đầu bằng một chiếc ô được nghiêng về phía người khác trong một khoảnh khắc sau giờ tan học. Ngày hôm sau, Dũng quay lại lớp. Vừa nhìn thấy cậu bước qua cửa, tôi đã vẫy tay:"
      },
      {
        "type": "para",
        "text": "– Dũng! Lại đây ngồi với bọn mình này!"
      },
      {
        "type": "para",
        "text": "Dũng hơi ngạc nhiên rồi mỉm cười. Từ hôm đó, chúng tôi nói chuyện với nhau nhiều hơn. Trong những giờ tự học buổi tối, Dũng giúp tôi giải những bài Toán khó. Tôi thì thường để dành cho cậu một chỗ trong nhà ăn mỗi khi cậu xuống ăn sáng muộn. Chúng tôi dần trở thành những người bạn thân."
      },
      {
        "type": "para",
        "text": "Một buổi chiều cuối tuần, trời lại mưa. Tôi đứng trước cửa khu kí túc, nhìn Dũng đang loay hoay tìm thứ gì đó trong cặp. Tôi lấy chiếc ô màu xanh ra:"
      },
      {
        "type": "para",
        "text": "– Hôm nay bạn có ô chưa?"
      },
      {
        "type": "para",
        "text": "Dũng nhìn tôi rồi bật cười."
      },
      {
        "type": "para",
        "text": "– Chưa."
      },
      {
        "type": "para",
        "text": "Dung mở ô."
      },
      {
        "type": "para",
        "text": "– Vậy hôm nay đến lượt mình."
      },
      {
        "type": "para",
        "text": "Dũng cười mỉm, mừng thầm trong lòng “ Vậy là hôm nay tớ lại được đi chung ô với cậu rồi ! Hình như hôm nay cậu lại đáng yêu hơn một chút thì phải, tóc cậu ấy thật thơm, thật dễ chịu. Ước gì con đường này dài thêm một chút để tớ có để đứng chung với cậu thêm một chút, một chút thôi cũng được”. Tâm tư ấy của Dũng sẽ mãi được chôn kín trong lòng và sẽ là một phần kí ức thanh xuân đẹp đẽ nhất của cậu."
      },
      {
        "type": "para",
        "text": "Hai đứa bước ra dưới mưa. Chiếc ô vẫn nhỏ như ngày nào, nhưng lần này, tôi cố nghiêng nó về phía Dũng. Mưa vẫn rơi, sân trường vẫn vắng, những dãy phòng nội trú vẫn sáng đèn. Tôi chợt nghĩ, có lẽ điều khó khăn nhất khi sống xa nhà không phải là nhớ một căn phòng hay một bữa cơm gia đình. Mà là những ngày đầu tiên, khi mình chưa có ai để chia sẻ những chuyện rất nhỏ và tôi thật may mắn vì trong một buổi sáng sau khi tan tiết, tôi đã gặp được một người sẵn sàng đứng dưới cùng một chiếc ô với mình. Từ hôm ấy, chiếc ô màu xanh không còn đơn giản là một chiếc ô nữa. Nó nhắc tôi nhớ rằng giữa một ngôi trường rộng lớn, nơi tất cả chúng tôi đều đang học cách trưởng thành, đôi khi chỉ cần một người chịu bước lại gần, một tình bạn đã có thể bắt đầu."
      },
      {
        "type": "para",
        "text": "Tuổi 17 niên thiếu luôn mang một vẻ đẹp rất đặc biệt-vừa rực rỡ, ngập tràn hoài bão, lại vừa có chút ngông nghênh, ấm áp. Đôi lúc lại âm thầm, nhẹ nhàng và trầm ổn giống như giọt sương sớm, chưa vướng bận những âu lo trưởng thành."
      }
    ]
  },
  {
    "id": "bk-khi-ngon-den-van-sang",
    "slug": "khi-ngon-den-van-sang",
    "title": "Khi Ngọn Đèn Vẫn Sáng",
    "genre": "Truyện ngắn",
    "authorId": "u-nguyenson",
    "coverTemplate": "troi-som",
    "coverImage": "",
    "effect": "birds",
    "hearts": 100,
    "status": "published",
    "createdAt": "2026-10-08",
    "reviewNote": "",
    "synopsis": "Ở trường nội trú, những buổi tối thường trôi qua chậm hơn người ta tưởng. Sau giờ tự học, hành lang dài chỉ còn ánh đèn vàng hắt xuống nền gạch, tiếng dép của vài học sinh trực nhật và tiếng bóng rổ vọng…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Ở trường nội trú, những buổi tối thường trôi qua chậm hơn người ta tưởng. Sau giờ tự học, hành lang dài chỉ còn ánh đèn vàng hắt xuống nền gạch, tiếng dép của vài học sinh trực nhật và tiếng bóng rổ vọng mơ hồ từ sân thể dục."
      },
      {
        "type": "para",
        "text": "Sang thường thích những khoảng thời gian ấy."
      },
      {
        "type": "para",
        "text": "Sang không phải kiểu học sinh nghịch ngợm hay gây rắc rối. Cậu học khá tốt, đặc biệt là Toán, nhưng lại rất dễ chán. Một bài tập đang làm dở có thể khiến cậu nghĩ đến trận bóng chiều nay; đang đọc sách, cậu có thể tháo chiếc bút bi ra rồi loay hoay lắp lại; đang chuẩn bị học, cậu lại thấy việc gấp một mẩu giấy thành hình tam giác thú vị hơn hẳn. Cậu luôn có đủ thứ để làm, miễn là không phải làm việc mình đang định làm."
      },
      {
        "type": "para",
        "text": "Liên thì khác. Là lớp trưởng, cô lúc nào cũng có vẻ bận rộn nhưng lại rất thoải mái. Liên có thể vừa cười nói với mọi người, vừa kiểm tra danh sách công việc của nhóm, vừa nhắc từng người hoàn thành phần việc của mình. Cô không quá nghiêm khắc, chỉ có thói quen làm việc gì cũng phải làm cho đến nơi đến chốn."
      },
      {
        "type": "para",
        "text": "Sang và Liên cùng một nhóm STEM."
      },
      {
        "type": "para",
        "text": "Ngay từ những buổi đầu, sự khác biệt ấy đã trở nên rõ ràng. Sang thường nghĩ ra những ý tưởng khá hay nhưng khi bắt tay vào làm lại có thể biến một việc đơn giản thành một mớ lộn xộn. Cậu đo thiếu một đoạn dây, lắp nhầm một bộ phận, có khi vừa sửa xong lại vô tình làm rơi thứ khác. Mỗi lần như vậy, Liên chỉ lặng lẽ tháo ra, kiểm tra từng phần rồi làm lại."
      },
      {
        "type": "para",
        "text": "“Cậu cứ làm từ từ thôi.”"
      },
      {
        "type": "para",
        "text": "Liên nói vậy không biết bao nhiêu lần."
      },
      {
        "type": "para",
        "text": "Sang thường cười, gãi đầu rồi tiếp tục. Cậu vẫn hay nghĩ Liên thật kì tính. Một đoạn dây thôi mà cũng phải đo đi đo lại. Một con ốc nhỏ thôi mà cũng phải kiểm tra đến mấy lần."
      },
      {
        "type": "para",
        "text": "Nhưng chẳng hiểu từ lúc nào, Sang bắt đầu để ý những điều ấy."
      },
      {
        "type": "para",
        "text": "Cậu để ý Liên thường buộc tóc lên khi tập trung. Để ý cô hay dùng đầu bút gõ nhẹ lên bàn mỗi khi suy nghĩ. Để ý cả việc cô luôn mang theo một chiếc thước nhỏ trong hộp bút, dù chẳng mấy khi dùng đến trong giờ học."
      },
      {
        "type": "para",
        "text": "Những điều nhỏ nhặt ấy chẳng có gì đặc biệt."
      },
      {
        "type": "para",
        "text": "Chỉ là Sang bắt đầu nhớ chúng."
      },
      {
        "type": "para",
        "text": "Có lần, cả nhóm phải hoàn thiện mô hình trước ngày báo cáo. Sang phụ trách một phần quan trọng. Cậu vốn nghĩ việc ấy chẳng khó, nhưng đến lúc lắp thử, mô hình không hoạt động. Sang kiểm tra một lượt rồi đoán nguyên nhân, tháo ra sửa. Không được. Cậu đổi cách khác. Vẫn không được."
      },
      {
        "type": "para",
        "text": "Đến lần thứ ba, một chi tiết nhỏ bị lắp lệch."
      },
      {
        "type": "para",
        "text": "Liên ngồi xuống bên cạnh, tháo nó ra."
      },
      {
        "type": "para",
        "text": "“Chỗ này lệch rồi.”"
      },
      {
        "type": "para",
        "text": "Sang nhìn một lúc rồi bật cười."
      },
      {
        "type": "para",
        "text": "“À, thế mà tớ cứ tưởng nó phải thế.”"
      },
      {
        "type": "para",
        "text": "Liên cũng cười. Cô chẳng trách gì, chỉ lấy thước đo lại từng khoảng cách."
      },
      {
        "type": "para",
        "text": "Sang nhìn những động tác cẩn thận ấy rồi chợt thấy mình hơi ngại. Cậu biết mình có thể làm nhanh hơn, nghĩ ra cách khác nhanh hơn, nhưng nhiều khi chính sự hấp tấp của cậu lại khiến cả nhóm mất thêm thời gian."
      },
      {
        "type": "para",
        "text": "Chiều hôm đó, mô hình thử đi thử lại vẫn không ổn."
      },
      {
        "type": "para",
        "text": "Mặt trời xuống thấp. Sân bóng phía sau khu nhà bắt đầu vang lên tiếng gọi nhau của những học sinh đang chuẩn bị chơi trận cuối ngày."
      },
      {
        "type": "para",
        "text": "Sang nghe thấy tiếng bóng nảy trên nền sân."
      },
      {
        "type": "para",
        "text": "Cậu rất muốn đứng dậy."
      },
      {
        "type": "para",
        "text": "Chỉ cần chạy ra đó, mọi chuyện sẽ nhẹ đầu hơn."
      },
      {
        "type": "para",
        "text": "Nhưng Liên vẫn ngồi trước mô hình, cúi xuống kiểm tra từng mối nối."
      },
      {
        "type": "para",
        "text": "Cô cũng mệt. Sang nhận ra điều ấy khi nhìn thấy mái tóc cô hơi rối và cuốn sổ ghi chằng chịt những con số. Một lọn tóc rơi xuống trước mặt, Liên tiện tay gạt sang một bên rồi tiếp tục kiểm tra."
      },
      {
        "type": "para",
        "text": "Sang bỗng không muốn đi nữa."
      },
      {
        "type": "para",
        "text": "Nếu là mình, chắc mình đã bỏ cuộc từ lâu rồi."
      },
      {
        "type": "para",
        "text": "Ý nghĩ ấy xuất hiện rất tự nhiên, đến mức Sang không kịp nhận ra nó đã khiến mình im lặng."
      },
      {
        "type": "para",
        "text": "Cậu ngồi xuống."
      },
      {
        "type": "para",
        "text": "“Để tớ kiểm tra phần này lại.”"
      },
      {
        "type": "para",
        "text": "Liên ngẩng lên, hơi bất ngờ. Rồi cô đẩy cuốn sổ sang cho Sang."
      },
      {
        "type": "para",
        "text": "“Ừ. Cùng làm.”"
      },
      {
        "type": "para",
        "text": "Chỉ hai chữ rất bình thường."
      },
      {
        "type": "para",
        "text": "Vậy mà Sang thấy buổi chiều hôm ấy dường như chậm lại."
      },
      {
        "type": "para",
        "text": "Hai người tiếp tục làm việc."
      },
      {
        "type": "para",
        "text": "Lần này Sang không làm nhanh nữa. Cậu kiểm tra từng bước, thử từng khả năng, ghi lại những gì đã thay đổi. Có những lỗi rất nhỏ mà trước đây cậu thường bỏ qua. Có những chỗ Liên đã kiểm tra rồi, nhưng Sang vẫn kiểm tra lại."
      },
      {
        "type": "para",
        "text": "Thỉnh thoảng hai người cùng cúi xuống một chỗ, tay vô tình chạm vào nhau rồi cùng rút lại. Chẳng ai nói gì. Sang chỉ cúi xuống làm tiếp, nhưng khóe môi không hiểu sao cứ muốn nhếch lên."
      },
      {
        "type": "para",
        "text": "Đến gần giờ nghỉ tối, mô hình hoạt động."
      },
      {
        "type": "para",
        "text": "Không có tiếng reo lớn. Chỉ là một khoảnh khắc rất ngắn khi mọi thứ chạy đúng như mong muốn."
      },
      {
        "type": "para",
        "text": "Liên thở phào, tựa lưng vào ghế."
      },
      {
        "type": "para",
        "text": "“Cuối cùng cũng được.”"
      },
      {
        "type": "para",
        "text": "Sang nhìn mô hình, rồi nhìn chiếc thước vẫn nằm trên bàn."
      },
      {
        "type": "para",
        "text": "Cậu bỗng hiểu tại sao Liên luôn phải làm mọi thứ thật kĩ."
      },
      {
        "type": "para",
        "text": "Không phải vì cô không biết cách làm nhanh hơn."
      },
      {
        "type": "para",
        "text": "Mà vì cô biết có những thứ chỉ cần một sai lệch rất nhỏ cũng đủ khiến công sức của cả nhóm trở thành con số không."
      },
      {
        "type": "para",
        "text": "Từ hôm ấy, Sang vẫn là Sang."
      },
      {
        "type": "para",
        "text": "Cậu vẫn thích bóng rổ. Vẫn có những lúc ngồi học được vài phút đã nhìn ra cửa sổ. Vẫn đôi khi làm những chuyện chẳng liên quan chỉ vì thấy chúng thú vị hơn bài tập trước mặt."
      },
      {
        "type": "para",
        "text": "Nhưng có một điều đã khác."
      },
      {
        "type": "para",
        "text": "Khi nhận ra mình đang định bỏ dở, cậu bắt đầu biết dừng lại."
      },
      {
        "type": "para",
        "text": "Bài Toán khó không còn bị đẩy sang ngày hôm sau ngay lập tức. Phần việc nhóm không còn được làm qua loa rồi chờ Liên sửa. Những thứ trước đây cậu thường nghĩ “để lát nữa làm cũng được” dần được giải quyết sớm hơn."
      },
      {
        "type": "para",
        "text": "Có những buổi tối, Sang làm xong bài sớm hơn thường lệ. Cậu ngẩng lên, nhìn sang bàn bên kia và thấy Liên đang cặm cụi viết. Cô không biết rằng có một người vừa làm xong bài nhưng chưa vội đứng dậy."
      },
      {
        "type": "para",
        "text": "Sang cũng chẳng biết mình đang chờ gì."
      },
      {
        "type": "para",
        "text": "Có lẽ chỉ là chờ ánh mắt của Liên vô tình bắt gặp mình."
      },
      {
        "type": "para",
        "text": "Một buổi tối khác, Liên đưa Sang một bài Toán khó. Cô đã làm đến mấy dòng cuối nhưng không ra."
      },
      {
        "type": "para",
        "text": "Sang nhìn đề, suy nghĩ một lúc rồi kéo cuốn vở về phía mình."
      },
      {
        "type": "para",
        "text": "“Chỗ này cậu thử biến đổi theo cách này xem.”"
      },
      {
        "type": "para",
        "text": "Liên làm theo. Một lát sau, bài toán hiện ra cách giải."
      },
      {
        "type": "para",
        "text": "Cô nhìn Sang."
      },
      {
        "type": "para",
        "text": "“Cậu biết làm mà sao bình thường lười thế?”"
      },
      {
        "type": "para",
        "text": "Sang cười."
      },
      {
        "type": "para",
        "text": "“Biết làm với muốn làm là hai chuyện khác nhau.”"
      },
      {
        "type": "para",
        "text": "Liên bật cười."
      },
      {
        "type": "para",
        "text": "“Thế bây giờ muốn làm chưa?”"
      },
      {
        "type": "para",
        "text": "Sang nhìn bài toán, rồi nhìn cô."
      },
      {
        "type": "para",
        "text": "“Chắc là rồi.”"
      },
      {
        "type": "para",
        "text": "Liên không nói gì thêm. Cô cúi xuống tiếp tục làm bài."
      },
      {
        "type": "para",
        "text": "Ngoài hành lang, ngọn đèn vàng vẫn sáng."
      },
      {
        "type": "para",
        "text": "Nó đã sáng ở đó từ những ngày đầu năm học, khi Sang còn thường tìm đủ cách để trì hoãn việc học; sáng trong những buổi tối cả nhóm loay hoay với mô hình STEM; và sáng cả trong những hôm hai người ngồi lại bên một bài Toán khó."
      },
      {
        "type": "para",
        "text": "Có lẽ ngọn đèn ấy chẳng thay đổi gì."
      },
      {
        "type": "para",
        "text": "Chỉ có người đứng dưới ánh đèn đã khác."
      },
      {
        "type": "para",
        "text": "Cuối năm học, sân bóng vẫn ồn ào như mọi ngày. Những quả bóng vẫn bật lên rồi rơi xuống, hết lần này đến lần khác. Liên ôm tập tài liệu đi ngang qua, còn Sang đứng bên sân, chuẩn bị cho một trận bóng."
      },
      {
        "type": "para",
        "text": "Cô đi được vài bước rồi quay lại."
      },
      {
        "type": "para",
        "text": "“Chiều mai nhớ phần STEM nhé.”"
      },
      {
        "type": "para",
        "text": "Sang giơ tay ra hiệu."
      },
      {
        "type": "para",
        "text": "“Biết rồi.”"
      },
      {
        "type": "para",
        "text": "Liên quay đi."
      },
      {
        "type": "para",
        "text": "Sang nhìn theo một lát rồi mới quay lại sân bóng."
      },
      {
        "type": "para",
        "text": "Ngày mai vẫn còn bài tập. Vẫn còn những việc chưa hoàn thành. Vẫn còn những lần thử có thể thất bại."
      },
      {
        "type": "para",
        "text": "Và có lẽ, còn cả những điều mà cậu chưa biết gọi tên."
      },
      {
        "type": "para",
        "text": "Sang nhặt quả bóng lên."
      },
      {
        "type": "para",
        "text": "Cậu vẫn chưa biết mùa hè năm ấy sẽ đưa mình đến đâu. Chỉ biết rằng, trong những ngày tháng tưởng như bình thường của tuổi học trò, có một người đã khiến cậu bắt đầu muốn làm mọi thứ cẩn thận hơn một chút, cố gắng hơn một chút."
      },
      {
        "type": "para",
        "text": "Ngọn đèn hành lang vẫn sáng."
      },
      {
        "type": "para",
        "text": "Và mùa hè, hình như cũng đang bắt đầu từ đó."
      }
    ]
  },
  {
    "id": "bk-khoang-trong-ben-mam-com",
    "slug": "khoang-trong-ben-mam-com",
    "title": "Khoảng Trống Bên Mâm Cơm",
    "genre": "Truyện ngắn",
    "authorId": "u-lehoangthien",
    "coverTemplate": "xanh-ngoc",
    "coverImage": "",
    "effect": "petals",
    "hearts": 39,
    "status": "published",
    "createdAt": "2026-10-08",
    "reviewNote": "",
    "synopsis": "Căn hộ tập thể số 302 nằm sâu trong con ngõ nhỏ của khu tập thể cũ Thành Công lúc nào cũng mang một thứ mùi đặc trưng: mùi ẩm mốc của những mảng tường tróc sơn, xen lẫn mùi dầu mỡ, khói bếp của hàng chục…",
    "blocks": [
      {
        "type": "dropcap",
        "text": "Căn hộ tập thể số 302 nằm sâu trong con ngõ nhỏ của khu tập thể cũ Thành Công lúc nào cũng mang một thứ mùi đặc trưng: mùi ẩm mốc của những mảng tường tróc sơn, xen lẫn mùi dầu mỡ, khói bếp của hàng chục hộ gia đình cùng đỏ lửa khi hoàng hôn buông xuống. Lúc sáu giờ rưỡi tối, tiếng xào nấu và tiếng í ới gọi nhau vang lên khắp hành lang."
      },
      {
        "type": "para",
        "text": "Trong gian bếp nhỏ, bà Phương đang cẩn thận múc bát canh rau muống luộc ra chiếc bát tô sứt mẻ ở viền. Làn khói nóng bốc lên, mang theo vị chua dịu của sấu dầm. Bà liếc nhìn mâm cơm đã dọn sẵn trên chiếc bàn gỗ phủ tấm nilon hoa văn đã phai màu: một đĩa thịt ba chỉ rang cháy cạnh, một bát nước mắm ớt, một đĩa cà pháo muối và đĩa rau muống xanh ngắt."
      },
      {
        "type": "para",
        "text": "Bốn chiếc bát sứ, bốn đôi đũa tre được xếp gọn gàng."
      },
      {
        "type": "para",
        "text": "Bà Phương vô thức đặt thêm chiếc bát thứ tư xuống góc bàn quen thuộc phía bên trái. Cái tay vừa hạ xuống liền khựng lại mất một giây. Bà khẽ thở dài, định cất đi nhưng rồi lại thôi, cứ để nó nằm im lìm đó, lạc lõng bên cạnh ba chiếc bát kia."
      },
      {
        "type": "para",
        "text": "Ông Hùng bước ra từ phía ban công nhỏ, chiếc áo ba lỗ sờn vai thấm đẫm mồ hôi sau một ngày làm việc ở công trường. Ông im lặng ngồi xuống chiếc ghế quen thuộc, cầm đôi đũa lên rồi lại đặt xuống."
      },
      {
        "type": "para",
        "text": "— Con Vy chưa về hả bà? — Ông Hùng cất giọng trầm đục, mắt nhìn chằm chằm vào chiếc bát trống."
      },
      {
        "type": "para",
        "text": "— Nó bảo hôm nay tăng ca bên tòa soạn, lát mới về ăn sau, — bà Phương đáp, giọng bình thản nhưng tay lại khẽ vuốt lại nếp áo."
      },
      {
        "type": "para",
        "text": "Lát sau, tiếng bước chân mệt mỏi từ cầu thang dội vào. Vy dắt chiếc xe máy cũ vào góc nhà, uể oải tháo balô. Thấy mâm cơm đã dọn, cô cố nặn một nụ cười:"
      },
      {
        "type": "para",
        "text": "— Con chào bố mẹ. Hôm nay đường tắc quá."
      },
      {
        "type": "para",
        "text": "— Vào rửa tay chân rồi ăn cơm đi con, — bà Phương giục, tay với lấy chiếc bát của Vy để xới cơm."
      },
      {
        "type": "para",
        "text": "Bữa cơm bắt đầu trong sự im lặng quen thuộc, chỉ có tiếng chiếc quạt máy cũ kỹ quay vù vù ở góc nhà và tiếng động cơ xe máy vọng lên từ con ngõ nhỏ dưới sân tập thể. Không ai nói với ai câu nào, nhưng dường như ai cũng đang cố tránh nhìn vào một khoảng trống."
      },
      {
        "type": "para",
        "text": "Nơi góc bàn phía bên trái, chiếc bát thứ tư và đôi đũa tre nằm im lìm, không một hạt cơm, không một vết dính."
      },
      {
        "type": "para",
        "text": "Bà Phương gắp một miếng thịt ba chỉ, đặt vào bát của Vy:"
      },
      {
        "type": "para",
        "text": "— Ăn nhiều vào con, dạo này gầy quá."
      },
      {
        "type": "para",
        "text": "— Vâng ạ, — Vy cúi đầu ăn, nhưng mắt cô lại lướt qua chiếc bát trống kia."
      },
      {
        "type": "para",
        "text": "Một cảm giác nghẹn ứ dâng lên trong lòng cô gái trẻ. Chỗ ngồi đó từng thuộc về anh Khánh, anh trai cô. Giờ này năm ngoái, anh vẫn còn tranh giành miếng cháy cạnh với cô, vẫn bị bố mắng vì tội vừa ăn vừa dán mắt vào điện thoại. Vậy mà đã tám tháng trôi qua kể từ ngày anh thu dọn đồ đạc, dọn ra ngoài sống sau trận cãi vã nảy lửa với bố về việc anh bỏ ngang ngành ngân hàng để đi theo con đường làm phim tự do độc lập."
      },
      {
        "type": "para",
        "text": "Mâm cơm bốn cái bát mà chỉ ba người ngồi. Vắng thật. Hôm nay không biết anh ăn gì? Hay lại úp vội gói mì tôm trong căn phòng trọ mười mấy mét vuông ẩm thấp tối tăm ngoài ngoại ô? Bố có nhớ anh không mà mắt cứ thỉnh thoảng lại đưa về góc ấy? Mẹ thì lúc nào cũng thế, cứ nấu đúng những món anh thích rồi ngồi nhìn."
      },
      {
        "type": "para",
        "text": "Vy lén quan sát bố. Ông Hùng vẫn lặng lẽ ăn, nhai chậm rãi, ánh mắt mệt mỏi và trống rỗng hướng về phía cửa ra vào như đang chờ đợi một tiếng bước chân quen thuộc nào đó không phải của Vy."
      },
      {
        "type": "para",
        "text": "Ông Hùng gắp một quả cà pháo, thả vào bát nhưng không ăn ngay. Đôi bàn tay thô ráp, chai sạn của người thợ xây có chút run nhẹ."
      },
      {
        "type": "para",
        "text": "Nó bướng bỉnh giống hệt mình ngày trẻ. Đi thì đi thẳng, không một cuộc điện thoại, không một lời xin lỗi. Sĩ diện hay là ghét bỏ cái nhà này rồi? Giá mà nó chịu nhún nhường một câu, hay chỉ cần nhắn cái tin bảo \"Con vẫn ổn\" thì có chết ai đâu. Người làm cha làm mẹ, ai mà chẳng muốn con cái có công ăn việc làm ổn định, nở mày nở mặt với xóm giềng. Nhưng nó thì... Chắc giờ này nó cũng đói lắm rồi. Cái thằng, lúc nào cũng ăn như hổ đói, không biết ở ngoài người ta có nấu cho mà ăn không."
      },
      {
        "type": "para",
        "text": "— Bố, hôm nay công trường có mệt không bố? — Vy cố tìm một chủ đề để phá tan bầu không khí đặc quánh."
      },
      {
        "type": "para",
        "text": "— Cũng thế thôi, — ông Hùng đáp ngắn gọn, nhấp một ngụm nước trà nguội rồi lại im lặng."
      },
      {
        "type": "para",
        "text": "Bà Phương cúi đầu dầm một quả cà pháo trong bát nước mắm bằng đũa, mắt nhìn chăm chú xuống mâm cơm, đượm chút suy tư. Quả cà bị dầm nát, nước mắm sẫm màu loang ra."
      },
      {
        "type": "para",
        "text": "— Hôm nay... — Bà Phương ngập ngừng, giọng nhỏ hẳn đi, — Hôm nay tôi đi chợ, thấy người ta bán măng đắng ngon quá. Định mua về nấu canh sườn..."
      },
      {
        "type": "para",
        "text": "Câu nói bỏ lửng. Mọi người đều biết anh Khánh thích nhất món măng đắng nấu sườn của mẹ. Nhưng hôm nay bà không mua, vì sợ nấu ra rồi lại không có ai ăn như trước, hoặc sợ nhìn thấy món ấy, người đàn ông trụ cột trong nhà lại thở dài, buông đũa đứng dậy."
      },
      {
        "type": "para",
        "text": "— Măng đắng mùa này xơ lắm, ăn uống gì, — ông Hùng gạt đi, giọng có chút gắt gỏng tự nhiên nhưng ẩn sâu trong đó là một sự trốn tránh rõ rệt."
      },
      {
        "type": "para",
        "text": "— Vâng, — bà Phương nhẹ nhàng đáp, rồi lại cúi xuống ăn cơm nhạt."
      },
      {
        "type": "para",
        "text": "Vy nhìn mẹ, rồi lại nhìn bố. Cô biết cả hai đều đang nghĩ về một người, nhưng lòng tự ái của người cha và sự cam chịu của người mẹ đã dựng lên một bức tường vô hình nhưng cực kỳ kiên cố giữa họ và đứa con trai lớn. Cái khoảng trống nơi chiếc bát thứ tư ấy không chỉ là một vị trí ngồi, mà là một vết thương chưa lành, một nỗi nhớ thương giấu kín, một niềm kiêu hãnh tổn thương đang âm ỉ cháy trong lòng mỗi người."
      },
      {
        "type": "para",
        "text": "Bữa cơm kết thúc. Bà Phương đứng dậy thu dọn bát đĩa."
      },
      {
        "type": "para",
        "text": "Khi tay bà chạm vào chiếc bát thứ tư vẫn còn sạch nguyên, bà khẽ vuốt nhẹ lên vành bát một lượt như thể vuốt ve một đứa con, rồi lặng lẽ xếp nó lên trên cùng của chồng bát bẩn mang đi rửa."
      },
      {
        "type": "para",
        "text": "Ngoài trời, bóng tối đã bao trùm hoàn toàn khu tập thể cũ. Tiếng tivi từ nhà hàng xóm vọng lại, tiếng trẻ con khóc, tiếng cuộc sống ồn ã ngoài kia đối lập hoàn toàn với sự tĩnh lặng nặng nề bên trong căn hộ 302. Một bữa cơm gia đình, có những điều ai cũng biết, ai cũng nghĩ, nhưng tuyệt nhiên không một ai chịu nói ra."
      }
    ]
  },
  {
    "id": "bk-bo-lo-tho",
    "slug": "bo-lo-tho",
    "title": "Bỏ lỡ (Thơ)",
    "genre": "Thơ",
    "authorId": "u-tranthutrang",
    "coverTemplate": "hong-dao",
    "coverImage": "",
    "effect": "sunbeams",
    "hearts": 43,
    "status": "published",
    "createdAt": "2026-10-04",
    "reviewNote": "",
    "synopsis": "Từng có một người giữa thanh xuân, Lặng lẽ bên tôi tháng năm gần. Gom nhặt yêu thương từ điều nhỏ, Mà chẳng một lần dám gọi tên.",
    "blocks": [
      {
        "type": "heading",
        "text": "Bỏ lỡ"
      },
      {
        "type": "poem",
        "text": "Từng có một người giữa thanh xuân,\nLặng lẽ bên tôi tháng năm gần.\nGom nhặt yêu thương từ điều nhỏ,\nMà chẳng một lần dám gọi tên.\n\nTừng nghĩ ngày mai còn rất dài,\nNào ngờ ngoảnh lại đã chia hai.\nMột lời chưa ngỏ thành xa cách,\nMột chút chần chừ hóa nhớ hoài.\n\nNgười mang năm tháng đi xa mãi,\nTôi giữa mùa thu chẳng nhạt phai.\nThu về, lá úa bên thềm cũ,\nChuyện cũ trong lòng vẫn chưa qua.\n\nNăm năm, phố cũ vẫn còn đây,\nLá vàng vẫn rụng tựa hôm nay.\nTôi ngỡ lòng mình thôi thương nhớ,\nNào ngờ ánh mắt vẫn đong đầy.\n\nPhố cũ, người xưa, chiều lá đổ,\nTôi quay lưng bước, chẳng đợi chờ.\nBỗng tiếng ai vang trong gió thoảng:\n“Trang...”\n\nTôi khựng lại giữa mùa thu,\nLà cậu, hay chỉ giấc mơ xưa?\nMột lời chưa ngỏ, một đời lỡ,\nLiệu hôm nay có lỡ nhau?"
      }
    ]
  },
  {
    "id": "bk-mua-xanh-o-lai",
    "slug": "mua-xanh-o-lai",
    "title": "Mùa xanh ở lại",
    "genre": "Thơ",
    "authorId": "u-hoangthinhuong",
    "coverTemplate": "xanh-ngoc",
    "coverImage": "",
    "effect": "petals",
    "hearts": 50,
    "status": "published",
    "createdAt": "2026-10-03",
    "reviewNote": "",
    "synopsis": "Tụi mình lớn giữa mùa hoa nắng, Giữa sân trường rộn rã tiếng ve ngân. Từ những miền quê xa thăm thẳm, Gom tiếng cười làm ấm tháng ngày xanh.",
    "blocks": [
      {
        "type": "heading",
        "text": "Mùa xanh ở lại"
      },
      {
        "type": "poem",
        "text": "Tụi mình lớn giữa mùa hoa nắng,\nGiữa sân trường rộn rã tiếng ve ngân.\nTừ những miền quê xa thăm thẳm,\nGom tiếng cười làm ấm tháng ngày xanh.\n\nNhững đêm muộn, đèn phòng chưa tắt,\nTrang vở chuyền tay, câu chuyện nối dài.\nMột đứa nhớ nhà, vài đứa im lặng,\nRồi tiếng cười xua vơi nỗi nhớ ai.\n\nCó những giận hờn như mây thoáng,\nMột câu đùa, trời lại hóa trong veo.\nTuổi mười bảy vô tư và vụng dại,\nChẳng biết rằng ngày tháng quý bao nhiêu.\n\nMai phượng nở, sân trường còn đứng đợi,\nHành lang dài vẫn đón gió qua song.\nChỉ chúng mình chẳng còn như trước nữa,\nMỗi đứa mang theo một khoảng trời riêng.\n\nNếu thanh xuân là một miền kí ức,\nTụi mình xin giữ lại sắc trời xanh.\nGiữ tiếng cười trong những chiều nội trú,\nGiữ một thời có bạn, có chúng mình."
      }
    ]
  }
];

const SEED_NOTES = {};

module.exports = { SEED_USERS, SEED_BOOKS, SEED_NOTES };
