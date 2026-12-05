export type ChapterId =
  | "story-0205"
  | "oneplace"
  | "tayninh"
  | "travinh"
  | "menu";

export type PhinDrinkVariant =
  | "phin-sua-da"
  | "phin-bac-xiu"
  | "phin-sua-tuoi"
  | "phin-den-khong-duong"
  | "phin-den-duong-nau"
  | "phin-kem-muoi"
  | "tra-cuc-mat-ong"
  | "tra-sen-travinh"
  | "tra-atiso-do"
  | "tra-bi-dao-la-dua"
  | "tra-sa-tac"
  | "tra-thao-moc"
  | "khac-dua-sap-travinh"
  | "khac-mang-cau-tayninh"
  | "khac-thot-not-sua"
  | "khac-tac-xi-muoi-tayninh"
  | "khac-tra-duong"
  | "khac-sam-dua";

export interface TastingNoteBar {
  label: string;
  value: number;
}

export interface HotspotSpec {
  label: string;
  value: string;
}

export interface SceneryLandmark {
  id: string;
  region: "tay-ninh" | "tra-vinh";
  side: "left" | "right";
  chapterBadge: string;
  coordinates: string;
  title: string;
  shortTag: string;
  subtitle: string;
  imageUrl: string;
  originMeta: string;
  story: string;
  specs: HotspotSpec[];
  tastingNotes: TastingNoteBar[];
  ctaLabel: string;
  ctaHref: string;
}

export interface StoryChapter {
  id: ChapterId;
  indexLabel: string;
  eyebrow: string;
  title: string;
  copy: string;
}

export interface PhinMenuItem {
  id: PhinDrinkVariant;
  category?: "coffee" | "tea" | "other";
  name: string;
  subtitle: string;
  notes: string;
  price: string;
  volume: string;
  badge: string;
  /** Visual colors inside the branded 0205 cup */
  palette: {
    topColor: string;
    midColor: string;
    bottomColor: string;
    foamColor?: string;
    hasIce?: boolean;
    accentColor: string;
    useDarkInk?: boolean;
  };
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "story-0205",
    indexLabel: "01",
    eyebrow: "01 / KHỞI NGUỒN 0205",
    title: "0205 - Nơi Hai Quê Hương Đan Lại",
    copy: "Lấy cảm hứng từ nắng gió Tây Ninh, nét trầm lắng Trà Vinh và những tháng ngày hai đứa sinh viên đi làm thêm phục vụ, chạy Grab để chắt chiu mở nên quán nhỏ này.",
  },
  {
    id: "oneplace",
    indexLabel: "01",
    eyebrow: "01 / S, ONE PIECE — WHERE OUR STORY BEGINS",
    title: "Hai Miền Đất, Một Điểm Hẹn",
    copy: "Hai hành trình từ Tây Ninh và Trà Vinh gặp nhau ngay giữa một mái nhà 0205. Mỗi sáng mở cửa, tụi mình tự tay châm nước sôi lên từng chiếc phin nhôm, đợi giọt cà phê rơi chậm và giữ trọn sự thật thà trong từng câu chuyện — bởi chính từ chiếc phin nhỏ này, câu chuyện của tụi mình và bạn bắt đầu.",
  },
  {
    id: "tayninh",
    indexLabel: "02",
    eyebrow: "02 / TÂY NINH - NẮNG GIÓ MIỀN ĐÔNG",
    title: "Núi Bà Đen & Tuyến Cáp Treo",
    copy: "Dáng núi Bà Đen sừng sững giữa biển mây sớm, tuyến cáp treo vắt qua sườn dốc và những cánh đồng bình dị — nơi nuôi lớn ước mơ mộc mạc của đứa con Tây Ninh.",
  },
  {
    id: "travinh",
    indexLabel: "03",
    eyebrow: "03 / TRÀ VINH - DI SẢN SÔNG NƯỚC",
    title: "Mái Chùa Khmer & Ao Sen",
    copy: "Dưới tán cây dầu trăm năm, mái chùa cổ kính soi bóng mặt ao sen tĩnh lặng — dạy cho đứa con Trà Vinh sự điềm đạm, thật thà và bền bỉ trong từng việc nhỏ.",
  },
  {
    id: "menu",
    indexLabel: "05",
    eyebrow: "05 / MENU",
    title: "Mời Bạn Chạm Vị Hai Miền",
    copy: "Từ cà phê phin rang mộc giữ trọn độ đậm đà qua các dòng phin sữa đá, bạc xỉu, sữa tươi, đen không đường đến những ly trà thanh nhiệt dịu mát — hoa cúc, sen Trà Vinh, atiso đỏ, bí đao lá dứa và thảo mộc nhẹ bụng.",
  },
];

export const TAY_NINH_PLACES: SceneryLandmark[] = [
  {
    id: "tn-nui-ba-den",
    region: "tay-ninh",
    side: "left",
    chapterBadge: "TÂY NINH • ĐỊA DANH 01 / 03",
    coordinates: "11°22'N 106°10'E • ĐỘ CAO 986M",
    title: "Núi Bà Đen & Tuyến Cáp Treo",
    shortTag: "Núi Bà Đen & Cáp Treo",
    subtitle: "Nóc nhà Nam Bộ giữa biển mây sớm",
    imageUrl: "/images/places/tayninh-nuibaden.webp",
    originMeta: "Phường Ninh Sơn, TP. Tây Ninh — Biểu tượng trên họa tiết 0205",
    story:
      "Ngọn núi cao nhất miền Nam sừng sững giữa đồng bằng, nổi tiếng với hệ thống cáp treo xuyên mây lên chùa Bà và đỉnh Vân Sơn lộng gió. Nhìn thấy đỉnh núi là nhớ cảm giác sáng sớm chạy xe đi học, đi làm giữa nắng gió quê nhà.",
    specs: [
      { label: "Độ cao đỉnh", value: "986 m (cao nhất Nam Bộ)" },
      { label: "Điểm nhấn", value: "Chùa Bà & Cáp treo Vân Sơn" },
      { label: "Thời điểm đẹp", value: "Bình minh săn mây 05:30 – 07:30" },
      { label: "Gắn với 0205", value: "Họa tiết núi non mạn trái" },
    ],
    tastingNotes: [
      { label: "Khoáng đạt & hùng vĩ", value: 95 },
      { label: "Không khí mát lành", value: 90 },
      { label: "Dấu ấn quê hương", value: 96 },
    ],
    ctaLabel: "Thử Phin Đen Đậm Vị",
    ctaHref: "/menu",
  },
  {
    id: "tn-toa-thanh",
    region: "tay-ninh",
    side: "left",
    chapterBadge: "TÂY NINH • ĐỊA DANH 02 / 03",
    coordinates: "11°17'N 106°09'E • KIẾN TRÚC 1933",
    title: "Tòa Thánh Cao Đài Tây Ninh",
    shortTag: "Tòa Thánh Tây Ninh",
    subtitle: "Quần thể kiến trúc tôn giáo độc bản",
    imageUrl: "/images/places/tayninh-toathanh.webp",
    originMeta: "Thị xã Hòa Thành, Tây Ninh — Công trình biểu tượng miền Đông",
    story:
      "Khởi công từ năm 1933, Tòa Thánh Tây Ninh gây ấn tượng mạnh với hai lầu chuông đối xứng, những hàng cột rồng chạm khắc tinh xảo và bảng màu vàng kem – hồng gạch dịu mắt dưới nắng chiều.",
    specs: [
      { label: "Khởi lập", value: "Năm 1933 (Chính điện 1955)" },
      { label: "Kiến trúc", value: "Giao thoa Á – Âu độc đáo" },
      { label: "Không gian", value: "Quảng trường rộng & Hàng dầu xanh" },
      { label: "Nghi lễ nổi bật", value: "Đại lễ Hội Yến Diêu Trì Cung" },
    ],
    tastingNotes: [
      { label: "Độ tinh xảo kiến trúc", value: 96 },
      { label: "Sự trang nghiêm tĩnh tại", value: 93 },
      { label: "Giá trị lịch sử vùng đất", value: 94 },
    ],
    ctaLabel: "Đặt bàn tại 0205",
    ctaHref: "#reservation",
  },
  {
    id: "tn-ho-dau-tieng",
    region: "tay-ninh",
    side: "left",
    chapterBadge: "TÂY NINH • ĐỊA DANH 03 / 03",
    coordinates: "11°25'N 106°22'E • DIỆN TÍCH 27.000 HA",
    title: "Hồ Dầu Tiếng Soi Bóng Núi Bà",
    shortTag: "Hồ Dầu Tiếng",
    subtitle: "Mặt hồ bình yên lớn nhất Đông Nam Bộ",
    imageUrl: "/images/places/tayninh-dautieng.webp",
    originMeta: "Huyện Dương Minh Châu, Tây Ninh — Hoàng hôn bên bờ hồ",
    story:
      "Mặt hồ mênh mông phẳng lặng như gương soi trọn bóng dáng Núi Bà Đen từ xa. Khi chiều xuống, những triền cỏ xanh và rặng cây ngập nước nhuộm ánh vàng mật ong đầy thư thái.",
    specs: [
      { label: "Quy mô mặt nước", value: "27.000 ha (1,58 tỷ m³)" },
      { label: "Trải nghiệm", value: "Ngắm hoàng hôn & Chèo SUP" },
      { label: "Cảnh quan", value: "Nhìn trực diện đỉnh Núi Bà Đen" },
      { label: "Không khí", value: "Gió hồ lộng mát quanh năm" },
    ],
    tastingNotes: [
      { label: "Sự bình yên & rộng mở", value: 96 },
      { label: "Sắc vàng hoàng hôn", value: 91 },
      { label: "Chất thơ thiên nhiên", value: 93 },
    ],
    ctaLabel: "Menu",
    ctaHref: "/menu",
  },
];

export const TRA_VINH_PLACES: SceneryLandmark[] = [
  {
    id: "tv-chua-ang",
    region: "tra-vinh",
    side: "right",
    chapterBadge: "TRÀ VINH • ĐỊA DANH 01 / 03",
    coordinates: "09°55'N 106°20'E • KHỞI LẬP NĂM 990",
    title: "Chùa Âng (Wat Angkorajaborey)",
    shortTag: "Chùa Âng Cổ Tự",
    subtitle: "Ngôi chùa Khmer cổ kính hơn một thiên niên kỷ",
    imageUrl: "/images/places/travinh-chuaang.webp",
    originMeta: "Phường 8, TP. Trà Vinh — Biểu tượng trên họa tiết 0205",
    story:
      "Nằm trong cụm danh thắng Ao Bà Om, Chùa Âng lưu giữ tinh hoa kiến trúc Angkor với mái ngói nhiều tầng uốn lượn, tượng thần Krũd – Naga chạm trổ tỉ mỉ và bóng cây dầu cổ thụ rợp mát quanh năm.",
    specs: [
      { label: "Niên đại", value: "Hơn 1.000 năm tuổi (năm 990)" },
      { label: "Kiến trúc", value: "Phật giáo Nam tông Khmer" },
      { label: "Xếp hạng", value: "Di tích lịch sử văn hóa Quốc gia" },
      { label: "Gắn với 0205", value: "Họa tiết mái chùa mạn phải" },
    ],
    tastingNotes: [
      { label: "Chiều sâu di sản Khmer", value: 97 },
      { label: "Nét chạm khắc tinh tế", value: 94 },
      { label: "Sự tĩnh lặng cổ tự", value: 95 },
    ],
    ctaLabel: "Thử Phin Bạc Xỉu Dịu Ngọt",
    ctaHref: "/menu",
  },
  {
    id: "tv-ao-ba-om",
    region: "tra-vinh",
    side: "right",
    chapterBadge: "TRÀ VINH • ĐỊA DANH 02 / 03",
    coordinates: "09°55'N 106°19'E • AO VUÔNG DI SẢN",
    title: "Ao Bà Om & Rừng Cây Dầu Trăm Năm",
    shortTag: "Ao Bà Om & Hồ Sen",
    subtitle: "Hồ nước vuông phẳng lặng giữa rễ cây cổ thụ",
    imageUrl: "/images/places/travinh-aobaom.webp",
    originMeta: "Phường 8, TP. Trà Vinh — Thắng cảnh cấp Quốc gia",
    story:
      "Ao Bà Om có hình dáng gần vuông độc đáo, mặt hồ đầy lá sen và hoa súng soi bóng hàng trăm gốc dầu cổ thụ có bộ rễ nổi uốn lượn kỳ vĩ. Mỗi độ nhớ quê, chỉ cần nghĩ đến bóng cây râm mát ở đây là thấy lòng dịu lại.",
    specs: [
      { label: "Hình dáng hồ", value: "300m × 500m (Ao Vuông)" },
      { label: "Thảm thực vật", value: "Hơn 500 cây sao, dầu cổ thụ" },
      { label: "Lễ hội", value: "Ok-Om-Bok (Lễ Cúng Trăng)" },
      { label: "Cảm hứng vị", value: "Phin Sữa Tươi thanh mát 0205" },
    ],
    tastingNotes: [
      { label: "Hương sen mát lành", value: 95 },
      { label: "Bóng mát cổ thụ", value: 93 },
      { label: "Bản sắc lễ hội Khmer", value: 91 },
    ],
    ctaLabel: "Đặt bàn tại 0205",
    ctaHref: "#reservation",
  },
  {
    id: "tv-chua-hang",
    region: "tra-vinh",
    side: "right",
    chapterBadge: "TRÀ VINH • ĐỊA DANH 03 / 03",
    coordinates: "09°53'N 106°21'E • KOMPÔNG CHRÂY",
    title: "Chùa Hang (Kompông Chrây)",
    shortTag: "Chùa Hang Trà Vinh",
    subtitle: "Cổng vòm cổ kính & Xưởng điêu khắc gỗ",
    imageUrl: "/images/places/travinh-chuahang.webp",
    originMeta: "Thị trấn Châu Thành, Trà Vinh — Bến cây đa yên bình",
    story:
      "Nổi tiếng với chiếc cổng phụ xây vòm cuốn sâu như hang động, Chùa Hang ẩn mình giữa khu rừng sinh thái đầy tiếng chim và là nơi các nghệ nhân thổi hồn vào từng gốc gỗ lũa thành tượng điêu khắc sống động.",
    specs: [
      { label: "Tên Khmer", value: "Kompông Chrây (Bến cây đa)" },
      { label: "Điểm đặc biệt", value: "Cổng vòm 3 cửa tựa hang đá" },
      { label: "Nghệ thuật", value: "Xưởng điêu khắc gốc rễ cổ thụ" },
      { label: "Không gian", value: "Vườn chim & rừng cây yên tĩnh" },
    ],
    tastingNotes: [
      { label: "Vẻ đẹp mộc mạc cổ xưa", value: 94 },
      { label: "Nghệ thuật thủ công gỗ", value: 92 },
      { label: "Hòa quyện thiên nhiên", value: 95 },
    ],
    ctaLabel: "Menu",
    ctaHref: "/menu",
  },
];

export const PHIN_MENU: PhinMenuItem[] = [
  {
    id: "phin-sua-da",
    name: "Phin Sữa Đá 0205",
    subtitle: "Cốt phin rang mộc • Sữa đặc ủ lạnh • Đá tinh khiết",
    notes: "Đậm vị cacao nướng, ngọt dịu kéo dài, chuẩn gu sáng của hai đứa",
    price: "35.000₫",
    volume: "360 ml",
    badge: "Bán chạy nhất",
    palette: {
      topColor: "#4A2916",
      midColor: "#7F4D2A",
      bottomColor: "#EED7B4",
      foamColor: "#C8955E",
      hasIce: true,
      accentColor: "#855326",
    },
  },
  {
    id: "phin-bac-xiu",
    name: "Phin Bạc Xỉu",
    subtitle: "3 tầng sữa tươi & sữa đặc • Chấm nhẹ cốt phin thơm",
    notes: "Béo mịn êm ái, thơm mùi cà phê thoảng nhẹ rất dễ uống",
    price: "39.000₫",
    volume: "360 ml",
    badge: "Nhẹ nhàng",
    palette: {
      topColor: "#A97144",
      midColor: "#F6EDE0",
      bottomColor: "#E8CCA3",
      foamColor: "#D9A978",
      hasIce: true,
      accentColor: "#855326",
    },
  },
  {
    id: "phin-sua-tuoi",
    name: "Phin Sữa Tươi",
    subtitle: "Cốt phin nhỏ giọt chậm • Sữa tươi thanh trùng không đường",
    notes: "Cân bằng giữa vị đắng thanh và độ ngậy tự nhiên của sữa tươi",
    price: "39.000₫",
    volume: "360 ml",
    badge: "Ít ngọt",
    palette: {
      topColor: "#633A20",
      midColor: "#EFE4D4",
      bottomColor: "#FAF4EA",
      foamColor: "#B78452",
      hasIce: true,
      accentColor: "#4B664C",
    },
  },
  {
    id: "phin-den-khong-duong",
    name: "Phin Đen Không Đường",
    subtitle: "100% cốt phin nguyên bản • Pha nóng hoặc đá đập",
    notes: "Hương sô-cô-la đen, hậu vị sạch và tỉnh táo trọn buổi",
    price: "29.000₫",
    volume: "280 ml",
    badge: "Nguyên bản",
    palette: {
      topColor: "#2B170D",
      midColor: "#1B0E07",
      bottomColor: "#140A05",
      foamColor: "#8C5932",
      hasIce: true,
      accentColor: "#1C100A",
    },
  },
  {
    id: "phin-den-duong-nau",
    name: "Phindi Hạnh Nhân",
    subtitle: "Cốt phin truyền thống • Nước đường mía thô thắng gừng nhẹ",
    notes: "Ngọt thanh hương mía nướng, giữ nguyên độ dày của cà phê phin",
    price: "32.000₫",
    volume: "320 ml",
    badge: "Thân quen",
    palette: {
      topColor: "#361C0E",
      midColor: "#542913",
      bottomColor: "#934D1E",
      foamColor: "#AD6A36",
      hasIce: true,
      accentColor: "#9E3228",
    },
  },
  {
    id: "phin-kem-muoi",
    name: "Phin Kem Muối",
    subtitle: "Cốt phin đậm • Lớp kem phô mai muối biển đánh tay mỗi sáng",
    notes: "Mặn nhẹ đầu môi, hòa quyện vị đắng bùi của cà phê phin",
    price: "42.000₫",
    volume: "360 ml",
    badge: "Đặc biệt",
    palette: {
      topColor: "#4B2A16",
      midColor: "#6D3F22",
      bottomColor: "#8B522D",
      foamColor: "#FBF5EB",
      hasIce: true,
      accentColor: "#855326",
    },
  },
];

export const TEA_MENU: PhinMenuItem[] = [
  {
    id: "tra-cuc-mat-ong",
    category: "tea",
    name: "Trà Hoa Cúc Mật Ong Táo Đỏ",
    subtitle: "Hoa cúc vàng ủ ấm • Mật ong hoa nhãn • Táo đỏ lát mỏng",
    notes: "Thanh nhiệt dịu mắt, hương hoa thoang thoảng và hậu ngọt nhẹ rất dễ uống",
    price: "35.000₫",
    volume: "450 ml",
    badge: "Thanh nhiệt",
    palette: {
      topColor: "#F2CF6E",
      midColor: "#DDA13A",
      bottomColor: "#AE6D19",
      foamColor: "#FCE394",
      hasIce: true,
      accentColor: "#855326",
      useDarkInk: true,
    },
  },
  {
    id: "tra-sen-travinh",
    category: "tea",
    name: "Trà Sen Ngọc Diệp Trà Vinh",
    subtitle: "Trà xanh ủ lạnh • Nhụy sen đồng quê • Củ năng giòn mát",
    notes: "Thơm hương sen thanh tao, uống mát lành và êm bụng suốt cả ngày",
    price: "39.000₫",
    volume: "450 ml",
    badge: "Đặc trưng Trà Vinh",
    palette: {
      topColor: "#BBD5B4",
      midColor: "#7EA87D",
      bottomColor: "#4B754E",
      foamColor: "#DCEAD6",
      hasIce: true,
      accentColor: "#4B664C",
      useDarkInk: true,
    },
  },
  {
    id: "tra-atiso-do",
    category: "tea",
    name: "Trà Atiso Đỏ Hoa Hồng",
    subtitle: "Đài atiso đỏ ủ lạnh • Nụ hoa hồng khô • Đường phèn thanh",
    notes: "Vị chua thanh dịu nhẹ, giải nhiệt tức thì mà không gắt cổ họng",
    price: "35.000₫",
    volume: "450 ml",
    badge: "Dịu mát",
    palette: {
      topColor: "#D86A70",
      midColor: "#A83640",
      bottomColor: "#6B1C25",
      foamColor: "#ED9B9E",
      hasIce: true,
      accentColor: "#9E3228",
    },
  },
  {
    id: "tra-bi-dao-la-dua",
    category: "tea",
    name: "Trà Bí Đao Lá Dứa Hạt Chia",
    subtitle: "Bí đao nấu chậm cùng thục địa • Lá dứa tươi • Hạt chia",
    notes: "Thơm mùi lá dứa mộc mạc, thanh mát giải nhiệt cực kỳ dễ chịu",
    price: "32.000₫",
    volume: "450 ml",
    badge: "Mộc mạc",
    palette: {
      topColor: "#B7804A",
      midColor: "#7F4F24",
      bottomColor: "#49280F",
      foamColor: "#D6A873",
      hasIce: true,
      accentColor: "#7F4F24",
    },
  },
  {
    id: "tra-sa-tac",
    category: "tea",
    name: "Trà Sả Tắc Hạt É Mật Rừng",
    subtitle: "Trà lài ủ lạnh • Sả tươi đập dập • Tắc xanh & hạt é",
    notes: "Mát cổ họng, thoảng hương sả dịu nhẹ giúp tỉnh táo nhẹ nhàng",
    price: "32.000₫",
    volume: "450 ml",
    badge: "Giải nhiệt",
    palette: {
      topColor: "#E5DC88",
      midColor: "#ADB45A",
      bottomColor: "#748036",
      foamColor: "#F2ECA8",
      hasIce: true,
      accentColor: "#5E6E32",
      useDarkInk: true,
    },
  },
  {
    id: "tra-thao-moc",
    category: "tea",
    name: "Trà Thảo Mộc La Hán Quả",
    subtitle: "La hán quả • Hoa cúc trắng • Kỷ tử • Long nhãn",
    notes: "Nước thảo mộc nấu chậm thanh khiết, ngọt dịu tự nhiên từ quả chín",
    price: "38.000₫",
    volume: "450 ml",
    badge: "Dưỡng lành",
    palette: {
      topColor: "#C88A4B",
      midColor: "#8C5225",
      bottomColor: "#512A0F",
      foamColor: "#E3B279",
      hasIce: true,
      accentColor: "#8C5225",
    },
  },
];

export const OTHER_MENU: PhinMenuItem[] = [
  {
    id: "khac-dua-sap-travinh",
    category: "other",
    name: "Dừa Sáp Cầu Kè Dầm Sữa",
    subtitle: "Cơm dừa sáp Cầu Kè dẻo béo • Sữa đặc • Đậu phộng rang giòn",
    notes: "Đặc sản Trà Vinh dẻo mịn tự nhiên, thơm bùi và thanh mát rất cuốn",
    price: "42.000₫",
    volume: "400 ml",
    badge: "Đặc sản Trà Vinh",
    palette: {
      topColor: "#FFFDF7",
      midColor: "#EFE3CE",
      bottomColor: "#D6BA92",
      foamColor: "#FFFFFF",
      hasIce: true,
      accentColor: "#855326",
      useDarkInk: true,
    },
  },
  {
    id: "khac-mang-cau-tayninh",
    category: "other",
    name: "Mãng Cầu Tươi Dầm Tây Ninh",
    subtitle: "Mãng cầu xiêm núi Bà dầm tay • Sữa đặc • Đường phèn thanh",
    notes: "Chua ngọt dịu tự nhiên từ trái chín nắng gió Tây Ninh, uống cực đã khát",
    price: "38.000₫",
    volume: "450 ml",
    badge: "Đặc trưng Tây Ninh",
    palette: {
      topColor: "#FAFBF4",
      midColor: "#EAE7D3",
      bottomColor: "#CFCBB0",
      foamColor: "#FFFFFF",
      hasIce: true,
      accentColor: "#4B664C",
      useDarkInk: true,
    },
  },
  {
    id: "khac-thot-not-sua",
    category: "other",
    name: "Thốt Nốt Sữa Tươi Đường Nâu",
    subtitle: "Thốt nốt tươi thái lát • Nước đường thốt nốt • Sữa tươi thanh trùng",
    notes: "Ngọt thanh hương thốt nốt miền Tây, miếng thốt nốt dẻo giòn vui miệng",
    price: "39.000₫",
    volume: "420 ml",
    badge: "Quen thuộc miền Tây",
    palette: {
      topColor: "#F5E2C3",
      midColor: "#D8A568",
      bottomColor: "#9C5A25",
      foamColor: "#FFF9EE",
      hasIce: true,
      accentColor: "#855326",
      useDarkInk: true,
    },
  },
  {
    id: "khac-tac-xi-muoi-tayninh",
    category: "other",
    name: "Tắc Xí Muội Đường Phèn Tây Ninh",
    subtitle: "Xí muội ủ thủ công • Tắc xanh tươi vắt tay • Đường phèn nấu tan",
    notes: "Mặn ngọt hài hòa chuẩn vị giải nhiệt ngày nắng rát của Tây Ninh",
    price: "32.000₫",
    volume: "450 ml",
    badge: "Giải nhiệt Tây Ninh",
    palette: {
      topColor: "#E8C374",
      midColor: "#C88A38",
      bottomColor: "#8A5117",
      foamColor: "#F5DC9B",
      hasIce: true,
      accentColor: "#9E3228",
      useDarkInk: true,
    },
  },
  {
    id: "khac-tra-duong",
    category: "other",
    name: "Trà Đường Chanh Tươi",
    subtitle: "Trà đen ủ đậm vị • Đường mía thô thắng nhẹ • Lát chanh tươi",
    notes: "Ly trà đường quen thuộc của bao buổi trưa hè, mát lạnh sảng khoái",
    price: "22.000₫",
    volume: "480 ml",
    badge: "Thân quen",
    palette: {
      topColor: "#E4A045",
      midColor: "#B8651E",
      bottomColor: "#75380B",
      foamColor: "#F5CA7A",
      hasIce: true,
      accentColor: "#855326",
      useDarkInk: true,
    },
  },
  {
    id: "khac-sam-dua",
    category: "other",
    name: "Sâm Dứa Sữa Mát",
    subtitle: "Trà sâm dứa lá nếp thơm dịu • Sữa đặc & sữa tươi • Đá tinh khiết",
    notes: "Hương lá dứa thoang thoảng béo nhẹ, gợi trọn vị ngọt lành tuổi thơ",
    price: "29.000₫",
    volume: "450 ml",
    badge: "Tuổi thơ",
    palette: {
      topColor: "#9EE2A1",
      midColor: "#58B565",
      bottomColor: "#2C7B3C",
      foamColor: "#D9F6DA",
      hasIce: true,
      accentColor: "#4B664C",
      useDarkInk: true,
    },
  },
];
