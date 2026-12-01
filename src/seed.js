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
  { id: 'u-nhatminh', name: 'Vương Nhật Minh', pen: 'Vương Nhật Minh', email: 'nhatminh@hocsinh.vn', pass: 'gacsach', role: 'author', bio: 'Tác giả tập thơ Kiếp Người — ghi lại những lát cắt đời thường bình dị từ năm giờ sáng, chuyến đò ngang, căn trọ cuối hẻm đến mâm cơm tối và ánh đèn cuối chiều.' },
  { id: 'u-quocbao', name: 'Trần Quốc Bảo', pen: 'Quốc Bảo', email: 'quocbao@hocsinh.vn', pass: 'gacsach', role: 'author', bio: 'Học sinh lớp 12 yêu những câu chuyện đời thường bình dị về gia đình, làng quê và ký ức tuổi thơ.' },
  { id: 'u-minhanh', name: 'Lê Minh Anh', pen: 'Minh Anh', email: 'minhanh@hocsinh.vn', pass: 'gacsach', role: 'author', bio: 'Thích ghi lại khoảnh khắc sân trường, hàng phượng và những cơn mưa bất chợt thành các khổ thơ ngắn.' },
  { id: 'u-thaonguyen', name: 'Nguyễn Thảo Nguyên', pen: 'Thảo Nguyên', email: 'thaonguyen@hocsinh.vn', pass: 'gacsach', role: 'author', bio: 'Người mê mùi đất ẩm đầu mùa và thường viết tản văn bên khung cửa mỗi buổi chiều mưa.' },
  { id: 'u-giahan', name: 'Phạm Gia Hân', pen: 'Gia Hân', email: 'giahan@hocsinh.vn', pass: 'gacsach', role: 'author', bio: 'Học sinh lớp 10 ngồi cạnh cửa sổ, có thói quen giữ một cuốn sổ tay nhỏ để vẽ mây và ghi chép mùa lá rụng.' },
  { id: 'u-thanhtung', name: 'Đỗ Thanh Tùng', pen: 'Thanh Tùng', email: 'thanhtung@hocsinh.vn', pass: 'gacsach', role: 'author', bio: 'Quan tâm tới văn hóa đọc của giới trẻ và thích bàn luận sâu sắc về đời sống học đường hiện đại.' },
  { id: 'u-ngoclinh', name: 'Vũ Ngọc Linh', pen: 'Ngọc Linh', email: 'ngoclinh@hocsinh.vn', pass: 'gacsach', role: 'author', bio: 'Thành viên câu lạc bộ sân khấu học đường, yêu những màn đối thoại dí dỏm và ấm áp tình bạn.' }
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
  },
  {
    id: 'bk-nang-som', slug: 'nang-som-tren-san-truong', title: 'Nắng Sớm Trên Sân Trường', genre: 'Thơ',
    authorId: 'u-minhanh', coverTemplate: 'phuong-do', coverImage: '', effect: 'birds', hearts: 128, status: 'published',
    createdAt: '2026-11-18', reviewNote: '',
    synopsis: 'Chùm thơ bốn bài viết về sân trường những buổi sớm mai: tiếng trống đầu ngày, hàng phượng già, ô cửa lớp học và lời chia tay mùa hạ chưa kịp nói thành lời.',
    blocks: [
      H('Bài một — Tiếng trống đầu ngày'),
      POEM('Nắng vừa lên qua hàng phượng cũ\nTiếng trống trường vang giữa sớm mai\nÁo trắng em qua sân đầy lá\nGió thơm hương tóc thoảng bay dài.\n\nSân trường thức sau đêm mưa nhẹ\nVệt nước còn in dấu bàn chân\nCon chim sẻ đậu trên bậu cửa\nNghiêng đầu nghe tiếng đọc bài ngân.'),
      H('Bài hai — Ô cửa lớp học'),
      POEM('Ô cửa lớp nhìn ra khoảng trời\nMây trắng trôi như trang vở mới\nCó giấc mơ chưa kịp đặt tên\nĐã vội bay theo cơn gió thổi.\n\nThầy viết phấn trắng lên bảng xanh\nCâu chữ rơi như mưa rất lành\nEm giấu một mùa hè trong vở\nĐợi ngày hoa phượng nở trên cành.'),
      PB(),
      H('Bài ba — Mưa bóng mây'),
      POEM('Cơn mưa đến giữa giờ ra chơi\nƯớt áo em, ướt cả khoảng trời\nTiếng cười vỡ ra như bong bóng\nNắng lại vàng trên những hàng cây.\n\nMai sau dù đi xa đến mấy\nXin nhớ về một buổi mưa bay\nSân trường nhỏ, tuổi thơ cũng nhỏ\nMà thương nhau cho đến trọn ngày.'),
      H('Bài bốn — Lời chưa nói'),
      D('Có những lời chưa kịp nói ra đã hóa thành hoa phượng trên cành. Bài thơ cuối này xin gửi cho người bạn ngồi bàn cuối, người đã lặng lẽ gấp cho tôi một con hạc giấy vào ngày tổng kết, rồi đi về phía cổng trường đông đúc mà không quay lại.'),
      POEM('Hạc giấy nằm yên trong ngăn cặp\nMùa hạ đi qua chẳng nói gì\nChỉ còn tiếng ve trên cành phượng\nVà bóng ai xa khuất cuối đường đi.\n\nNếu một ngày gặp nhau phố lạ\nXin đừng quên sân nhỏ trường xưa\nNắng sớm ấy, chúng mình mười bảy\nĐẹp như câu thơ chẳng đợi mùa.')
    ]
  },
  {
    id: 'bk-xe-dap', slug: 'chiec-xe-dap-cu-cua-cha', title: 'Chiếc Xe Đạp Cũ Của Cha', genre: 'Truyện ngắn',
    authorId: 'u-quocbao', coverTemplate: 'giay-kraft', coverImage: '', effect: 'petals', hearts: 342, status: 'published',
    createdAt: '2026-11-10', reviewNote: '',
    synopsis: 'Chiếc xe đạp Thống Nhất cũ kỹ chở cả tuổi thơ của hai cha con qua những con dốc quê. Khi người con trúng tuyển đại học, cha quyết định bán đi vật gắn bó nhất đời mình — nhưng câu chuyện không dừng ở đó.',
    blocks: [
      H('Chương một — Con dốc đầu làng'),
      D('Nhà tôi ở cuối con dốc đầu làng, nơi mỗi buổi chiều, tiếng chuông xe đạp của cha lại leng keng vang lên trước cả khi bóng người xuất hiện. Cái chuông ấy cũ đến mức âm thanh không còn trong trẻo nữa, nó khàn khàn, rè rè, như giọng cha sau một ngày dài ngoài đồng. Nhưng với chị em tôi, đó là âm thanh đẹp nhất trên đời.'),
      P('Chiếc xe đạp của cha là chiếc Thống Nhất mua từ thời bao cấp, khung sơn xanh đã bong tróc từng mảng, để lộ lớp kim loại xám xịt bên dưới. Yên xe bọc lại bằng một miếng da cũ, may vá chằng chịt. Ghi-đông bên trái hơi cong vì một lần cha ngã ở cầu ao. Vậy mà cha quý nó hơn mọi thứ trong nhà. Mỗi tối, cha lau xe bằng chiếc khăn riêng, tra dầu vào xích, và dựng nó ở góc hiên khô ráo nhất, còn chỗ ngủ của cha đôi khi lại là cái võng ngoài sân.'),
      P('Tôi từng xấu hổ vì chiếc xe ấy. Năm lớp chín, bạn bè trong lớp đứa nào cũng có xe đạp điện, xe máy phân khối nhỏ. Còn tôi, mỗi sáng cha chở đi học trên chiếc xe kêu cọt kẹt, và tôi luôn đòi xuống xe cách cổng trường một quãng, giả vờ đi bộ vào như mọi người. Cha không nói gì. Cha chỉ cười, gật đầu, rồi đạp xe đi chậm rãi, bóng lưng áo nâu bạc màu khuất dần sau hàng cây xà cừ.'),
      H('Chương hai — Tờ giấy báo'),
      P('Ngày giấy báo trúng tuyển đại học gửi về, cả xóm kéo sang nhà tôi chúc mừng. Mẹ khóc. Cha không khóc, cha chỉ đi ra hiên, đứng nhìn chiếc xe đạp rất lâu. Tối hôm đó, tôi nghe cha nói với mẹ bằng giọng nhỏ nhẹ: "Bán chiếc xe đi. Con lên thành phố cần tiền đóng học, mua cái máy tính cũ mà học. Xe này để nhà cũng chẳng ai đi."'),
      P('Tôi đứng sau cánh cửa, nghe từng chữ rơi xuống như đá. Chiếc xe ấy không phải là một chiếc xe. Nó là hai mươi năm cha đạp qua mưa nắng, là những buổi trưa cha chở tôi đi cấp cứu khi tôi sốt cao, là lần cha đạp bốn mươi cây số lên huyện để mua cho tôi bộ sách ôn thi. Bán nó đi, tức là bán cả một phần đời của cha, phần đời mà cha chưa bao giờ kể thành lời.'),
      PB(),
      H('Chương ba — Người mua xe'),
      P('Người mua xe là bác Tư ở xóm trên, làm nghề sửa xe đã ba mươi năm. Bác đến xem xe vào một buổi sáng sớm, đi quanh chiếc xe hai vòng, tay sờ lên khung, lên xích, rồi bất ngờ lắc đầu: "Xe này tôi không mua được." Cha tôi ngỡ ngàng. Bác Tư nói tiếp, chậm rãi: "Khung còn tốt, nhưng cái hồn của nó ở với nhà này rồi. Tôi mua về bán lại cho người ta, người ta đi vài bữa là hỏng. Thôi, anh giữ lấy. Tiền học của cháu, tôi cho anh vay, khi nào có thì trả, không có thì thôi."'),
      P('Cha tôi đứng lặng người. Người đàn ông cả đời chưa từng ngửa tay xin ai điều gì, hôm ấy cúi đầu trước bác Tư, giọng run run. Tôi nhìn hai người đàn ông già đứng bên chiếc xe cũ giữa sân nắng, và bỗng hiểu rằng có những thứ trên đời không đo được bằng tiền — chúng được đo bằng những con dốc đã cùng nhau đi qua.'),
      P('Bốn năm sau, tôi tốt nghiệp, đi làm, và việc đầu tiên tôi làm khi nhận tháng lương thứ ba là đạp chiếc xe cũ ấy — vâng, chính nó, vẫn kêu cọt kẹt — lên con dốc đầu làng, chở cha ra đồng thăm ruộng lúa mới. Cha ngồi sau, tay vịn yên xe, cười khà khà: "Xe này chở được cả hai thế hệ nhà mình đấy con ạ." Tôi đạp chậm thôi, vì tôi biết, có những hành trình càng chậm càng quý. Và tiếng chuông khàn khàn năm xưa, giờ nghe lại, trong trẻo lạ thường.')
    ]
  },
  {
    id: 'bk-pho-mua', slug: 'pho-mua-thang-sau', title: 'Phố Mưa Tháng Sáu', genre: 'Tản văn',
    authorId: 'u-thaonguyen', coverTemplate: 'troi-som', coverImage: '', effect: 'rainbow', hearts: 216, status: 'published',
    createdAt: '2026-11-05', reviewNote: '',
    synopsis: 'Những trang tản văn về cơn mưa đầu mùa trên con phố nhỏ: hàng quán trú mưa, mùi đất ẩm, tiếng rao chiều và những người xa lạ bỗng trở nên thân quen dưới một mái hiên.',
    blocks: [
      D('Tháng Sáu về bằng một cơn mưa. Không báo trước, không rào đón, mưa đến như một vị khách quen lâu ngày không gặp, gõ lên mái tôn những ngón tay rộn ràng rồi ở lại suốt cả buổi chiều.'),
      P('Con phố nhỏ nơi tôi sống có một thói quen kỳ lạ: cứ mưa xuống là mọi người bỗng chậm lại. Bác bán xôi dời gánh vào mái hiên, nhóm học sinh trú mưa dưới tán cây cơm nguội cười nói râm ran, còn ông cụ bán báo thì thong thả kéo chiếc ghế nhựa ra sát mép hiên, nhìn mưa như nhìn một bộ phim đã thuộc lòng mà vẫn muốn xem lại.'),
      P('Tôi thích mùi mưa tháng Sáu. Đó là mùi của đất khô gặp nước, mùi lá ổi trong vườn nhà ai ướt đẫm, mùi khói bếp nhà bên quyện vào hơi ẩm bay lên từ mặt đường nóng. Các nhà văn hay gọi đó là mùi của ký ức, còn tôi chỉ thấy nó giống mùi của những buổi chiều bà nội còn sống, khi hai bà cháu ngồi ở thềm nhà, nghe mưa rơi và ăn bắp luộc.'),
      H('Dưới một mái hiên'),
      P('Có lần trú mưa, tôi đứng cạnh một cô gái lạ. Cô ôm bó hoa cúc trắng đã ướt một nửa, lo lắng nhìn đồng hồ. Mưa không có dấu hiệu ngớt. Tôi đưa cô chiếc ô của mình — chiếc ô duy nhất — rồi chạy ù về nhà trong mưa, ướt như chuột lột. Mẹ mắng tôi một trận nên thân. Nhưng suốt tối hôm đó, tôi cứ mỉm cười một mình, vì tôi biết ở đâu đó trong thành phố này, có một bó hoa cúc đã về đến nhà khô ráo.'),
      P('Mưa tháng Sáu dạy tôi rằng thành phố không lạnh lùng như người ta vẫn nói. Nó chỉ vội thôi. Và đôi khi, cần một cơn mưa đủ lớn để tất cả cùng dừng lại dưới một mái hiên, nhìn nhau, và nhận ra rằng hóa ra mình đã đi qua nhau mỗi ngày mà chưa từng chào nhau một tiếng.'),
      P('Chiều nay trời lại sắp mưa. Tôi nghe tiếng lá xào xạc ngoài cửa sổ, ngửi thấy mùi đất ẩm quen thuộc đang đến gần. Tôi pha sẵn một ấm trà, mở cửa hiên, và chờ — chờ cơn mưa đầu mùa ghé qua phố nhỏ, như chờ một người bạn cũ hứa sẽ quay lại mỗi độ tháng Sáu về.')
    ]
  },
  {
    id: 'bk-cua-so', slug: 'ghi-chep-ben-o-cua-so-lop-hoc', title: 'Ghi Chép Bên Ô Cửa Sổ Lớp Học', genre: 'Tùy bút',
    authorId: 'u-giahan', coverTemplate: 'xanh-ngoc', coverImage: '', effect: 'sunbeams', hearts: 97, status: 'published',
    createdAt: '2026-10-28', reviewNote: '',
    synopsis: 'Những mẩu ghi chép ngắn của một học sinh lớp 10 ngồi cạnh cửa sổ: cây bàng ngoài sân, những đám mây hình thù kỳ lạ, và bài học về cách quan sát thế giới chậm lại.',
    blocks: [
      H('Mẩu một — Chỗ ngồi cạnh cửa sổ'),
      D('Tôi ngồi ở bàn ba, dãy trong cùng, ngay cạnh ô cửa sổ nhìn ra sân trường. Thầy cô bảo chỗ ngồi này dễ làm học sinh mất tập trung. Tôi không cãi. Nhưng tôi muốn nói rằng chính ô cửa sổ ấy đã dạy tôi một môn học không có trong thời khóa biểu: môn học của sự quan sát.'),
      P('Từ chỗ ngồi này, tôi nhìn thấy cây bàng già thay lá bốn lần trong năm học. Tháng Chín, lá xanh mướt. Tháng Mười Một, lá chuyển vàng từng mảng như ai đốt lửa trên cao. Tháng Hai, cây trơ trụi, khẳng khiu, đứng im lìm trong gió bấc mà không hề run. Rồi tháng Tư, những chồi non đầu tiên nhú lên, nhỏ xíu và can đảm. Tôi ghi hết vào cuốn sổ tay, kèm ngày tháng, như ghi nhật ký cho một người bạn không biết nói.'),
      H('Mẩu hai — Những đám mây có hình thù'),
      P('Giờ Sinh hoạt lớp chiều thứ Sáu, trong lúc cả lớp bàn về kế hoạch dã ngoại, tôi nhìn ra ngoài và thấy một đám mây giống hệt con thuyền buồm. Nó trôi chậm qua nóc nhà thể chất, qua cột cờ, rồi tan dần thành những sợi mỏng. Tôi tự hỏi có ai trong lớp cũng đang nhìn nó không. Chắc là không. Nhưng không sao — có những vẻ đẹp chỉ cần một người nhìn thấy là đủ để nó tồn tại trọn vẹn.'),
      P('Bạn cùng bàn của tôi — một người chỉ tin vào điểm số và bảng xếp hạng — từng cười khi thấy cuốn sổ ghi chép của tôi. "Ghi mây với lá thì được mấy điểm?" Tôi đáp: "Không điểm nào cả. Nhưng mười năm nữa, khi cậu quên hết công thức, cậu sẽ nhớ gì về lớp học này?" Bạn tôi im lặng. Tuần sau, tôi thấy bạn ấy cũng nhìn ra cửa sổ lâu hơn thường lệ trong giờ ra chơi.'),
      H('Mẩu ba — Lời kết cho năm học'),
      P('Năm học sắp hết. Tôi sẽ chuyển lên lớp trên, ngồi ở một phòng học khác, có thể không còn cạnh cửa sổ nữa. Tôi viết những dòng cuối này để cảm ơn một ô cửa kính cũ, một cây bàng già và những đám mây vô danh — những người thầy thầm lặng đã dạy tôi rằng thế giới không chỉ nằm trong trang sách. Nó ở ngay ngoài kia, sau lớp kính mỏng, chờ một đôi mắt chịu dừng lại và ngắm nhìn.')
    ]
  },
  {
    id: 'bk-doc-sach', slug: 'doc-sach-trong-thoi-dai-man-hinh', title: 'Đọc Sách Trong Thời Đại Màn Hình', genre: 'Nghị luận',
    authorId: 'u-thanhtung', coverTemplate: 'kem-nang', coverImage: '', effect: 'fireflies', hearts: 154, status: 'published',
    createdAt: '2026-10-20', reviewNote: '',
    synopsis: 'Bài nghị luận xã hội bàn về thói quen đọc của giới trẻ giữa thời đại thông báo và video ngắn: màn hình không phải kẻ thù của sách, nhưng sự chú ý bị chia nhỏ mới là điều đáng lo.',
    blocks: [
      H('Mở bài'),
      D('Mỗi ngày, một học sinh trung bình chạm vào điện thoại hàng trăm lần. Trong khi đó, theo nhiều khảo sát về văn hóa đọc, thời gian đọc sách giấy của giới trẻ đang giảm dần qua từng năm. Phải chăng cuốn sách — người bạn đồng hành của nhân loại suốt nhiều thế kỷ — đang thua cuộc trước màn hình phát sáng? Bài viết này cho rằng vấn đề không nằm ở màn hình, mà nằm ở cách chúng ta đang đánh mất khả năng chú ý sâu.'),
      H('Luận điểm một — Màn hình không phải là kẻ thù'),
      P('Trước hết, cần công bằng với công nghệ. Chính màn hình đã đưa sách đến với nhiều người hơn bao giờ hết: sách điện tử, sách nói, các thư viện số miễn phí giúp một học sinh ở vùng xa cũng có thể đọc những tác phẩm kinh điển của thế giới. Nhiều bạn trẻ bắt đầu yêu văn học từ những đoạn trích ngắn được chia sẻ trên mạng xã hội. Như vậy, màn hình tự nó không xấu; nó chỉ là một phương tiện, và phương tiện thì vô tội.'),
      H('Luận điểm hai — Điều đáng lo là sự chú ý bị chia nhỏ'),
      P('Tuy nhiên, điều đáng bàn là thói quen tiếp nhận thông tin theo từng mảnh vụn. Video mười lăm giây, tin tức dạng tiêu đề, bình luận hai dòng — tất cả huấn luyện bộ não quen với sự thỏa mãn tức thì. Trong khi đó, một cuốn tiểu thuyết đòi hỏi người đọc kiên nhẫn đi qua hàng chục trang dẫn nhập trước khi câu chuyện thật sự mở ra. Khi khả năng kiên nhẫn suy giảm, sách không bị ghét bỏ; sách bị "để dành" — và cái "để dành" ấy kéo dài vô hạn.'),
      P('Bên cạnh đó, việc đọc trên cùng một thiết bị với mạng xã hội khiến sự tập trung liên tục bị ngắt quãng bởi thông báo. Một chương sách bị cắt thành mười mảnh bởi mười lần rung máy thì không còn là trải nghiệm đọc nữa, mà là sự lướt qua chữ nghĩa.'),
      H('Kết bài'),
      P('Vậy giải pháp không phải là đập bỏ điện thoại hay hoài cổ về một thời "chưa có mạng". Giải pháp nằm ở kỷ luật chú ý của mỗi người: dành riêng một khoảng thời gian không thông báo cho sách, bắt đầu từ mười lăm phút mỗi ngày, chọn những cuốn sách thật sự chạm đến mình thay vì chạy theo trào lưu. Sách và màn hình hoàn toàn có thể chung sống, miễn là con người còn giữ được quyền quyết định đôi mắt và tâm trí mình sẽ ở lại lâu với điều gì. Bởi cuối cùng, câu hỏi không phải là "đọc trên giấy hay trên màn hình", mà là "ta còn đọc sâu được nữa hay không".')
    ]
  },
  {
    id: 'bk-thu-vien', slug: 'mot-buoi-chieu-o-thu-vien', title: 'Một Buổi Chiều Ở Thư Viện', genre: 'Kịch ngắn',
    authorId: 'u-ngoclinh', coverTemplate: 'hong-dao', coverImage: '', effect: 'butterflies', hearts: 88, status: 'published',
    createdAt: '2026-10-12', reviewNote: '',
    synopsis: 'Vở kịch ngắn một màn: hai học sinh tình cờ cùng với tay lấy cuốn sách cuối cùng trên kệ thư viện trường, và một buổi chiều cãi nhau — rồi hiểu nhau — bắt đầu từ đó.',
    blocks: [
      STG('Màn một. Thư viện trường, buổi chiều cuối thu. Ánh nắng xiên qua cửa sổ cao. Kệ sách gỗ chạy dọc sân khấu. Tiếng lật sách khẽ khàng.'),
      DLG('HÀ', 'Cuốn này… là cuốn cuối cùng trên kệ. Và tôi với tay trước.'),
      DLG('NAM', 'Cậu với tay trước, nhưng tôi đã đăng ký mượn từ tuần trước. Tên tôi còn ghi trong sổ của cô thủ thư đây này.'),
      DLG('HÀ', '(giữ chặt cuốn sách) Đăng ký miệng không tính. Trong thư viện, ai cầm được sách trước, người đó thắng.'),
      DLG('NAM', 'Thắng? Đây là thư viện chứ có phải sàn đấu đâu. Mà cậu cần cuốn này làm gì? Ngày mai thi Văn rồi, cậu định đọc một đêm hết ba trăm trang à?'),
      DLG('HÀ', '(im lặng một lúc) Không phải để thi. Cuốn này… bà ngoại tôi dịch. Bản in này là bản cuối cùng còn lại trong trường. Tôi muốn đọc lại lời đề tặng bà viết cho mẹ tôi.'),
      STG('Nam buông tay khỏi cuốn sách. Tiếng chuông báo hết giờ mượn sách vang lên xa xa.'),
      DLG('NAM', '(dịu giọng) Vậy thì… cậu đọc trước đi. Nhưng có một điều kiện.'),
      DLG('HÀ', 'Điều kiện gì?'),
      DLG('NAM', 'Đọc xong, kể lại cho tôi nghe đoạn hay nhất. Tôi thi Văn dở lắm, mà nghe người ta kể chuyện thì tôi nhớ dai. Coi như… hai đứa cùng mượn một cuốn sách.'),
      DLG('HÀ', '(mỉm cười, lần đầu tiên) Được. Nhưng cậu phải hứa là nghe cho hết, không được ngủ gật.'),
      DLG('NAM', 'Hứa. À mà này — bà cậu dịch sách hay thế, sao cậu không kể cho cả lớp nghe từ đầu năm?'),
      DLG('HÀ', 'Vì có những chuyện quý, người ta chỉ kể cho người chịu ngồi lại đến cuối buổi chiều.'),
      STG('Hai người cùng ngồi xuống bậc thềm trước kệ sách. Hà mở trang đầu tiên. Ánh nắng chiều dịch dần trên bìa sách. Màn hạ chậm.')
    ]
  }
];

const SEED_NOTES = {
  'chiec-xe-dap-cu-cua-cha': [
    { name: 'Khánh Vy — 11A3', text: 'Đọc đến đoạn bác Tư từ chối mua xe mà em khóc ngay trong giờ tự học. Cảm ơn anh Bảo đã viết một câu chuyện tử tế như thế này.', date: '15/11/2026' },
    { name: 'Thầy Minh Tuấn', text: 'Truyện có cấu trúc chặt, chi tiết chiếc chuông khàn mở đầu và kết thúc tạo vòng tròn rất đẹp. Đáng đọc cho cả lớp nghe.', date: '17/11/2026' }
  ],
  'nang-som-tren-san-truong': [
    { name: 'Hoàng Nam — 10A1', text: 'Bài thơ "Lời chưa nói" hay quá chị ơi, em cũng có một con hạc giấy trong ngăn cặp.', date: '20/11/2026' }
  ],
  'pho-mua-thang-sau': [
    { name: 'Diệu Linh — 12A4', text: 'Đọc xong chỉ muốn chạy ra phố chờ một cơn mưa tháng Sáu.', date: '08/11/2026' }
  ]
};

module.exports = { SEED_USERS, SEED_BOOKS, SEED_NOTES };
