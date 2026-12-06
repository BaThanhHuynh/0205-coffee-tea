import React from "react";
import IngredientShowcaseClient, {
  IngredientBannerStep,
} from "@/components/IngredientShowcaseClient";

export const metadata = {
  title: "Chọn Lọc Nguyên Liệu & Chuẩn Mực Pha Chế — 0205 Coffee & Tea",
  description:
    "Quy trình chọn lọc cà phê tươi mới, trà thơm nguyên lá, sự nhất quán và quy tắc phục vụ tận tâm tại 0205.",
};

const SELECTION_STEPS: IngredientBannerStep[] = [
  {
    step: "01",
    eyebrow: "BƯỚC 01 • CÀ PHÊ RANG MỘC",
    title: "Sự chọn lọc cà phê kỹ càng, tươi mới",
    accent: "#B57F4A",
    imageUrl: "/images/ingredients/step1-wide-coffee.webp",
    imageAlt: "Hạt cà phê rang mộc tươi mới cùng muỗng đồng trong xưởng rang 0205",
    align: "left",
    scrimStyle:
      "linear-gradient(90deg, rgba(16,9,5,0.92) 0%, rgba(18,10,6,0.76) 52%, rgba(16,9,5,0.34) 100%)",
    lead: "Hạt chín tuyển tay, rang mẻ nhỏ mỗi tuần và tuyệt đối nói không với hương liệu hóa học.",
    details: [
      "Chỉ thu mua những lô Robusta và Arabica đạt tỷ lệ trái chín cao, sàng lọc bỏ hạt lép, hạt lỗi trước khi đưa vào trống rang.",
      "Rang mẻ nhỏ vừa đủ dùng trong tuần để giữ trọn tinh dầu tự nhiên, hương cacao rang và độ crema dày khi nhỏ giọt qua phin nhôm.",
      "Không tẩm bơ, không bắp đậu nành độn, không chất tạo mùi — để từng ly phin sữa đá hay phin đen không đường đều sạch vị và êm bụng.",
    ],
    specs: [
      { label: "Độ tươi hạt", value: "Rang mới mỗi 5–7 ngày" },
      { label: "Nguyên tắc", value: "100% rang mộc nguyên chất" },
    ],
  },
  {
    step: "02",
    eyebrow: "BƯỚC 02 • TRÀ LÁ TƯƠI",
    title: "Sự chọn lọc trà thơm tươi",
    accent: "#4B664C",
    imageUrl: "/images/ingredients/step2-wide-tea.webp",
    imageAlt: "Những búp lá trà xanh tươi đọng sương sớm được tuyển chọn cho 0205",
    align: "right",
    scrimStyle:
      "linear-gradient(270deg, rgba(12,19,13,0.94) 0%, rgba(14,22,15,0.80) 56%, rgba(12,19,13,0.40) 100%)",
    lead: "Lá trà hái sớm giữ trọn hương sương thanh khiết, ủ mới theo từng ca trong ngày.",
    details: [
      "Chọn lọc những búp trà Ô Long, trà xanh và thảo mộc sấy lạnh tự nhiên từ vùng nguyên liệu sạch, không ướp hương nhân tạo gắt mũi.",
      "Kiểm soát nhiệt độ nước ủ trà riêng biệt cho từng dòng lá (85°C – 90°C) và bỏ phần nước cốt nếu đã qua khung giờ giữ hương tốt nhất.",
      "Vị trà sau khi ủ luôn giữ được độ trong trẻo, chát dịu nhẹ ở đầu lưỡi và hậu ngọt thanh mát kéo dài.",
    ],
    specs: [
      { label: "Thời gian giữ cốt", value: "Tối đa 4 giờ / mẻ ủ" },
      { label: "Hương vị", value: "Thanh tao, không gắt cổ" },
    ],
  },
  {
    step: "03",
    eyebrow: "BƯỚC 03 • KỶ LUẬT PHIN NHÔM",
    title: "Sự nhất quán và tận tâm trong từng sản phẩm",
    accent: "#D9A36B",
    imageUrl: "/images/ingredients/step3-wide-phin.webp",
    imageAlt: "Hai chiếc phin nhôm pha cà phê nhỏ giọt trên cân điện tử chuẩn xác",
    align: "left",
    scrimStyle:
      "linear-gradient(90deg, rgba(16,9,5,0.92) 0%, rgba(18,10,6,0.74) 52%, rgba(16,9,5,0.38) 100%)",
    lead: "Ly đầu tiên buổi sáng hay ly cuối cùng buổi tối đều phải đạt cùng một tiêu chuẩn chỉn chu.",
    details: [
      "Mỗi chiếc phin đều được cân đúng gram bột cà phê, châm đúng lượng nước sôi 92°C–94°C theo hai nhịp ủ – rót để chiết xuất cân bằng.",
      "Sữa đặc, sữa tươi thanh trùng và lớp kem muối đánh tay đều đong chuẩn định lượng bằng cân điện tử, không ước chừng theo cảm tính.",
      "Ghi nhớ khẩu vị quen của khách — từ ít đá, ít ngọt đến đậm cà phê — để bạn luôn nhận được đúng hương vị mình thương.",
    ],
    specs: [
      { label: "Nhiệt độ pha phin", value: "92°C – 94°C ổn định" },
      { label: "Định lượng", value: "Cân chuẩn từng gram & ml" },
    ],
  },
  {
    step: "04",
    eyebrow: "BƯỚC 04 • QUY TẮC 0205",
    title: "Mang đến trải nghiệm tốt nhất theo quy tắc đặt ra",
    accent: "#C85245",
    imageUrl: "/images/ingredients/step4-wide-experience.webp",
    imageAlt: "Đôi tay tận tâm mang ra ly cà phê sữa đá và trà thảo mộc thanh mát tại 0205",
    align: "left",
    scrimStyle:
      "linear-gradient(90deg, rgba(16,9,5,0.92) 0%, rgba(18,10,6,0.75) 50%, rgba(16,9,5,0.30) 100%)",
    lead: "Mọi nguyên liệu sạch và sự tỉ mỉ cuối cùng đều hướng về cảm giác an tâm, thoải mái của bạn.",
    details: [
      "Quy tắc 1 — Tươi mới mỗi ngày: Cà phê xay vừa đủ cho từng ca, trà ủ mới liên tục, đá viên và sữa bảo quản lạnh chuẩn vệ sinh.",
      "Quy tắc 2 — Trung thực nguồn gốc: Khách hàng luôn được biết rõ mình đang uống hạt gì, rang mức nào và pha theo tỷ lệ ra sao.",
      "Quy tắc 3 — Phục vụ từ trái tim: Giữ thái độ lễ phép, chân thành và sẵn sàng pha lại miễn phí ngay lập tức nếu ly nước chưa hợp khẩu vị của bạn.",
    ],
    specs: [
      { label: "Cam kết", value: "Đổi / pha lại nếu chưa vừa vị" },
      { label: "Giá trị cốt lõi", value: "Thật thà • Sạch sẽ • Tận tâm" },
    ],
  },
];

export default function IngredientsPage() {
  return <IngredientShowcaseClient steps={SELECTION_STEPS} />;
}
