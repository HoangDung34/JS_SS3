let returnBook = Number(prompt("Hôm nay có bao nhiêu lượt trả sách?"));

let count = 0;

for (let i = 1; i <= returnBook; i++) {
    console.log(`Lượt trả thứ ${i}`);

    let returnName = prompt("Nhập tên người trả: ");
    let nameBook = prompt("Nhập tên sách: ");
    let borrowDays;

    while (true) {
        borrowDays = Number(prompt("Nhập số ngày đã mượn (>= 1):"));

        if (Number.isInteger(borrowDays) && borrowDays >= 1) {
            break;
        } else {
            alert("Số ngày không hợp lệ. Vui lòng nhập lại!");
        }
    }

    if (borrowDays <= 14) {
        console.log("Trả đúng hạn");
    } else if (borrowDays <= 21) {
        console.log("Trả muộn nhẹ + phạt nhắc nhở");
        count++;
    } else {
        console.log("Quá hạn nghiêm trọng + cần ghi biên bản phạt");
        count++;
    }
}

console.log("THỐNG KÊ CUỐI NGÀY");
console.log(`Tổng số lượt trả sách: ${returnBook}`);
console.log(`Số lượt trả muộn (>= 15 ngày): ${count}`);
