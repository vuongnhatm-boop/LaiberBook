'use strict';

const H = t => ({ type: 'heading', text: t });
const P = t => ({ type: 'para', text: t });
const D = t => ({ type: 'dropcap', text: t });
const POEM = t => ({ type: 'poem', text: t });
const DLG = (name, text) => ({ type: 'dialogue', name, text });
const STG = t => ({ type: 'stage', text: t });
const PB = () => ({ type: 'pagebreak' });

const SEED_USERS = [
  { id: 'u-admin', name: 'Thu Hằng', pen: 'Ban Biên Tập', email: 'bientap@gacsachnho.vn', pass: 'gacsach', role: 'admin', bio: 'Phụ trách chăm sóc kệ sách và đồng hành cùng những trang viết đầu tay của học sinh toàn trường.' },
  { id: 'u-nhatminh', name: 'Vương Nhật Minh', pen: 'Vương Nhật Minh', email: 'nhatminh@hocsinh.vn', pass: 'gacsach', role: 'author', bio: 'Tác giả tập thơ Kiếp Người — ghi lại những lát cắt đời thường bình dị từ năm giờ sáng, chuyến đò ngang, căn trọ cuối hẻm đến mâm cơm tối và ánh đèn cuối chiều.' }
];

const SEED_BOOKS = [
  {
    id: 'bk-tap-tho-kiep-nguoi', slug: 'tap-tho-kiep-nguoi', title: 'Tập Thơ Kiếp Người', genre: 'Thơ',
    authorId: 'u-nhatminh', coverTemplate: 'giay-kraft', coverImage: '', effect: 'sunbeams', hearts: 168, status: 'published',
    createdAt: '2026-12-01', reviewNote: '',
    synopsis: 'Chùm 10 bài thơ lục bát và ngũ ngôn về những phận người bình dị quanh ta: tiếng chân năm giờ sáng, con đò neo bến quê, hai phòng trọ sát vách, chiếc áo sờn vai của mẹ, ghế đá công viên và mâm cơm đợi con lúc tối trời.',
    blocks: [
      H('Kiếp người'),
      POEM(
        'Có người gánh nắng qua cầu\nCó người lặng lẽ dãi dầu sớm trưa.\nCó người đội nón trong mưa\nCó người đứng đợi khách thưa bên đường.\n\n' +
        'Có người thức trắng đêm sương\nCó người gối chiếc nằm giường quạnh hiu.\nCó người nhặt nhạnh chắt chiu\nCó người vung vãi bao nhiêu bạc vàng.\n\n' +
        'Có người lỡ chuyến đò ngang\nCó người cập bến giàu sang xứ người.\nCó người môi vẫn gượng cười\nCó người giấu lệ tuổi mười tám xanh.\n\n' +
        'Có người ôm mộng mong manh\nCó người buông bỏ cho đành phận duyên.\nCó người tìm chốn bình yên\nCó người xuôi ngược con thuyền gió lay.\n\n' +
        'Có người trắng cả bàn tay\nCó người gối mộng ngủ say cuối chiều.'
      ),
      PB(),
      H('Chuyến xe năm giờ sáng'),
      POEM(
        'Năm giờ phố vẫn còn sương\nĐèn vàng hắt xuống mặt đường vắng tanh.\nBà hàng dậy sớm gánh hành\nTiếng chân lẹp kẹp chạy nhanh qua cầu.\n\n' +
        'Bên hiên quán nhỏ đèn dầu\nAnh công nhân trẻ cúi đầu ăn xôi.\nCa đêm vừa hết xong rồi\nÁo còn vương bụi, mắt ngồi lim dim.\n\n' +
        'Ngoài kia còi chuyến tàu đêm\nVọng qua mái ngói, lặng im phố phường.\nMỗi người gánh một đoạn đường\nChưa tan sương sớm đã vương bụi trần.'
      ),
      PB(),
      H('Đò ngang'),
      POEM(
        'Con đò neo dưới bến quê\nSáng đưa khách chợ, tối về chở trăng.\nLão chèo tóc bạc như băng\nTay chèo quen nước, nói năng ít lời.\n\n' +
        'Khách sang toàn chuyện đổi đời\nNgười lên thành phố, người rời làng xa.\nChỉ ông ở lại bến nhà\nQuanh năm nhìn nước chảy qua mạn thuyền.\n\n' +
        'Có cô gái nhỏ vùng biên\nNgày đi tay xách túi tiền lẻ loi.\nMấy năm sau trở lại rồi\nÁo hoa rực rỡ, mắt coi lạ lùng.\n\n' +
        'Con đò qua lại một vùng\nNgười sang bến khác, người cùng bến xưa.\nChiều nay sông nổi cơn mưa\nCon đò lặng lẽ đón đưa tháng ngày.'
      ),
      PB(),
      H('Căn trọ cuối hẻm'),
      POEM(
        'Hai phòng trọ sát vách\nNgăn bằng tấm ván thưa\nBên này đèn sáng trắng\nBên kia tối từ trưa.\n\n' +
        'Phòng trái cậu sinh viên\nÔn thi mùa tốt nghiệp\nBát cơm ăn vội vàng\nSách chồng cao trước mặt.\n\n' +
        'Phòng phải anh thợ hồ\nHôm nay công trình ngơi\nNằm nghe tiếng mưa rơi\nĐếm tiền lương còn lại.\n\n' +
        'Cùng chung một mái tôn\nCùng nghe tiếng xe chạy\nMột người mong ngày mai\nMột người lo hiện tại.\n\n' +
        'Đêm khuya gió lùa qua\nHai bóng đèn cùng tắt\nNgoài ngõ tiếng rao đêm\nVẫn đều đều vọng lại.'
      ),
      PB(),
      H('Áo cũ'),
      POEM(
        'Tủ gỗ kê góc nhà\nMẹ xếp từng chồng áo\nCái mới để ngăn trên\nCái sờn nằm dưới đáy.\n\n' +
        'Ngày Tết con về quê\nMẹ mang đồ mới giặt\nThơm mùi nắng ngoài sân\nVừa in như may sẵn.\n\n' +
        'Hỏi áo mẹ đâu rồi\nMẹ cười xoa tay bảo\nỞ nhà mặc thế thôi\nMua nhiều thêm chật tủ.\n\n' +
        'Chiều nay dọn giúp mẹ\nThấy chiếc áo nâu sờn\nVai khâu hai đường chỉ\nMàu bạc trắng như sương.'
      ),
      PB(),
      H('Ghế đá công viên'),
      POEM(
        'Công viên buổi sớm mai\nCó hai hàng ghế đá\nBên này ông cụ già\nCháu vây quanh ríu rít.\n\n' +
        'Bên kia cũng một ông\nNgồi im bên gốc phượng\nTờ báo mang nắng sương\nĐọc đi rồi đọc lại.\n\n' +
        'Nắng lên qua kẽ lá\nCháu chạy theo cánh diều\nÔng bên này tươi quá\nÔng bên kia buồn quá.\n\n' +
        'Hai mái đầu bạc trắng\nCùng ngồi dưới một trời\nNgười đông vui tiếng nói\nNgười lặng nhìn mây trôi.'
      ),
      PB(),
      H('Bữa cơm tối'),
      POEM(
        'Sáu giờ bếp nổi lửa hồng\nNồi canh rau muống xanh trong ấm nhà.\nMẹ ngồi nhặt cọng hành hoa\nĐợi con tan sở ngoài thềm tối đen.\n\n' +
        'Ngoài kia phố đã lên đèn\nCơm trong nồi giữ ấm bên góc bàn.\nChuông reo tin nhắn vội vàng\nCon báo tăng ca, muộn màng đêm nay.\n\n' +
        'Mẹ buông đôi đũa trên tay\nĐậy lồng bàn lại, gió lay ngoài thềm.\nCũng giờ này ở phố đêm\nCon ăn vội hộp cơm mềm nguội tanh.\n\n' +
        'Hai đầu thành phố vắng tanh\nMột mâm cơm nguội, một nhành khói sương.'
      ),
      PB(),
      H('Người gác cổng'),
      POEM(
        'Cổng trường sơn lại màu xanh\nChùm chìa khóa cũ treo nhành đinh nâu.\nÔng ngồi gác cổng đã lâu\nNhìn bao lớp trẻ qua mau tháng ngày.\n\n' +
        'Mùa thi tiếng trống dâng đầy\nĐứa lo quên bút, đứa tay cầm tờ.\nÔng ra mở cửa từ mờ\nNhắc từng đứa nhỏ coi chừng trễ giờ.\n\n' +
        'Hè về sân vắng mong chờ\nPhượng rơi đỏ gạch, ve tơ gọi đàn.\nHọc trò đi khắp nhân gian\nĐứa sang xứ lạ, đứa làm phố xa.\n\n' +
        'Chỉ ông vẫn ở lại nhà\nSáng ra mở cổng, chiều tà khóa then.\nSân trường đổi mấy lớp tên\nVẫn bàn tay ấy giữ bền nắng mưa.'
      ),
      PB(),
      H('Có những mùa mưa'),
      POEM(
        'Có người giữ một tấm hình\nĐể trong ví cũ, lặng thinh qua ngày.\nCó người buông một bàn tay\nBước qua ngõ nhỏ, chẳng hay mưa về.\n\n' +
        'Có người nhớ mãi câu thề\nNửa đêm tỉnh giấc, bộn bề suy tư.\nCó người quên hẳn tên từ\nGặp nhau ngoài phố tưởng chừng người dưng.\n\n' +
        'Có người đứng lại lưng chừng\nNhìn theo bóng cũ ngập ngừng bước chân.\nCó người tìm được bến gần\nBình yên nhóm bếp, ân cần giữ duyên.\n\n' +
        'Mưa chiều rơi xuống bên hiên\nNgười thương năm cũ giờ yên ấm rồi.'
      ),
      PB(),
      H('Cuối chiều'),
      POEM(
        'Chiều buông nắng tắt sau đồi\nAi đi trăm ngả cũng rồi ghé qua.\nNgười giàu gác lại lo xa\nNgười nghèo tạm cất gánh nhà bên hiên.\n\n' +
        'Khói lam bay nhẹ qua miền\nBát cơm nóng hổi, bình yên một nhà.\nĐời người như chuyến đò qua\nSóng xô mặc sóng, thuận hòa là vui.\n\n' +
        'Có người ngược gió ngược xuôi\nCó người dừng bước mỉm cười nhìn theo.\nDẫu sang hay dẫu phận nghèo\nCuối chiều vẫn có mái lều che sương.'
      )
    ]
  }
];

const SEED_NOTES = {};

module.exports = { SEED_USERS, SEED_BOOKS, SEED_NOTES };
