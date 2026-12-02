// Bài 0
function checksonguyento(num){
      let temp = 0;
    if(num > 1)
        if(num % 1 == 0)
            if(num % num == 0)
                for(let i = 2; i < num; i++)
                    if(num % i == 0){
                        console.log(`Số ${num} không phải là số nguyên tố`);
                        temp = 1;
                        break;
                    }
                if(temp == 0)
                    console.log(`Số ${num} là số nguyên tố`);
} 
// checksonguyento(1);

// Bài 1
function lietkesochanvasole(num){
    for(let i = 1; i <= num; i ++)
        if(i % 2 == 0){
            console.log(`${i} là số chẵn`);
        }
        else{
            console.log(`${i} là số lẻ`);
        }
}
// lietkesochanvasole(10);

// Bài 2
function bangcuuchuong(){
    for(let a = 2; a < 10; a++)
        for(let b = 1; b < 11; b++){
            let temp = a * b;
            console.log(`${a} x ${b} = ${temp}`);
        }
}
// bangcuuchuong();

// Bài 3
function indaonguoc(num){
    let temp = 0;
    while(num > 0){
        temp = temp * 10;
        temp = temp + (num % 10);
        num = Math.floor(num/10);
    }
    console.log(`${temp}`);
}
indaonguoc(123);

// Bài 4
function inFibonacci(num){

}

// Bài 5
function tinhtongvagiaithua(num){
    let sum = 0;
    let fac = 1;
    if(num > 0){
        for(let i = 0; i <= num; i++){
            sum += i;
        }
        for(let i = num; i > 0; i--){
            fac *= i;
        }
    }
    console.log(`Tổng các số từ 1 đến ${num} là ${sum}`);
    console.log(`Giai thừa của số ${num} là ${fac}`);
}
tinhtongvagiaithua(5);

// Bài 6
function kiemtrasohoanhao(num){
    let temp = 0;
    if(num > 0)
    {
        for(let i = 1; i < num; i++){
            if(num % i == 0){
                temp += i;
            }
        }
        if(num == temp){
            console.log(`${num} là số hoàn hảo`);
        }
        else{
            console.log(`${num} không phải là số hoàn hảo`);
        }
    }
}

kiemtrasohoanhao(12);


// Bài 7
function bieuthuc(num)
{
    let sum = 1;
    if(num > 0){
        for(let i = 2; i <= num; i++)
            sum += 1/(i ** 3);
    }
    console.log(sum.toFixed(3));
}
bieuthuc(3);