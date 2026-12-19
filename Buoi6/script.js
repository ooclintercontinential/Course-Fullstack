// Level 1
let arr = [1,2,3,3,6,3,3,3,3,4,5,6];

// Level 1.1:
let temp = 0;
let temp1 = arr[0];
for(let i = 0; i < arr.length; i++){
    if(temp < arr[i])
        temp = arr[i];
    if(temp1 > arr[i])
        temp1 = arr[i];
}
console.log(`Số có giá trị nhỏ nhất của mảng là ${temp1}`);
console.log(`Số có giá trị lớn nhất của mảng là ${temp}`);

// Lvel 1.2:
let sum = 0;
let prod = 1;
let average = 0;
for(let i = 0; i < arr.length; i++){
    // Tính tổng
    sum += arr[i];
    prod *= arr[i];
}
average = sum / arr.length;
console.log(`Tổng của mảng là ${sum}`);
console.log(`Tích của mảng là ${prod}`);
console.log(`Trung bình của mảng là ${average}`);

// Level 1.3
temp = 0;
for(let i = 0; i < arr.length; i++){
    // Đếm số 3
    if(arr[i] == 3)
        temp++;
}
console.log(`Mảng có ${temp} số 3`);

// Level 1.4
let arr1 = [];

for(let i = 0; i < arr.length; i++){
    if(arr[i] > 1){
        let temp = 0;
        for(j = 2; j < arr[i]; j++)
            if(arr[i] % j == 0){
                temp = 1;
                break;
            }
        if(temp == 0){
            let exist = 0;
            for(let k = 0; k < arr1.length; k++)
                if(arr[i] == arr1[k]){
                    exist = 1;
                    break;
                }
            if(exist == 0){
                arr1.push(arr[i]);
            }
        }
    }
}

console.log(`Mảng có tổng cộng là ${arr1.length} số nguyên tố bao gồm: ${arr1}`);

// Level 1.4
let pos = 3;
for(let i = pos; i < arr.length - 1; i++)
        arr[i] = arr[i + 1];
arr.pop();
console.log("Mảng sau khi xóa:", arr);

// Level 1.6
for(let i = 0; i < arr.length; i++){
    if(arr[i] == 2){
        for(let j = i; j < arr.length - 1; j++){
            arr[j] = arr[j + 1];
        }
        arr.pop();
        i--;
    }
}

console.log("Mảng sau khi xóa:", arr);

// Level 1.7
for (let i = 0; i < arr.length; i++) {
    if(arr[i] == 6){
        for(let j = arr.length; j > i + 1; j--){
            arr[j] = arr[j - 1];
        }
        arr[i + 1] = 8;
    }
}

console.log("Mảng sau khi chèn:", arr);

// Level 1.8
temp = 0;
for (let i = 0; i < arr.length; i++) {
    temp = arr[i];
    for(let j = i; j < arr.length; j++)
        if(arr[i] > arr[j]){
            arr[i] = arr[j];
            arr[j] = temp;
        }
}

console.log("Mảng sau khi sắp xếp tăng dần:", arr);

// Level 2: Bài 1
temp = 0;
arr = [1,2,3,3,6,3,3,3,3,4,5,6,0];
for (let i = 0; i < arr.length; i++) {
    if(arr[i] % 2 == 0 && arr[i+1] % 2 == 0){
        temp = 1;
        break;
    }
}
if(temp == 1){
    console.log(`YES - Mảng có 2 số chẵn gần nhau`);
}
else{
    console.log(`NO - Mảng không có 2 số chẵn gần nhau`);
}

let odd = [];
let even = [];

for (let i = 0; i < arr.length; i++) {
    if(arr[i] % 2 == 0){
        if(arr[i] == 0)
            even.push(-1);
        else
            even.push(arr[i]);
    }
    else{
        odd.push(arr[i]);
    }
}

temp = 0;
for (let i = 0; i < even.length; i++) {
    temp = even[i];
    for(let j = i; j < even.length; j++)
        if(even[i] < even[j]){
            even[i] = even[j];
            even[j] = temp;
        }
}

temp = 0;
for (let i = 0; i < odd.length; i++) {
    temp = odd[i];
    for(let j = i; j < odd.length; j++)
        if(odd[i] < odd[j]){
            odd[i] = odd[j];
            odd[j] = temp;
        }
}

console.log(`Mảng có giá trị giảm dần bao gồm các số sau chẵn ${even} - số lẻ ${odd}`);

// Level 2: Bài 2
let x = 7;
temp = 0;
for (let i = 0; i < arr.length; i++)
    if(arr[i] < x)
        temp++;
console.log(`Tổng số các giá trị nhỏ hơn 7 trong mảng trên là ${temp}`);

sum = 0;
temp = 0;
for(let i = 0; i < arr.length; i++){
    if(arr[i] % 3 == 0 && arr[i] % 5 != 0){
        sum += arr[i];
        temp++;
    }
}
let avg = sum / temp;
console.log(`Trung bình cộng các số chia hết cho 3 mà không chia hết cho 5 trong mảng là: ${avg}`);

temp = 0;
for (let i = 0; i < arr.length; i++) {
        if(arr[i] < arr[i + 1]){
            temp = 1;
        }
        else{
            temp = 0;
            break;
        }
}

for (let i = 0; i < arr.length; i++) {
        if(arr[i] > arr[i + 1]){
            temp = 1;
        }
        else{
            temp = 0;
            break;
        }
}

if(temp == 1)
    console.log(`YES - Mảng đã được sắp xếp tăng dần hoặc giảm dần`);
else
    console.log(`NO - Mảng chưa được sắp xếp tăng dần hoặc giảm dần`);

// Level 2: Bài 3
arr = [-2.5, 0, 3.14, 10, 7.85];
temp = 0;
sum = 0;
let count = 0;
for(let i = 0; i < arr.length; i++){
    temp = Math.floor(arr[i]);
    if(temp % 2 == 0){
        sum += arr[i];
        count++;
    }
}
if(count > 1)
    console.log(`Trung bình cộng các phần tử nguyên chẵn là ${sum / count}`);
else
    console.log(`Mảng trên không có phần tử nguyên chẵn nào ${-1}`);

// Level 2: Bài 4
arr = [1,2,3,3,6,3,3,3,3,4,5,6];
for(let i = 0; i < arr.length; i++){
    if(arr[i] % 2 == 0 && arr[i] != 0)
        arr[i]++;
    temp = 0;
    temp1 = 0;
    for(let j = 2; j < arr[i]; j++){
        if(arr[i] % j)
            temp++;
        if(temp >= 2)
            for(let k = 2; k < arr[i]; k++)
                for(let l = 2; l < k; l++){
                    if(l % k != 0)
                        temp1++;
                    if(temp1 < 2){
                        temp1 = l;
                        break;
                    }
                    if(temp1 >= 2){
                        arr[i]++;
                    }
                }
            arr[i] = temp1;
        }
}
