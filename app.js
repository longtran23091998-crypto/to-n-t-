// Nhập chiều rộng
let inputWidth = prompt("Nhập chiều rộng:");

// Nhập chiều cao
let inputHeight = prompt("Nhập chiều cao:");

// Chuyển từ chuỗi sang số nguyên
let width = parseInt(inputWidth);
let height = parseInt(inputHeight);

// Tính diện tích
let area = width * height;

// Hiển thị kết quả
document.write("Chiều rộng: " + width + "<br>");
document.write("Chiều cao: " + height + "<br>");
document.write("Diện tích hình chữ nhật là: " + area);