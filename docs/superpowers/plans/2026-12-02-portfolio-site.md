# Portfolio Site Implementation Plan

**Mục tiêu**

Dựng khung portfolio theo thiết kế có sẵn, kiểm tra trên thiết bị và triển khai từ URL mặc định đến tên miền `.me` của Namecheap qua GitHub Student Developer Pack.

**Thiết kế**

Nguồn thiết kế do bạn cung cấp khi bắt đầu dựng. Dùng các màn hình, tài nguyên và hành vi trong nguồn đó làm tiêu chí nghiệm thu. Nội dung thật được bổ sung sau, thông qua các vùng nội dung mẫu.

**Kiến trúc đề xuất**

Giữ stack của thiết kế nếu đã có mã nguồn. Nếu thiết kế là Figma hoặc ảnh và chỉ cần các tương tác phía trình duyệt, bắt đầu với HTML, CSS và JavaScript vừa đủ. Dùng GitHub Pages làm phương án mặc định cho bản tĩnh. Chọn lại môi trường deploy nếu thiết kế yêu cầu xử lý phía máy chủ.

### 1. Tiếp nhận thiết kế

- [ ] Xác định nguồn thiết kế là mã nguồn, Figma hay ảnh và chỉ ra bản chính nếu có nhiều phiên bản.
- [ ] Ghi lại các màn hình, điều hướng, kiểu chữ, tài nguyên và tương tác cần dựng. Với một thiết kế chỉ có bản desktop, suy ra bố cục mobile từ cùng hệ lưới và thứ tự đọc.
- [ ] Xác định stack và đường dẫn từ nguồn thiết kế. Nếu bắt đầu bằng bản tĩnh, dùng `index.html` cho trang chính, `assets/styles.css` cho giao diện và `assets/` cho font, ảnh và script khi cần. Tách nội dung mẫu khỏi quy tắc trình bày để có thể thay sau.

**Đầu ra**

Danh sách nhỏ các màn hình, trạng thái và tài nguyên có thể đối chiếu trong lúc dựng.

### 2. Dựng khung site

- [ ] Tạo dự án trong workspace theo stack đã xác định.
- [ ] Dựng các trang, thành phần dùng chung và điều hướng theo thiết kế. Dùng dữ liệu mẫu để kiểm tra cả tiêu đề ngắn và dài hoặc vùng có và thiếu ảnh.
- [ ] Hoàn thiện responsive và tương tác bàn phím. Chỉ hiển thị liên kết có đích hoạt động.

**Đầu ra**

Site chạy cục bộ với các vùng sẵn để thay nội dung.

### 3. Kiểm tra và deploy bản đầu

- [ ] Đối chiếu với thiết kế trên desktop và mobile. Ở chiều rộng 360 px, kiểm tra trang không tràn ngang và điều hướng vẫn dùng được.
- [ ] Kiểm tra bằng bàn phím, mở trực tiếp các URL cần chia sẻ và tải lại trang con. Kiểm tra ảnh, font và liên kết dưới đường dẫn deploy thực tế.
- [ ] Đưa site lên URL mặc định của GitHub Pages nếu dùng bản tĩnh. Với bản buildless có thể publish từ nhánh nguồn. Nếu có lệnh build, triển khai thư mục đầu ra qua GitHub Actions. Mở URL từ phiên chưa đăng nhập để xác nhận truy cập của khách theo phạm vi chia sẻ đã chọn.

**Đầu ra**

Một URL kiểm thử hoạt động. GitHub Pages tiêu chuẩn có thể hiển thị site công khai ngay cả khi repo nguồn là private. Chốt thời điểm bật URL chia sẻ phù hợp với bản nháp. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)

### 4. Gắn tên miền

- [ ] Mở ưu đãi Namecheap từ GitHub Student Developer Pack bằng tài khoản sinh viên đã xác minh. Kiểm tra tên `.me` còn trống, giá năm đầu và giá gia hạn tại bước thanh toán trước khi đăng ký.
- [ ] Sau khi có tên miền, xác minh quyền sở hữu trong GitHub, cấu hình DNS cho tên miền gốc và `www`, rồi bật HTTPS khi GitHub cấp chứng chỉ.
- [ ] Thử truy cập cả hai địa chỉ, kiểm tra chuyển hướng về địa chỉ chính và mở thử một URL sâu có ảnh hoặc font.

**Đầu ra**

Website truy cập được bằng tên miền `.me` đã chọn qua HTTPS. Tên miền có thể được gắn sau khi site đã chạy ổn trên URL mặc định. [Ưu đãi Namecheap dành cho sinh viên GitHub](https://nc.me/landing/github) · [Tên miền GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages)
