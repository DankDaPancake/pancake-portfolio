# Kế hoạch triển khai portfolio theo phase

**Đích đến**

Portfolio Specialty Coffee Menu trên GitHub Pages và tên miền `.me` từ Namecheap qua GitHub Student Developer Pack. Khung tĩnh đã có ở commit `dc1eb7c` trên nhánh `portfolio-rebuild`. Việc chọn dự án và viết case study nằm ngoài kế hoạch dựng và cấu hình hạ tầng này.

**Cách phát hành**

`index.html` và `assets/site.css` là đầu ra tĩnh. Giữ mã nguồn và kế hoạch trong nhánh làm việc. Tạo nhánh phát hành `gh-pages` từ các tệp runtime cần công khai, kèm `.nojekyll`. Giữ `gh-pages` làm nguồn publish ở `/(root)`. Sau khi GitHub thêm `CNAME`, các bản phát hành sau phải giữ tệp này trong nhánh phát hành.

**Vai trò**

Agent triển khai chịu trách nhiệm về Git, dựng bản phát hành, kiểm tra và khắc phục. Reviewer agent độc lập đọc đúng diff hoặc SHA được kiểm tra, đối chiếu tiêu chí nghiệm thu, ghi bằng chứng và trả **Pass** hoặc **Changes requested** kèm mức độ. Dùng reviewer mới cho từng phase cần review. Agent triển khai xử lý lỗi chặn hoặc lỗi quan trọng rồi đưa SHA mới đi review lại. Các thao tác tài khoản dưới đây do bạn làm nếu cần đăng nhập, quyết định chi phí hoặc cấp quyền. Nếu phiên làm việc có quyền quản trị, agent có thể tự cấu hình Pages theo phạm vi bạn đã duyệt.

## Phase 1 — Hoàn thiện và review bản dựng cục bộ

- [ ] Agent kiểm tra bố cục ở 360, 768 và 1440 px. So với design tại các mốc hiện có, kiểm tra tràn ngang, bàn phím, focus, điều hướng trong trang, font dự phòng và trình bày khi in.
- [ ] Agent chạy lại lệnh build CSS ghi trong `assets/tailwind.css`, kiểm tra các đường dẫn tương đối và danh sách tệp dự định phát hành.
- [ ] Reviewer kiểm tra giao diện và diff kể từ shell `dc1eb7c`. Ghi riêng lỗi nhìn thấy trên trình duyệt và giới hạn của kiểm tra tự động.

**Nghiệm thu**

Bản dựng dùng được ở các kích thước đã nêu, điều hướng hoạt động và reviewer duyệt. Bạn có thể nhận một bản xem cục bộ để góp ý. Chưa cần chọn nội dung cho phase này.

## Phase 2 — Nhận domain .me

Phase này có thể chạy song song với Phase 1. Reviewer đối chiếu điều khoản và trạng thái domain qua thông tin bạn cung cấp, không cần truy cập tài khoản của bạn.

**Bạn làm trong tài khoản của mình**

1. Đăng nhập GitHub bằng tài khoản có GitHub Student Developer Pack đã được xác minh. Mở trang ưu đãi Namecheap và chọn **Get Free Student Offer**. Hoàn thành bước xác nhận GitHub nếu được yêu cầu.
2. Tìm tên `.me` bạn muốn. Ở trang thanh toán, xác nhận đúng tên và ưu đãi năm đầu, kiểm tra giá gia hạn, tình trạng tự gia hạn và bỏ dịch vụ bổ sung nếu bạn không chọn dùng. Nếu giá năm đầu khác dự kiến, kiểm tra lại tài khoản và điều kiện ưu đãi trước khi xác nhận.
3. Hoàn tất đăng ký và bước xác minh email nếu Namecheap yêu cầu. Mở **Domain List → Manage** để xác nhận domain hiện trong tài khoản. Gửi agent **tên domain chính xác** và cho biết bạn muốn dùng domain gốc hay `www` làm địa chỉ chính. Mặc định kế hoạch chọn domain gốc.

**Nghiệm thu**

Domain thuộc tài khoản của bạn và đã chốt địa chỉ chính. [Ưu đãi Namecheap](https://nc.me/landing/github)

## Phase 3 — Phát hành trên URL GitHub Pages

- [ ] Agent kiểm tra nguồn publish và custom domain hiện tại trong GitHub Pages, cùng trạng thái bản Vercel cũ nếu còn truy cập được. Ghi lại cấu hình đang dùng. Nếu gh-pages đã là nguồn publish, push vào nhánh sẽ phát hành ngay.

- [ ] Agent chuẩn bị danh sách tệp publish. Bản hiện tại có danh tính và email mẫu, nội dung minh họa và nhãn tải CV chưa gắn tệp. Bạn chỉ cần duyệt bản nào được public. Nếu muốn thử hạ tầng ngay, agent có thể chuẩn bị một bản thử được ghi rõ là preview và bỏ các thông tin mẫu dễ bị hiểu là thật. Giữ `noindex` trên bản thử nếu cần và coi URL Pages là công khai.
- [ ] Reviewer kiểm tra tệp trong artifact, đường dẫn dưới `/pancake-portfolio/`, mẫu thông tin cá nhân, nút chưa có đích và cấu hình nhánh. Bạn xác nhận bản nào được công khai và reviewer duyệt SHA trước lần push phát hành đầu tiên.
- [ ] Agent push bản phát hành đã duyệt lên `gh-pages`. Agent ghi lại SHA và URL mặc định để kiểm tra sau khi bật Pages.

**Bạn làm nếu agent thiếu quyền quản trị GitHub**

1. Mở repo **DankDaPancake/pancake-portfolio → Settings → Pages**.
2. Trong **Build and deployment → Source**, chọn **Deploy from a branch**. Chọn nhánh **gh-pages**, thư mục **/(root)**, bấm **Save**. Nếu chưa thấy nhánh, đợi agent xác nhận đã push. Nếu thiếu quyền hoặc repo private không đủ điều kiện Pages, gửi trạng thái màn hình để agent kiểm tra trước khi đổi visibility.
3. Khi GitHub báo đã publish, gửi agent URL mà Pages hiển thị. Agent kiểm tra từ phiên khách, gồm mã HTTP 200, CSS, liên kết nội bộ và đúng phiên bản phát hành.

**Nghiệm thu**

URL Pages chạy đúng bản đã review. [Cấu hình nguồn GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Phase 4 — Xác minh, trỏ DNS và bật HTTPS

**Bạn làm trong Namecheap và GitHub khi cần xác thực hoặc agent thiếu quyền**

1. Trong **GitHub → Settings của tài khoản → Pages → Add a domain**, nhập domain gốc. GitHub sẽ đưa tên và giá trị TXT. Trong Namecheap, vào **Domain List → Manage → Advanced DNS → Host Records** nếu nameserver đang dùng DNS của Namecheap. Bấm **Add New Record**, chọn **TXT Record**, nhập **Host**, **Value** theo GitHub và để **TTL** là **Automatic**, rồi bấm dấu tích xanh để lưu. Ví dụ nếu GitHub hiển thị `_github-pages-challenge-DankDaPancake.example.me`, ô **Host** của Namecheap thường chỉ nhập `_github-pages-challenge-DankDaPancake`. Nếu DNS do dịch vụ khác quản lý, nhập bản ghi ở dịch vụ đó. Khi bản ghi đã phân giải, quay lại GitHub bấm **Verify** và giữ lại TXT.
2. Trong **repo → Settings → Pages → Custom domain**, nhập tên chính đã chọn và bấm **Save** trước khi trỏ các bản ghi phục vụ web. GitHub sẽ thêm `CNAME` vào nhánh phát hành khi deploy từ nhánh. Agent sẽ đồng bộ lại nhánh trước lần phát hành sau.
3. Trong trang quản lý DNS, thêm bốn bản ghi **A** có **Host** `@`, mỗi bản ghi dùng một IP bên dưới. Thêm một bản ghi **CNAME** có **Host** `www`, trỏ tới `dankdapancake.github.io`. Với mỗi hàng, bấm **Add New Record**, chọn loại, điền **Host** và **Value**, để **TTL** là **Automatic**, rồi bấm dấu tích xanh. Nếu đang dùng IPv6, đối chiếu bản ghi **AAAA** với giá trị GitHub công bố. Lưu lại cấu hình hiện tại trước khi thay các bản ghi web trùng host. Giữ nguyên MX và các TXT khác. Các bản ghi web cần rà gồm bản ghi đỗ domain, URL Redirect và A/AAAA/ALIAS/CNAME cũ ở @ hoặc www. Không thêm wildcard. [Quản lý Host Records trên Namecheap](https://www.namecheap.com/support/knowledgebase/article.aspx/434/2237/how-do-i-set-up-host-records-for-a-domain/)

   | Type | Host | Value |
   | --- | --- | --- |
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | dankdapancake.github.io |

4. Đợi trang **Settings → Pages** báo DNS hợp lệ và chứng chỉ được cấp. Bật **Enforce HTTPS** khi tùy chọn khả dụng. DNS có thể mất đến 24 giờ để lan truyền. Chứng chỉ có thể vẫn đang được cấp sau khi DNS đã đúng. Nếu pending, gửi trạng thái để agent kiểm tra DNS và bản ghi xung đột trước khi sửa tiếp.

**Nghiệm thu**

Agent xác minh phân giải DNS bằng `Resolve-DnsName`, kiểm tra HTTPS và chuyển hướng từ tên phụ về tên chính, rồi kiểm tra tài nguyên trên domain mới. Reviewer độc lập kiểm tra lại domain, SHA và kết quả HTTP/TLS. [Xác minh domain GitHub](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) · [Gắn domain GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## Phase 5 — Nghiệm thu và bàn giao

- [ ] Agent ghi lại URL chính, SHA phát hành, nhánh publish, bản ghi DNS và ngày gia hạn. Nếu bản thử còn hoạt động, giữ nhãn thử và `noindex` đến khi bạn duyệt bản công khai cuối cùng. Với bản chính, rà lại metadata và chỉ bỏ `noindex` khi đã sẵn sàng cho lập chỉ mục.
- [ ] Trước khi push bản chính, reviewer duyệt SHA cuối và bạn xác nhận nội dung công khai. Sau khi deploy, reviewer kiểm tra trên mobile và desktop từ URL thật, xác nhận không còn CTA giả trên bản chính, chuyển hướng chính xác và không có tài nguyên tải qua HTTP.
- [ ] Nếu bản mới lỗi, agent khôi phục các tệp runtime từ SHA tốt gần nhất qua commit mới trên `gh-pages`, giữ `CNAME`. Nếu sự cố nằm ở cấu hình DNS, khôi phục bản ghi web theo cấu hình đã lưu. Khi ngừng phục vụ domain ở Pages, gỡ bản ghi trỏ Pages trước khi bỏ cấu hình domain khỏi repo.

**Bạn làm**

Chọn chế độ tự gia hạn phù hợp và ghi lịch kiểm tra trước khi hết hạn năm ưu đãi. Khi domain đã được nghiệm thu, nếu agent thiếu quyền, mở trang chính của repo, bấm bánh răng ở mục **About**, đổi trường **Website** sang URL .me rồi lưu. Cập nhật các liên kết bạn muốn công khai trên hồ sơ cá nhân.
