//Q1 変数

let nickname = 'たくみ';
let age = 28;
console.log('私のニックネームは' + nickname + 'です。年齢は' + age + '歳です。');

//Q2 配列

let language = ['JavaScript', 'PHP', 'Ruby', 'Python', 'Go']
console.log(`私の好きな言語は${language[0]}です。次は${language[3]}を勉強してみたいです。`);

//Q3 オブジェクト

let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(user.age)

//Q4 配列 × オブジェクト

let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];

//Q4 配列 × オブジェクト

console.log(playerList[1].favorites[1]);

//Q5 四則演算

console.log((playerList[0].age + playerList[1].age + playerList[2].age) / 3);

function sayHello() {
  console.log("Hello");
}

//Q6 関数

sayHello();

const sayWorld = function () {
  console.log("World");
}
sayWorld();

//Q7 メソッド

user.birthday = '2000-09-27',
  user.sayHello = function () {
    console.log('Hello！');
  }
user.sayHello();

//Q8 引数

let calc = {};
calc.add = function (x, y) {
  console.log(x + y);
}
calc.add(3, 4);

calc.subtract = function (x, y) {
  console.log(x - y);
}
calc.subtract(11, 1);

calc.multiply = function (x, y) {
  console.log(x * y);
}
calc.multiply(7, 7);

calc.divide = function (x, y) {
  console.log(x / y);
}
calc.divide(10, 2);

//Q9 返り値

function remainder(x, y) {
  return x % y;
}

console.log('5を3で割ったあまりは' + remainder(5, 3) + 'です。');

//Q10 スコープ

//function foo() {
//  let x = 1;
//}
//console.log(x);
//スコープが関数内までしかないローカル変数なので定義した関数内でしか参照できません。
//解決法は関数内にconsole.log(x);を入れて外では関数自体を呼び出します。

//Section6

//Q1 標準組み込みオブジェクト

let random = Math.floor(Math.random() * 10);
console.log('random =>', random);

//Q2 コールバック関数

function text() { console.log('Hello World!') };

setTimeout(text, 3000);

//Q3 if

num = 0;
if (num > 0) {
  console.log('num is greater than 0')
} else if (num < 0) {
  console.log('num is less than o')
} else if (num === 0) {
  console.log('num is 0')
};

//Q4 for

let numbers = [];
for (let i = 0; i < 100; i++) {
  numbers[i] = i;
}
console.log(numbers);

//Q5 for × if

let mixed = [4, '2', 5, '8', '9', 0, 1];
for (let i = 0; i < mixed.length; i++) {
  if (typeof mixed[i] === 'number' && mixed[i] % 2 == 0
  ) {
    console.log('even');
  }
  else if (typeof mixed[i] === 'number' && mixed[i] % 2 == 1) {
    console.log('odd');
  }
  else {
    console.log('not number');
  }
}