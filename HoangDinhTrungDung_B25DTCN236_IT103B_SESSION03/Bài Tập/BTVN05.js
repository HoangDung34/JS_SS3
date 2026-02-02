let totalRequests = 0;
let trueCount = 0;
let faileCount = 0;
let pendCount = 0;

while (true) {
    let choice = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");

    if (choice == "không") {
        break;
    }

    if (choice != "có") {
        alert("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    console.log("XỬ LÝ YÊU CẦU ĐẶT TRƯỚC");

    let name = prompt("Nhập tên bạn đọc : ");
    let bookId = prompt("Nhập mã sách muốn đặt trước : ");
    let bookName = prompt("Nhập tên sách : ");

    let waitDays;
    while (true) {
        waitDays = Number(prompt("Nhập số ngày dự kiến chờ (>= 1):"));
        if (Number.isInteger(waitDays) && waitDays >= 1) {
            break;
        }
        alert("Số ngày không hợp lệ!");
    }

    let priority;
    while (true) {
        priority = Number(prompt("Nhập mức ưu tiên:\n1 - Sinh viên\n2 - Giảng viên/Nghiên cứu\n3 - Nhân viên thư viện"));
        if (priority == 1 || priority == 2 || priority == 3) {
            break;
        }
        alert("Mức ưu tiên không hợp lệ!");
    }

    totalRequests++;

    if (waitDays > 45) {
        console.log("Từ chối : Thời gian chờ quá lâu (>45 ngày)");
        faileCount++;
    }
    else if (priority == 3) {
        console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
        trueCount++;
    }
    else if (priority == 2 && waitDays <= 30) {
        console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
        trueCount++;
    }
    else if (priority == 1 && waitDays <= 21) {
        console.log("Đặt trước thành công");
        trueCount++;
    }
    else {
        console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
        pendCount++;
    }
}

console.log("BÁO CÁO CUỐI CA");
console.log(`Tổng số yêu cầu đã xử lý : ${totalRequests}`);
console.log(`Số yêu cầu đặt trước thành công : ${trueCount}`);
console.log(`Số yêu cầu bị từ chối : ${faileCount}`);
console.log(`Số yêu cầu chờ xét duyệt : ${pendCount}`);
