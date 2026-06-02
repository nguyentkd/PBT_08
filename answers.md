# PBT 08 - Answers

## Part A - Reading Comprehension

### A1. Function Declaration vs Expression vs Arrow

```javascript
// 1. Function Declaration
function tinhThueBaoHiemDeclaration(luong) {
    const thue = luong > 11000000 ? luong * 0.1 : 0;
    return {
        thuong: thue,
        thuc_nhan: luong - thue
    };
}

// 2. Function Expression
const tinhThueBaoHiemExpression = function (luong) {
    const thue = luong > 11000000 ? luong * 0.1 : 0;
    return {
        thuong: thue,
        thuc_nhan: luong - thue
    };
};

// 3. Arrow Function
const tinhThueBaoHiemArrow = (luong) => {
    const thue = luong > 11000000 ? luong * 0.1 : 0;
    return {
        thuong: thue,
        thuc_nhan: luong - thue
    };
};
```

Hoisting khác nhau như sau:

- Function Declaration được hoist đầy đủ, có thể gọi trước khi khai báo.
- Function Expression và Arrow Function không được hoist theo kiểu callable trước; biến vẫn bị hoist nhưng giá trị chưa gán nên không dùng trước được.

Ví dụ:

```javascript
console.log(tinhThueBaoHiemDeclaration(12000000)); // OK

console.log(tinhThueBaoHiemExpression(12000000)); // ReferenceError / TypeError nếu gọi trước
console.log(tinhThueBaoHiemArrow(12000000));      // ReferenceError / TypeError nếu gọi trước

function tinhThueBaoHiemDeclaration(luong) {
    return { thuong: luong * 0.1, thuc_nhan: luong * 0.9 };
}

const tinhThueBaoHiemExpression = function (luong) {
    return { thuong: luong * 0.1, thuc_nhan: luong * 0.9 };
};

const tinhThueBaoHiemArrow = (luong) => ({ thuong: luong * 0.1, thuc_nhan: luong * 0.9 });
```

### A2. Scope & Closure

Kết quả:

```javascript
console.log(c.increment()); // 1
console.log(c.increment()); // 2
console.log(c.increment()); // 3
console.log(c.decrement()); // 2
console.log(c.getCount());   // 2
```

Output sau 200ms:

```javascript
var: 3
var: 3
var: 3
let: 0
let: 1
let: 2
```

Giải thích:

- `count` nằm trong closure của object do `counter()` trả về, nên các method đều dùng chung biến đó.
- `var` có function scope, không có block scope, nên sau vòng lặp `i` có giá trị cuối là `3`; cả 3 callback cùng đọc chung một biến `i`.
- `let` có block scope và tạo binding riêng cho từng vòng lặp, nên mỗi callback giữ đúng giá trị của lần lặp tương ứng.

### A3. Array Methods

```javascript
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

nums.filter(n => n % 2 === 0);
nums.map(n => n * 3);
nums.reduce((sum, n) => sum + n, 0);
nums.find(n => n > 7);
nums.some(n => n > 10);
nums.every(n => n > 0);
nums.map(n => `Số ${n} là ${n % 2 === 0 ? "chẵn" : "lẻ"}`);
[...nums].reverse();
```

### A4. Object Destructuring & Spread

Kết quả:

```javascript
console.log(name, price, ram, color); // iPhone 16 25990000 8 Titan
console.log(specs);                   // ReferenceError

console.log(updated.price);           // 23990000
console.log(updated.sale);             // true
console.log(product.price);           // 25990000

console.log(product.specs.ram);       // 16
```

Giải thích:

- `specs` không được khai báo riêng, chỉ destructure `specs: { ram, color }` nên không có biến tên `specs` trong scope.
- Spread object tạo bản sao nông (shallow copy), nên `copy.specs` và `product.specs` vẫn trỏ cùng object con.

## Part B - Practice Files

- [product_manager.js](./product_manager.js)
- [shopping_cart.js](./shopping_cart.js)
- [higher_order.js](./higher_order.js)

## Part C - Reasoning

### C1. Refactor processOrders

```javascript
const processOrders = (orders) => orders
    .filter(({ status, total }) => status === "completed" && total > 100000)
    .map(({ id, customer, total }) => ({
        id,
        customer,
        total,
        discount: total * 0.1,
        finalTotal: total * 0.9
    }))
    .sort((a, b) => b.finalTotal - a.finalTotal);
```

### C2. miniArray API

```javascript
const miniArray = {
    map(arr, fn) {
        const result = [];
        for (let index = 0; index < arr.length; index += 1) {
            result.push(fn(arr[index], index, arr));
        }
        return result;
    },
    filter(arr, fn) {
        const result = [];
        for (let index = 0; index < arr.length; index += 1) {
            if (fn(arr[index], index, arr)) {
                result.push(arr[index]);
            }
        }
        return result;
    },
    reduce(arr, fn, initialValue) {
        let index = 0;
        let accumulator = initialValue;

        if (accumulator === undefined) {
            accumulator = arr[0];
            index = 1;
        }

        for (; index < arr.length; index += 1) {
            accumulator = fn(accumulator, arr[index], index, arr);
        }

        return accumulator;
    }
};
```
