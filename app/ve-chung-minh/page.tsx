import React from "react";
import AboutPageClient, {
  AboutNotebookEntry,
} from "@/components/AboutPageClient";

export const metadata = {
  title:
    "Về Chúng Mình — 0205 – Từ Một Ước Mơ Nhỏ Đến Một Góc Cà Phê Phin 0205",
  description:
    "Câu chuyện khởi đầu của 0205 từ tình yêu cà phê của cô gái Tây Ninh, những chuyến xe chở ước mơ và dấu ấn năm sinh của hai vợ chồng.",
};

const NOTEBOOK_ENTRIES: AboutNotebookEntry[] = [
  {
    step: "01",
    tabLabel: "Khởi đầu",
    title: "Tình yêu cà phê từ cô gái Tây Ninh",
    imageUrl: "/assets/images/about/story-01-tayninh-coffee.webp",
    imageAlt:
      "Ly cà phê sữa đá trên khay gỗ bên cạnh cuốn sách và hai ly trà ấm trên mặt bàn gỗ",
    caption: "01 • Giấc mơ đầu tiên bên ly cà phê phin ấm áp",
    paragraphs: [
      "Mỗi câu chuyện đều có một khởi đầu. Với 0205, khởi đầu ấy đến từ tình yêu cà phê của một cô gái đến từ Tây Ninh và ước mơ về một góc nhỏ cà phê mang dấu ấn riêng của mình.",
    ],
  },
  {
    step: "02",
    tabLabel: "Chuyến xe",
    title: "Những lần ngồi sau xe anh kể chuyện về 0205",
    imageUrl: "/assets/images/about/story-02-motorbike-real.webp",
    imageAlt:
      "Hai người đội mũ bảo hiểm ngồi trên xe máy buổi tối dưới ánh đèn đường, cô gái ngồi sau nhìn vào ống kính cùng anh",
    caption: "02 • Hành trình ngồi sau xe anh kể chuyện về góc quán nhỏ",
    paragraphs: [
      "Ngày ấy, ước mơ vẫn chỉ nằm trong những câu chuyện thường ngày. Là những lần ngồi sau xe anh, mình kể về một góc quán nhỏ, về những điều mình muốn làm, về cách mình hình dung nơi ấy sẽ ra sao. Có những dự định được nhắc đi nhắc lại, có những ý tưởng còn dang dở và cũng chẳng biết đến bao giờ mới có thể thực hiện.",
    ],
  },
  {
    step: "03",
    tabLabel: "Đồng hành",
    title: "Anh lắng nghe và cùng tin vào ước mơ ấy",
    imageUrl: "/assets/images/about/story-03-companion-real.webp",
    videoUrl: "/assets/videos/about/story-03-companion.mp4",
    mediaPositionClass: "object-[center_16%]",
    imageAlt:
      "Video ghi lại khoảnh khắc hai người ngồi cạnh nhau bên bàn gỗ, cùng trò chuyện và lắng nghe ước mơ về góc quán 0205",
    caption: "03 • Những buổi tối cùng nhau phác thảo từng ý tưởng nhỏ",
    paragraphs: [
      "Nhưng thật may, trên hành trình ấy, mình luôn có anh đồng hành. Anh lắng nghe những câu chuyện đôi khi chỉ bắt đầu từ một ý tưởng vu vơ, ủng hộ niềm đam mê của mình và cùng mình tin rằng một ngày nào đó, chúng mình sẽ biến những điều ấy thành hiện thực.",
    ],
  },
  {
    step: "04",
    tabLabel: "Tên 0205",
    title: "Dấu ấn riêng từ năm sinh của hai vợ chồng",
    imageUrl: "/assets/images/about/story-04-name-0205.webp",
    imageAlt:
      "Trang sổ tay ghi hai con số 02 và 05 nối với nhau bằng trái tim nhỏ bên cặp nhẫn cưới, hạt cà phê và chiếc phin nhôm",
    caption: "04 • 02 & 05 — Hai con số gắn kết thành tên gọi đứa con tinh thần",
    paragraphs: [
      "Từ những câu chuyện trên những chuyến xe, từ những dự định nhỏ và những lần cùng nhau nghĩ về tương lai, 0205 dần được hình thành.",
      "Cái tên 0205 được lấy từ hai số cuối trong năm sinh của hai vợ chồng. Một cái tên giản dị, mang dấu ấn riêng của hai người và cũng là tên gọi mà chúng mình dành cho đứa con tinh thần đã cùng nhau ấp ủ.",
    ],
  },
  {
    step: "05",
    tabLabel: "Ra đời",
    title: "Góc nhỏ thành hiện thực",
    imageUrl: "/assets/images/about/story-05-shop-born.webp",
    imageAlt:
      "Góc quán cà phê phin 0205 ấm áp ánh đèn vàng với hai vợ chồng đứng quầy mỉm cười chào đón khách ghé thăm",
    caption: "05 • Góc cà phê mang tên chúng mình chính thức đón bạn",
    paragraphs: [
      "Và rồi, điều từng chỉ xuất hiện trong những câu chuyện ngày ấy đã trở thành hiện thực.",
    ],
    highlight:
      "0205 ra đời – không chỉ là một góc nhỏ dành cho cà phê, mà còn là nơi lưu giữ niềm đam mê của một người, sự đồng hành của một người và ước mơ chung của cả hai.",
    welcome: "Chào mừng bạn đến với 0205!",
  },
];

export default function AboutUsPage() {
  return <AboutPageClient entries={NOTEBOOK_ENTRIES} />;
}
