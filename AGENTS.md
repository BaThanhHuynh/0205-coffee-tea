<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Quy tắc Deploy Production (Vercel)

- **Kích hoạt:** Khi người dùng nói `deploy` (hoặc `deploy prod` / `đẩy lên production`), tự hiểu là deploy phiên bản hiện tại trên máy cục bộ của dự án `0205-coffee-tea` lên môi trường **production** của Vercel gắn tên miền `https://0205coffetea.shop`. Không cần hỏi lại tên miền hay dự án. Không tự ý deploy khi người dùng chưa yêu cầu.
- **Script thực thi:** Chạy `npm run deploy` (thực thi `vercel deploy --prod --yes`) từ thư mục gốc repo. Sử dụng phiên đăng nhập Vercel CLI hiện có (`bathanhhuynh`), tuyệt đối không truyền `--token` trên dòng lệnh.
- **Tài nguyên & `.vercelignore`:** Lệnh deploy qua Vercel CLI sử dụng `.vercelignore` (giữ lại toàn bộ ảnh đã tối ưu trong `public/assets/images/`, chỉ bỏ qua các thư mục `raw/` và file tạm cục bộ), nên không phụ thuộc việc ảnh có được đẩy lên Git hay không.
- **Kiểm chứng sau deploy:**
  1. Xác nhận kết quả có `readyState: READY` và alias `https://0205coffetea.shop` (nếu chưa tự gán alias do rollback trước đó thì chạy `vercel inspect <deployment-url>` để kiểm tra).
  2. Kiểm tra HTTP `200` cho `https://0205coffetea.shop` và `https://0205coffetea.shop/menu` (kèm các ảnh mới nếu phiên vừa thêm/đổi ảnh).
  3. Báo cáo rõ Production URL (`https://0205coffetea.shop`), Deployment URL và kết quả kiểm tra HTTP.
