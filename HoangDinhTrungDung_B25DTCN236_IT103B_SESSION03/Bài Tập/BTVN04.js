let totalBook = 0;
let lostBook = 0;
let outOfStockBook = 0;
let quantityBook = 0;
let normalBook = 0;

while (true) {
    let choice = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");

    if (choice == "không") {
        break;
    }

    if (choice != "có") {
        alert("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    let bookId;
    while (true) {
        bookId = prompt("Nhập mã sách:");
        if (bookId && bookId.trim() != "") {
            break;
        }
        alert("Mã sách không được để trống!");
    }

    let bookName = prompt("Nhập tên sách:");

    let quantity;
    while (true) {
        quantity = Number(prompt("Nhập số lượng thực tế trong kho (>= 0):"));
        if (Number.isInteger(quantity) && quantity >= 0) {
            break;
        }
        alert("Số lượng không hợp lệ!");
    }

    let status;
    while (true) {
        status = Number(prompt("Nhập tình trạng sách:\n1 - Bình thường\n2 - Mất"));
        if (status == 1 || status == 2) {
            break;
        }
        alert("Tình trạng không hợp lệ!");
    }

    totalBook++;

    if (status == 2) {
        console.log(`Sách ${bookId} : Sách mất`);
        lostBook++;
    } 
    else if (status == 1 && quantity == 0) {
        console.log(`Sách ${bookId} : Sách hết`);
        outOfStockBook++;
    } 
    else if (status == 1 && quantity >= 10) {
        console.log(`Sách ${bookId} : Sách tồn kho nhiều`);
        quantityBook++;
    } 
    else {
        console.log(`Sách ${bookId} : Sách tồn kho bình thường`);
        normalBook++;
    }
}

console.log("BÁO CÁO KIỂM KÊ");
console.log(`Tổng số sách đã kiểm kê : ${totalBook} cuốn`);
console.log(`Số sách mất : ${lostBook} cuốn`);
console.log(`Số sách hết hàng : ${outOfStockBook} cuốn`);
console.log(`Số sách tồn kho nhiều : ${quantityBook} cuốn`);
console.log(`Số sách tồn kho bình thường : ${normalBook} cuốn`);
