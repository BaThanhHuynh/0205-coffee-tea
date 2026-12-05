import React from "react";
import AboutPageClient, { AboutMilestone } from "@/components/AboutPageClient";

export const metadata = {
  title: "Về Chúng Mình — Hành Trình Từ Sinh Viên Làm Thêm Đến 0205",
  description:
    "Câu chuyện thật thà của hai đứa sinh viên Tây Ninh và Trà Vinh đi phục vụ nhà hàng, chạy Grab để góp nhặt mở nên quán cà phê phin 0205.",
};

const MILESTONES: AboutMilestone[] = [
  {
    step: "01",
    label: "MÙA ĐẦU LÊN PHỐ",
    title: "Hai chiếc balo từ Tây Ninh & Trà Vinh",
    icon: "heart",
    body: "Ngày mới bước chân vào đại học, gia đình cả hai đều làm nông, buôn bán nhỏ nên tụi mình tự nhủ phải tự lo tiền trọ, tiền học. Một đứa quen cái nắng rát của Tây Ninh, đứa kia mang chất hiền lành từ xóm nhỏ Trà Vinh — gặp nhau trong giảng đường rồi thành bạn đồng hành lúc nào không hay.",
  },
  {
    step: "02",
    label: "CA TỐI Ở NHÀ HÀNG",
    title: "Đứng bếp, rửa chén và học cách giữ nụ cười tử tế",
    icon: "utensils",
    body: "Tan học là tụi mình chạy thẳng tới nhà hàng làm ca tối từ 17 giờ đến khuya. Có những đêm cuối tuần khách đông, chân mỏi nhừ, tay bỏng nước sôi rửa bát, nhưng chính những ngày ấy dạy tụi mình hiểu thế nào là sự trân trọng từng đồng tiền mồ hôi và sự chu đáo với từng vị khách.",
  },
  {
    step: "03",
    label: "NHỮNG CUỐC XE GRAB GIỮA TRƯA NẮNG & ĐÊM MƯA",
    title: "Chiếc áo xanh và giấc mơ về một góc quán nhỏ",
    icon: "motorbike",
    body: "Những ngày trống lịch học hay giữa ca rảnh, hai đứa bật app chạy Grab khắp các con hẻm Sài Gòn. Có hôm mưa lớn ngập bánh xe, hai đứa trú dưới mái hiên uống chung một ly cà phê phin đá lề đường rồi hẹn nhau: “Sau này ráng dành dụm mở một quán phin nhỏ thôi, miễn là sạch sẽ, thơm thật và khách tới thấy thương.”",
  },
  {
    step: "04",
    label: "NGÀY 0205 RA ĐỜI",
    title: "Ít vốn nhưng đặt trọn hết tâm huyết vào từng chiếc phin",
    icon: "coffee",
    body: "Chắt chiu suốt mấy năm đại học cộng thêm tiền vay mượn ít ỏi từ người thân, tụi mình không đủ tiền mua máy pha đắt đỏ. Nhưng tụi mình tin vào chiếc phin nhôm truyền thống — nơi từng gam cà phê rang mộc được ủ bằng tay, từng giọt rơi chậm bằng cả sự thật thà của hai đứa.",
  },
];

export default function AboutUsPage() {
  return <AboutPageClient milestones={MILESTONES} />;
}
