// Tất cả đơn vị đo là m

// Bài tập 1
let length = 8;
let width = 6;
let C_rec = (length + width) * 2;
let S_rec = length * width;
console.log(`Chu vi hình chữ nhật có chiều dài là ${length} m và chiều rộng là ${width} m sẽ là ${C_rec} m`);
console.log(`Diện tích hình chữ nhật có chiều dài là ${length} m và chiều rộng là ${width} m sẽ là ${S_rec} m²`);

// Bài tập 2
let r = 5;
let pi = 3.14159;
let C_cir = 2 * r * pi;
let S_cir = r * r * pi;
console.log(`Chu vi hình tròn có bán kính ${r} m sẽ là ${C_cir} m`);
console.log(`Diện tích hình tròn có bán kính ${r} m sẽ là ${S_cir} m²`);

// Bài tập 3
let usage = 100;
let payment = usage * 1500;
console.log(`Tổng số tiền cần trả cho ${usage} số điện sẽ là ${payment} VND`);

// Bài tập 4
let height = 176;
let weight = 70;
let BMI = weight / (height * height);
console.log(`Chỉ số BMI cho bạn có chiều cao ${height} m và cân nặng ${weight} kg sẽ là ${BMI} kg/m²`);

// Bài tập 5
let a = 8;
let b = 12;
let h = 5;
let S_trap = ((a + b) * h) / 2;
console.log(`Diện tích hình thang có cạnh đáy nhỏ là ${a} m và cạnh đáy lớn là ${b} m và chiều nhỏ là ${h} m sẽ là ${S_trap} m²`);

// Bài tập 6
let num = 9;
let num1 = 10;
if(num % 2 == 0){
    console.log(`${num} là số chẵn`);
}
if(num % 2 != 0){
    console.log(`${num} là số lẻ`);
}
if(num1 % 2 == 0){
    console.log(`${num1} là số chẵn`);
}
if(num1 % 2 != 0){
    console.log(`${num1} là số lẻ`);
}

// Bài số 7
let a1 = 11;
let a2 = 35;
let a3 = 67;

let temp = 0;

if(temp < a1)
    temp = a1;
if(temp < a2)
    temp = a2;
if(temp < a3);
    temp = a3;
console.log(`Số lớn nhất trong dãy số ${a1}, ${a2}, ${a3} sẽ là ${temp}`);

// Bài tập 8
let b1 = 44;
let b2 = 44;
let b3 = 72;

if(b1 + b2 > b3){
    if(b1 + b3 > b2)
        if(b2 + b3 > b1){
            if(b1 == b2 || b1 == b3){
                console.log(`Giá trị 3 cạnh ${b1}, ${b2}, ${b3} có đủ điều tạo thành 1 tam giác cân`);
            }
            else if(b1 * b1 + b2 * b2 == b3 * b3){
                console.log(`Giá trị 3 cạnh ${b1}, ${b2}, ${b3} có đủ điều tạo thành 1 tam giác vuông`);
            }
            else if(b1 * b1 + b2 * b2 > b3 * b3){
                console.log(`Giá trị 3 cạnh ${b1}, ${b2}, ${b3} có đủ điều tạo thành 1 tam giác nhọn`);
            }   
            else if(b1 * b1 + b2 * b2 < b3 * b3){
                console.log(`Giá trị 3 cạnh ${b1}, ${b2}, ${b3} có đủ điều tạo thành 1 tam giác tù`);
            }
        }   
}

else{
    console.log(`Giá trị 3 cạnh ${b1}, ${b2}, ${b3} không thể tạo thành tam giác`);
}

// Bài tập 9
let a4 = 'K';

if(a4 >= 'A' && a4 <= 'Z')
    console.log(`${a4} là chữ cái in hoa`);
else if(a4 >= 'a' && a4 <= 'a')
    console.log(`${a4} là chữ cái in thường`);
else
    console.log(`${a4} không phải là ký tự chữ cái`);

// Bài tập 10
let year = 2024;
if(year % 4 == 0)
    console.log(`${year} là năm nhuận`);
else
    console.log(`${year} không phải là năm nhuận`);

// Bài tập 11
let n = 10;
let sum = 0;
for(let i = 1; i <= n; i++){
    sum += i;
}
console.log(`Tổng của dãy số tự nhiên từ 1 đến ${n} là ${sum}`);