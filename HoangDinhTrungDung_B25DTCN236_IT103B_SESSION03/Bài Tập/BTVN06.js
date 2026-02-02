let totalFeedback = 0;

let warningFeedback = 0;
let mediumFeedback = 0;
let lightFeedback = 0;

let improveCount = 0;
let positiveCount = 0;

while (true) {
    let feedback = prompt("Có khiếu nại/phản hồi mới không? (có/không)");

    if (feedback == "không" || feedback == null) {
        break;
    }

    if (feedback != "có") {
        alert("Nhập sai, nhập lại");
        continue;
    }

    let name = prompt("Nhập tên bạn đọc : ");
    while (name == "") {
        name = prompt("Tên không được để trống, nhập lại : ");
    }

    let id = prompt("Nhập mã thẻ bạn đọc : ");

    let type = prompt(
        "Nhập loại phản hồi:\n1. Khiếu nại\n2. Đề xuất cải thiện\n3. Phản hồi tích cực"
    );
    type = Number(type);

    while (type != 1 && type != 2 && type != 3) {
        type = Number(prompt("Nhập sai, nhập lại loại (1-3):"));
    }

    let level = 0;
    if (type == 1) {
        level = Number(prompt("Nhập mức độ khiếu nại:\n1. Nhẹ\n2. Trung bình\n3. Nghiêm trọng"));

        while (level != 1 && level != 2 && level != 3) {
            level = Number(prompt("Nhập lại mức độ (1-3):"));
        }
    }

    let content = prompt("Nhập nội dung phản hồi:");

    totalFeedback++;

    if (type == 1) {
        if (level == 3) {
            warningFeedback++;
            console.log("Khiếu nại nghiêm trọng, báo lãnh đạo");
        }

        if (level == 2) {
            mediumFeedback++;
            console.log("Khiếu nại trung bình, xử lý trong ngày");
        }

        if (level == 1) {
            lightFeedback++;
            console.log("Khiếu nại nhẹ, xử lý tại quầy");
        }
    }

    if (type == 2) {
        improveCount++;
        console.log("Đã ghi nhận đề xuất cải thiện");
    }

    if (type == 3) {
        positiveCount++;
        console.log("Cảm ơn phản hồi tích cực");
    }
}

console.log("BÁO CÁO CUỐI CA");
console.log("Tổng phản hồi : ", totalFeedback);
console.log("Khiếu nại nghiêm trọng : ", warningFeedback);
console.log("Khiếu nại trung bình : ", mediumFeedback);
console.log("Khiếu nại nhẹ : ", lightFeedback);
console.log("Đề xuất cải thiện : ", improveCount);
console.log("Phản hồi tích cực : ", positiveCount);

