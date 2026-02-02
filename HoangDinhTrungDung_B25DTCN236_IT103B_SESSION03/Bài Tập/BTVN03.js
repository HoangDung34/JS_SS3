let trueCount = 0;
let faileCount = 0;

while (true) {
    let choice = prompt("Có yêu cầu gia hạn mới không? (có/không)");

    if (choice == "không") {
        break;
    }

    if (choice != "có") {
        alert("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    console.log("XỬ LÝ KẾT QUẢ");

    let Name = prompt("Nhập tên bạn đọc:");
    let bookName = prompt("Nhập tên sách:");

    let borrowDays;
    let extendDays;

    while (true) {
        borrowDays = Number(prompt("Nhập số ngày đã mượn hiện tại (>= 1):"));
        if (Number.isInteger(borrowDays) && borrowDays >= 1) {
            break;
        }
        alert("Dữ liệu không hợp lệ. Vui lòng nhập lại!");
    }

    while (true) {
        extendDays = Number(prompt("Nhập số ngày muốn gia hạn thêm (>= 1):"));
        if (Number.isInteger(extendDays) && extendDays >= 1) {
            break;
        }
        alert("Dữ liệu không hợp lệ. Vui lòng nhập lại!");
    }

    let totalDays = borrowDays + extendDays;

    if (totalDays > 60) {
        console.log("Không được gia hạn : Tổng thời gian vượt quá 60 ngày tối đa");
        faileCount++;
    } else if (borrowDays > 45) {
        console.log("Không được gia hạn : Đã mượn quá lâu (>45 ngày)");
        faileCount++;
    } else if (totalDays <= 30) {
        console.log("Gia hạn thành công");
        trueCount++;
    } else {
        console.log("Không được gia hạn theo quy định hiện hành");
        faileCount++;
    }
}

console.log("THỐNG KÊ CA LÀM VIỆC");
console.log(`Số lần gia hạn thành công : ${trueCount}`);
console.log(`Số lần gia hạn không thành công : ${faileCount}`);
