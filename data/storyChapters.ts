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
  | "tra-vai-hat-chia"
  | "tra-sen-vang-kem-muoi"
  | "tra-long-nhan-que-hoa"
  | "luc-tra-mang-cau"
  | "tra-gung-mat-ong-chanh-vang"
  | "tra-bac-ha-mat-ong"
  | "tra-ba-tuoc-cam-mat-ong"
  | "tra-le-duong-phen-ky-tu"
  | "khac-tac-xi-muoi-tayninh"
  | "khac-dua-sap-travinh"
  | "khac-sam-dua-sua"
  | "khac-mang-cau-tayninh"
  | "khac-banh-trang-tayninh"
  | "khac-banh-tet-tra-cuon"
  | "khac-matcha-latte"
  | "khac-cacao-kem-muoi"
  | "khac-cacao-sua-da"
  | "khac-soda-nhiet-doi"
  | "khac-hong-tra-tac-nha-dam";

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

export interface MenuPreviewVariant {
  label: string;
  previewImage?: string;
}

export interface PhinMenuItem {
  id: PhinDrinkVariant;
  category?: "coffee" | "tea" | "other";
  temperature?: "iced" | "hot";
  otherGroup?: "signature" | "other";
  name: string;
  subtitle: string;
  notes: string;
  price: string;
  volume: string;
  badge: string;
  previewImage?: string;
  paradeCutoutImage?: string;
  rotatingNamePrefix?: string;
  previewVariants?: MenuPreviewVariant[];
  /** Visual colors inside the branded 0205 cup */
  palette: {
    topColor: string;
    midColor: string;
    bottomColor: string;
    foamColor?: string;
    hasIce?: boolean;
    isHot?: boolean;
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
    copy: "Hai hành trình từ Tây Ninh và Trà Vinh gặp nhau ngay giữa một mái nhà 0205. Mỗi sáng mở cửa, hai đứa tự tay châm nước sôi lên từng chiếc phin nhôm, đợi giọt cà phê rơi chậm và giữ trọn sự thật thà trong từng câu chuyện — bởi chính từ chiếc phin nhỏ này, câu chuyện của 0205 và bạn bắt đầu.",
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
    copy: "Từ Đặc trưng rang mộc giữ trọn độ đậm đà qua các dòng phin sữa đá, bạc xỉu, sữa tươi, đen không đường đến những ly trà thanh nhiệt dịu mát — hoa cúc, sen Trà Vinh, atiso đỏ, bí đao lá dứa và thảo mộc nhẹ bụng.",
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
    imageUrl: "/assets/images/places/tayninh-nuibaden.webp",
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
    imageUrl: "/assets/images/places/tayninh-toathanh.webp",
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
    imageUrl: "/assets/images/places/tayninh-dautieng.webp",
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
    imageUrl: "/assets/images/places/travinh-chuaang.webp",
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
    imageUrl: "/assets/images/places/travinh-aobaom.webp",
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
    imageUrl: "/assets/images/places/travinh-chuahang.webp",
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
    name: "Phin Sữa Đá",
    subtitle: "Cốt phin rang mộc • Sữa đặc ủ lạnh • Đá tinh khiết",
    notes: "Đậm vị cacao nướng, ngọt dịu kéo dài, chuẩn gu sáng của hai đứa",
    price: "35.000₫",
    volume: "360 ml",
    badge: "Bán chạy nhất",
    previewImage: "/assets/images/menu/menu-phin-sua-da.webp",
    paradeCutoutImage: "/assets/images/menu/parade/parade-phin-sua-da.webp",
    palette: {
      topColor: "#4A2916",
      midColor: "#7F4D2A",
      bottomColor: "#EED7B4",
      foamColor: "#C8955E",
      hasIce: true,
      accentColor: "#B57F4A",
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
    previewImage: "/assets/images/menu/menu-phin-bac-xiu.webp",
    paradeCutoutImage: "/assets/images/menu/parade/parade-phin-bac-xiu.webp",
    palette: {
      topColor: "#A97144",
      midColor: "#F6EDE0",
      bottomColor: "#E8CCA3",
      foamColor: "#D9A978",
      hasIce: true,
      accentColor: "#C9935B",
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
    previewImage: "/assets/images/menu/menu-phin-sua-tuoi.webp",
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
    name: "Phin Đen",
    subtitle: "Cốt phin nguyên bản • Pha nóng hoặc đá đập",
    notes: "Hương sô-cô-la đen, hậu vị sạch và tỉnh táo trọn buổi",
    price: "29.000₫",
    volume: "280 ml",
    badge: "Nguyên bản",
    previewImage: "/assets/images/menu/menu-phin-den.webp",
    palette: {
      topColor: "#2B170D",
      midColor: "#1B0E07",
      bottomColor: "#140A05",
      foamColor: "#8C5932",
      hasIce: true,
      accentColor: "#24160F",
    },
  },
  {
    id: "phin-den-duong-nau",
    name: "Phindi Hạnh Nhân",
    subtitle: "Cốt phin rang mộc • Sữa tươi • Syrup hạnh nhân & hạnh nhân rang bùi",
    notes: "Béo nhẹ hương hạnh nhân rang, hòa quyện cùng hậu Đặc trưng êm dịu",
    price: "32.000₫",
    volume: "320 ml",
    badge: "Thân quen",
    previewImage: "/assets/images/menu/menu-phindi-hanh-nhan.webp",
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
    name: "Phin Kem Muối | Dẻo",
    subtitle: "Cốt phin đậm • Lớp kem phô mai muối biển đánh tay mỗi sáng",
    notes: "Mặn nhẹ đầu môi, hòa quyện vị đắng bùi của Đặc trưng",
    price: "42.000₫",
    volume: "360 ml",
    badge: "Đặc biệt",
    previewImage: "/assets/images/menu/menu-phin-kem-muoi.webp",
    paradeCutoutImage: "/assets/images/menu/parade/parade-phin-kem-muoi.webp",
    palette: {
      topColor: "#4B2A16",
      midColor: "#6D3F22",
      bottomColor: "#8B522D",
      foamColor: "#FBF5EB",
      hasIce: true,
      accentColor: "#B57F4A",
    },
  },
];

export const TEA_MENU: PhinMenuItem[] = [
  {
    id: "tra-vai-hat-chia",
    category: "tea",
    temperature: "iced",
    name: "Trà Vải Hạt Chia",
    subtitle: "Trà lài ủ lạnh • Vải thiều mọng nước • Hạt chia thanh mát",
    notes: "Ngọt thơm hương vải tự nhiên, hạt chia giòn nhẹ giải nhiệt dịu mát suốt cả ngày.",
    price: "35.000₫",
    volume: "450 ml",
    badge: "Trà Lạnh",
    previewImage: "/assets/images/menu/menu-tra-vai-hat-chia.webp",
    paradeCutoutImage: "/assets/images/menu/parade/parade-tra-vai-hat-chia.webp",
    palette: {
      topColor: "#F6D5C4",
      midColor: "#E8A692",
      bottomColor: "#C96E5E",
      foamColor: "#FCE9DE",
      hasIce: true,
      accentColor: "#C96E5E",
      useDarkInk: true,
    },
  },
  {
    id: "tra-sen-vang-kem-muoi",
    category: "tea",
    temperature: "iced",
    name: "Trà Sen Vàng Kem Muối",
    subtitle: "Trà ô long ủ lạnh • Hạt sen vàng bùi thanh • Kem muối đánh tay",
    notes: "Hương sen vàng thanh tao hòa quyện lớp kem muối béo mặn nhẹ dịu cực kỳ dễ cuốn.",
    price: "39.000₫",
    volume: "450 ml",
    badge: "Trà Lạnh",
    previewImage: "/assets/images/menu/menu-tra-sen-vang-kem-muoi.webp",
    paradeCutoutImage: "/assets/images/menu/parade/parade-tra-sen-vang-kem-muoi.webp",
    palette: {
      topColor: "#D89E38",
      midColor: "#B77522",
      bottomColor: "#7E4810",
      foamColor: "#FBF5EB",
      hasIce: true,
      accentColor: "#B57F4A",
      useDarkInk: false,
    },
  },
  {
    id: "tra-long-nhan-que-hoa",
    category: "tea",
    temperature: "iced",
    name: "Trà Long Nhãn Quế Hoa",
    subtitle: "Trà ủ thanh • Long nhãn giòn ngọt • Hoa quế thơm dịu",
    notes: "Hương quế hoa thoang thoảng quyện vị ngọt thanh tự nhiên của long nhãn, nhẹ bụng dễ uống.",
    price: "38.000₫",
    volume: "450 ml",
    badge: "Trà Lạnh",
    previewImage: "/assets/images/menu/menu-tra-long-nhan-que-hoa.webp",
    palette: {
      topColor: "#EBC369",
      midColor: "#C58632",
      bottomColor: "#854C16",
      foamColor: "#F8DE9C",
      hasIce: true,
      accentColor: "#B57F4A",
      useDarkInk: true,
    },
  },
  {
    id: "luc-tra-mang-cau",
    category: "tea",
    temperature: "iced",
    name: "Lục Trà Mãng Cầu",
    subtitle: "Lục trà xanh ủ lạnh • Mãng cầu xiêm tươi giã tay • Đường phèn",
    notes: "Vị chua ngọt tươi mát từ mãng cầu chín trên nền lục trà thanh khiết, giải khát tức thì.",
    price: "38.000₫",
    volume: "450 ml",
    badge: "Trà Lạnh",
    previewImage: "/assets/images/menu/menu-luc-tra-mang-cau.webp",
    paradeCutoutImage: "/assets/images/menu/parade/parade-luc-tra-mang-cau.webp",
    palette: {
      topColor: "#DCE9C8",
      midColor: "#A9C88B",
      bottomColor: "#6B9153",
      foamColor: "#F2F7E6",
      hasIce: true,
      accentColor: "#4B664C",
      useDarkInk: true,
    },
  },
  {
    id: "tra-gung-mat-ong-chanh-vang",
    category: "tea",
    temperature: "hot",
    name: "Trà Gừng Mật Ong Chanh Vàng",
    subtitle: "Gừng tươi đập dập • Mật ong nguyên chất • Chanh vàng lát mỏng",
    notes: "Giải cảm, giữ ấm cơ thể nhanh, hỗ trợ tiêu hóa và xoa dịu những ngày \"nhạy cảm\" ❤️",
    price: "35.000₫",
    volume: "320 ml",
    badge: "Trà Nóng",
    previewImage: "/assets/images/menu/menu-tra-gung-mat-ong-chanh-vang.webp",
    palette: {
      topColor: "#F5D76E",
      midColor: "#D99F2B",
      bottomColor: "#9B6214",
      foamColor: "#FCE8A4",
      hasIce: false,
      isHot: true,
      accentColor: "#C98B1E",
      useDarkInk: true,
    },
  },
  {
    id: "tra-bac-ha-mat-ong",
    category: "tea",
    temperature: "hot",
    name: "Trà Bạc Hà Mật Ong",
    subtitle: "Lá bạc hà tươi hãm nóng • Mật ong rừng thanh dịu",
    notes: "Thông thoáng cổ họng, mát dịu hệ hô hấp, cực hợp uống thư giãn sau bữa ăn.",
    price: "35.000₫",
    volume: "320 ml",
    badge: "Trà Nóng",
    previewImage: "/assets/images/menu/menu-tra-bac-ha-mat-ong.webp",
    palette: {
      topColor: "#C7E2B8",
      midColor: "#7FB07A",
      bottomColor: "#447247",
      foamColor: "#E4F2DA",
      hasIce: false,
      isHot: true,
      accentColor: "#4B664C",
      useDarkInk: true,
    },
  },
  {
    id: "tra-ba-tuoc-cam-mat-ong",
    category: "tea",
    temperature: "hot",
    name: "Trà Bá Tước Cam Mật Ong",
    subtitle: "Cốt trà đen Bá Tước • Cam vàng tươi • Mật ong nguyên chất",
    notes: "Hương cam Bergamot tinh tế hòa quyện cốt trà đen đậm vị, đánh thức sự tỉnh táo.",
    price: "38.000₫",
    volume: "320 ml",
    badge: "Trà Nóng",
    previewImage: "/assets/images/menu/menu-tra-ba-tuoc-cam-mat-ong.webp",
    palette: {
      topColor: "#C86228",
      midColor: "#8C3315",
      bottomColor: "#4A1609",
      foamColor: "#E59862",
      hasIce: false,
      isHot: true,
      accentColor: "#9E3228",
      useDarkInk: false,
    },
  },
  {
    id: "tra-le-duong-phen-ky-tu",
    category: "tea",
    temperature: "hot",
    name: "Trà Lê Đường Phèn & Kỷ Tử",
    subtitle: "Lê tươi hầm chậm • Đường phèn thanh • Kỷ tử đỏ dưỡng lành",
    notes: "Vị lê hầm ngọt thanh tự nhiên, không vị chát, giúp bổ phổi, dịu cổ họng và ấm dạ dày.",
    price: "39.000₫",
    volume: "320 ml",
    badge: "Trà Nóng",
    previewImage: "/assets/images/menu/menu-tra-le-duong-phen-ky-tu.webp",
    palette: {
      topColor: "#F3E1B2",
      midColor: "#D9B26C",
      bottomColor: "#A67736",
      foamColor: "#FAF0D4",
      hasIce: false,
      isHot: true,
      accentColor: "#B57F4A",
      useDarkInk: true,
    },
  },
];

export const OTHER_MENU: PhinMenuItem[] = [
  {
    id: "khac-tac-xi-muoi-tayninh",
    category: "other",
    otherGroup: "signature",
    name: "Tắc Xí Muội Đường Phèn Tây Ninh",
    subtitle: "Xí muội ủ thủ công • Tắc xanh tươi vắt tay • Đường phèn nấu tan",
    notes: "Mặn ngọt hài hòa chuẩn vị giải nhiệt ngày nắng rát của Tây Ninh",
    price: "32.000₫",
    volume: "450 ml",
    badge: "Đặc trưng • Tây Ninh",
    previewImage: "/assets/images/menu/menu-tac-xi-muoi-duong-phen.webp",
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
    id: "khac-dua-sap-travinh",
    category: "other",
    otherGroup: "signature",
    name: "Dừa Sáp Dầm Sữa",
    subtitle: "Cơm dừa sáp Cầu Kè dẻo béo • Sữa đặc • Đậu phộng rang giòn",
    notes: "Đặc sản Trà Vinh dẻo mịn tự nhiên, thơm bùi và thanh mát rất cuốn",
    price: "42.000₫",
    volume: "400 ml",
    badge: "Đặc trưng • Trà Vinh",
    previewImage: "/assets/images/menu/menu-dua-sap-dam-sua.webp",
    palette: {
      topColor: "#FFFDF7",
      midColor: "#EFE3CE",
      bottomColor: "#D6BA92",
      foamColor: "#FFFFFF",
      hasIce: true,
      accentColor: "#B57F4A",
      useDarkInk: true,
    },
  },
  {
    id: "khac-sam-dua-sua",
    category: "other",
    otherGroup: "signature",
    name: "Sâm Dứa Sữa",
    subtitle: "Cốt sâm dứa lá nếp thơm dịu • Sữa tươi thanh trùng • Sữa đặc ủ lạnh",
    notes: "Vị ngọt thanh mát, thoảng hương lá dứa đồng quê, rất dễ uống giải nhiệt",
    price: "32.000₫",
    volume: "420 ml",
    badge: "Đặc trưng",
    previewImage: "/assets/images/menu/menu-sam-dua-sua.webp",
    palette: {
      topColor: "#DDF0D2",
      midColor: "#9FD18B",
      bottomColor: "#F5EFE4",
      foamColor: "#EEFAE6",
      hasIce: true,
      accentColor: "#4B664C",
      useDarkInk: true,
    },
  },
  {
    id: "khac-mang-cau-tayninh",
    category: "other",
    otherGroup: "signature",
    name: "Mãng Cầu Dầm",
    subtitle: "Mãng cầu xiêm núi Bà dầm tay • Sữa đặc • Đường phèn thanh",
    notes: "Chua ngọt dịu tự nhiên từ trái chín nắng gió Tây Ninh, béo nhẹ đã khát",
    price: "38.000₫",
    volume: "420 ml",
    badge: "Đặc trưng • Tây Ninh",
    previewImage: "/assets/images/menu/menu-mang-cau-dam.webp",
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
    id: "khac-banh-trang-tayninh",
    category: "other",
    otherGroup: "signature",
    name: "Bánh Tráng Tây Ninh",
    subtitle: "Chọn vị: Chấm me • Cuốn bơ • Trộn muối hành phi",
    notes: "Bánh tráng phơi sương dẻo mềm kết hợp muối tôm Tây Ninh, hành phi giòn và sốt me béo thơm",
    price: "28.000₫",
    volume: "1 phần",
    badge: "Ăn vặt • Tây Ninh",
    previewImage: "/assets/images/menu/menu-banh-trang-cham-me.webp",
    rotatingNamePrefix: "Bánh Tráng Tây Ninh",
    previewVariants: [
      {
        label: "Chấm Me",
        previewImage: "/assets/images/menu/menu-banh-trang-cham-me.webp",
      },
      {
        label: "Cuốn Bơ",
        previewImage: "/assets/images/menu/menu-banh-trang-cuon-bo.webp",
      },
      {
        label: "Trộn muối hành phi",
        previewImage: "/assets/images/menu/menu-banh-trang-tron-muoi-hanh-phi.webp",
      },
    ],
    palette: {
      topColor: "#F3D3A6",
      midColor: "#D89A5B",
      bottomColor: "#9E4624",
      foamColor: "#FAF0DF",
      hasIce: false,
      accentColor: "#9E3228",
      useDarkInk: true,
    },
  },
  {
    id: "khac-banh-tet-tra-cuon",
    category: "other",
    otherGroup: "signature",
    name: "Bánh Tét Trà Cuôn",
    subtitle: "Nếp sáp lá bồ ngót xanh mướt • Đậu xanh bùi • Thịt ba rọi & trứng muối",
    notes: "Đặc sản trứ danh Trà Vinh gói chắc tay, cắt khoanh dẻo thơm đậm đà tròn vị",
    price: "35.000₫",
    volume: "1 phần",
    badge: "Đặc sản • Trà Vinh",
    previewImage: "/assets/images/menu/menu-banh-tet-tra-cuon.webp",
    palette: {
      topColor: "#8DB074",
      midColor: "#5C7D49",
      bottomColor: "#E6C775",
      foamColor: "#D4E3C5",
      hasIce: false,
      accentColor: "#4B664C",
      useDarkInk: false,
    },
  },
  {
    id: "khac-matcha-latte",
    category: "other",
    otherGroup: "other",
    name: "Matcha Latte",
    subtitle: "Bột matcha Uji đánh tay mịn • Sữa tươi thanh trùng • Đá tinh khiết",
    notes: "Hương trà xanh thanh tao hòa quyện sữa tươi béo dịu, hậu vị ngọt mát không ngấy",
    price: "42.000₫",
    volume: "400 ml",
    badge: "Thức Uống Khác",
    previewImage: "/assets/images/menu/menu-matcha-latte.webp",
    paradeCutoutImage: "/assets/images/menu/parade/parade-matcha-latte.webp",
    palette: {
      topColor: "#588F47",
      midColor: "#D8E5CA",
      bottomColor: "#F6F0E4",
      foamColor: "#78AD62",
      hasIce: true,
      accentColor: "#4B664C",
      useDarkInk: true,
    },
  },
  {
    id: "khac-cacao-kem-muoi",
    category: "other",
    otherGroup: "other",
    name: "Cacao Kem Muối",
    subtitle: "Cacao nguyên chất pha đậm • Lớp kem phô mai muối biển đánh tay",
    notes: "Vị cacao đắng nhẹ béo thơm kết hợp lớp kem muối mặn ngọt sánh mịn cực cuốn",
    price: "42.000₫",
    volume: "380 ml",
    badge: "Thức Uống Khác",
    previewImage: "/assets/images/menu/menu-cacao-kem-muoi.webp",
    palette: {
      topColor: "#4C2718",
      midColor: "#361A10",
      bottomColor: "#231009",
      foamColor: "#FBF5EB",
      hasIce: true,
      accentColor: "#B57F4A",
      useDarkInk: false,
    },
  },
  {
    id: "khac-cacao-sua-da",
    category: "other",
    otherGroup: "other",
    name: "Cacao Sữa Đá",
    subtitle: "Cacao nguyên chất đậm vị • Sữa đặc & sữa tươi • Đá đập",
    notes: "Đậm vị sô-cô-la tự nhiên, ngọt béo hài hòa, uống mát lạnh tròn vị suốt cả ngày",
    price: "35.000₫",
    volume: "380 ml",
    badge: "Thức Uống Khác",
    previewImage: "/assets/images/menu/menu-cacao-sua-da.webp",
    palette: {
      topColor: "#4E2918",
      midColor: "#7C4527",
      bottomColor: "#EBD1B0",
      foamColor: "#A66B44",
      hasIce: true,
      accentColor: "#7C4527",
      useDarkInk: false,
    },
  },
  {
    id: "khac-soda-nhiet-doi",
    category: "other",
    otherGroup: "other",
    name: "Soda Đại Dương / Việt Quất / Phúc Bồn Tử",
    subtitle: "Soda sủi tăm mát lạnh • Chọn vị Đại Dương, Việt Quất hoặc Phúc Bồn Tử",
    notes: "Bùng nổ sảng khoái với tầng hương vị trái cây chua ngọt dịu mát, giải khát tức thì",
    price: "35.000₫",
    volume: "450 ml",
    badge: "Soda Tươi",
    previewImage: "/assets/images/menu/menu-soda-dai-duong.webp",
    paradeCutoutImage: "/assets/images/menu/parade/parade-soda-dai-duong.webp",
    rotatingNamePrefix: "Soda",
    previewVariants: [
      {
        label: "Đại Dương",
        previewImage: "/assets/images/menu/menu-soda-dai-duong.webp",
      },
      {
        label: "Việt Quất",
        previewImage: "/assets/images/menu/menu-soda-viet-quat.webp",
      },
      {
        label: "Phúc Bồn Tử",
        previewImage: "/assets/images/menu/menu-soda-phuc-bon-tu.webp",
      },
    ],
    palette: {
      topColor: "#39B7E8",
      midColor: "#2E7DD1",
      bottomColor: "#7B3EA2",
      foamColor: "#DDF5FF",
      hasIce: true,
      accentColor: "#2E7DD1",
      useDarkInk: false,
    },
  },
  {
    id: "khac-hong-tra-tac-nha-dam",
    category: "other",
    otherGroup: "other",
    name: "Hồng Trà Tắc Nha Đam",
    subtitle: "Hồng trà ủ đậm thơm • Tắc xanh vắt tay • Nha đam giòn mát",
    notes: "Chua ngọt thanh mát hòa cùng miếng nha đam giòn sần sật, giải nhiệt nhẹ bụng",
    price: "32.000₫",
    volume: "450 ml",
    badge: "Giải Nhiệt",
    previewImage: "/assets/images/menu/menu-hong-tra-tac-nha-dam.webp",
    palette: {
      topColor: "#DE863B",
      midColor: "#B84D1D",
      bottomColor: "#752A0D",
      foamColor: "#F6BE7C",
      hasIce: true,
      accentColor: "#B84D1D",
      useDarkInk: false,
    },
  },
];
