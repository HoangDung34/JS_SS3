let password = "";
password = prompt("MỜi nhập mật khẩu");
let count = 0;
let flag = true;
while (password != "admin123") {
    if (count == 2) {
        flag = false;
        break;
    }
    count++;
    password = prompt(`mật khẩu chưa đúng số lần nhập lại còn : ${3 - count} lần`);
}

if (flag) {
    console.log("chào admin cho chọn chức năng");
    let numberBook = +prompt("bạn muốn nhập bao nhiêu cuốn sách");
    for (let i = 0; i < numberBook; i++) {
        let priceBook = +prompt(`nhập giá tiền quyển sách thứ : $(i + 1)`);
        if (priceBook <= 0) {
            continue;
        }
        sum += priceBook;
    }
} else {
    console.log("đăng nhập quá số lần");
}

let choice;

    do {
        choice = prompt(`
====== MENU ======
1. Nhập lô sách mới
2. Vẽ sơ đồ kệ sách
3. Thoát
==================
Chọn chức năng (1-3):
        `);

        switch (choice) {
            case "1": {
                let sum = 0;
                let numberBook = +prompt("Bạn muốn nhập bao nhiêu cuốn sách?");

                for (let i = 0; i < numberBook; i++) {
                    let priceBook = +prompt(`Nhập giá tiền quyển sách thứ ${i + 1}:`);

                    if (priceBook <= 0) {
                        alert("Giá không hợp lệ, bỏ qua!");
                        continue;
                    }

                    sum += priceBook;
                }

                console.log(`Tổng giá trị nhập kho: ${sum}`);
                break;
            }

            case "2":
                for (let k = 1; k <= 3; k++) {
                    for (let h = 1; h <= 5; h++) {
                        if (k === 2 && h === 3) {
                            console.log(`Khu vực ${k} - Kệ ${h} (Đang sửa chữa)`);
                            continue;
                        }
                        console.log(`Khu vực ${k} - Kệ ${h}`);
                    }
                }
                break;

            case "3":
                console.log("Hẹn gặp lại!");
                break;

            default:
                alert("Lựa chọn không hợp lệ!");
        }

    } while (choice !== "3");

