/*
TASK K: 

Shunday function yozing, u string qabul qilsin va string ichidagi unli harflar sonini qaytarsin.
MASALAN: countVowels("string") return 1;
*/

// Masalani yechimi:
function countVowels(str) {
    let vowels = "aeiou";
    let count = 0;
    for ( let i = 0; i< str.length; i++) {
        if(vowels.includes(str[i])) {
            count++;
        }
    }
    return count;
}

console.log(countVowels("string"));







/*
TASK F:

Yagona string argumentga ega findDoublers nomli function tuzing
Agar stringda bittadan ortiq bir xil harflar ishtirok etgan bo'lsa
true yokida false natija qaytarsin.

MASALAN: findDoublers("hello"); natija true qaytadi. Sababi ikki marotaba takrorlangan 'll' harfi mavjud!
*/

// Masalani yechimi:
// function findDoublers(str) {
//     for (let i = 0; i < str.length; i++) {
//         for (let j = i + 1; j < str.length; j++) {
//             if (str[i] === str[j]) {
//                 return true;
//             }
//         }
//     }

//     return false;
// }

// console.log(findDoublers("hello")); // true


/*
TASK D : 

Shunday function tuzing, u 2ta string parametr ega bolsin, hamda agar har ikkala string bir hil harflardan iborat bolsa true aks holda false qaytarsin

MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;*/

// Masalani yechimi:

// function checkContent(str1, str2) {
//   if (str1.length !== str2.length) {
//     return false;
//   }

//   let a = str1.split("").sort().join("");
//   let b = str2.split("").sort().join("");
//   return a === b;
// }
// console.log(checkContent("mitgroup", "gmtiprou"));

// console.log("$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$4$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$")

/*
MITASK-C 

Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!
*/

// Masalani yechimi:

// const moment = require("moment");

// class Shop {
//   constructor(non, lagmon, cola) {
//     this.non = non;
//     this.lagmon = lagmon;
//     this.cola = cola;
//   }

//   vaqt() {
//     return moment().format("HH:mm");
//   }

//   qoldiq() {
//     return `Hozir ${this.vaqt()} da ${this.non}ta non, ${this.lagmon}ta lagmon va ${this.cola}ta cola mavjud`;
//   }

//   sotish(mahsulot, miqdor) {
//     if (mahsulot === "non") {
//       if (this.non < miqdor) {
//         return "Non yetarli emas";
//       }
//       this.non -= miqdor;
//     } else if (mahsulot === "lagmon") {
//       if (this.lagmon < miqdor) {
//         return "Lagmon yetarli emas";
//       }
//       this.lagmon -= miqdor;
//     } else if (mahsulot === "cola") {
//       if (this.cola < miqdor) {
//         return "Cola yetarli emas";
//       }
//       this.cola -= miqdor;
//     } else {
//       return "Bunday mahsulot mavjud emas";
//     }

//     return `Hozir ${this.vaqt()} da ${miqdor}ta ${mahsulot} sotildi`;
//   }

//   qabul(mahsulot, miqdor) {
//     if (mahsulot === "non") {
//       this.non += miqdor;
//     } else if (mahsulot === "lagmon") {
//       this.lagmon += miqdor;
//     } else if (mahsulot === "cola") {
//       this.cola += miqdor;
//     } else {
//       return "Bunday mahsulot mavjud emas";
//     }

//     return `Hozir ${this.vaqt()} da ${miqdor}ta ${mahsulot} qabul qilindi`;
//   }
// }

// const shop = new Shop(4, 5, 2);

// console.log(shop.qoldiq());

// console.log(shop.sotish("non", 3));

// console.log(shop.qabul("cola", 4));

// console.log(shop.qoldiq());

// console.log("$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$4$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$")

// TASK B:

// Masalani izohi
// Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
// MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

// Masalani yechimi:
// function countDigits(string) {
//   let count = 0;

//   for (let i = 0; i < string.length; i++) {
//     if (string[i] >= "0" && string[i] <= "9") {
//       count++;
//     }
//   }
//   return count;
// }

// console.log(countDigits("ad2a54y79wet0sfgb9"));

// console.log("$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$4$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$")

// A - TASK

// Masalani izohi
// A-TASK:
// Shunday 2 parametrli function tuzing,
// hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini
// return qilishi kerak boladi.
// MASALAN countLetter("e", "engineer") 3ni return qiladi.

// Masalani yechimi:

// function countLetter(tekshiruv, soz) {
//   let count = 0;

//   for (let index = 0; index < soz.length; index++) {
//     if (soz[index] === tekshiruv) {
//       count++;
//     }
//   }
//   return count;
// }

// console.log(countLetter("e", "engineer"));

// console.log("$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$4$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$")

// console.log("Jack Ma maslahatlari");
// const list = [
//   "yaxshi talaba boling", // 0-20
//   "togri boshliq tanlang va koproq hato qiling", // 20-30
//   "ozingizga ishlashingizni boshlang", // 30-40
//   "siz kuchli bolgan narsalarni qiling", // 40-50
//   "yoshlarga investitsiya qiling", // 50-70
//   "endi dam oling, foydasi yoq endi", // 60
// ];

// CALBACK function
// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("insert a number", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setTimeout(function () {
//       callback(null, list[5]);
//     }, 5000);
//   }
// }

// console.log("passed here 0");
// maslahatBering(65, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log("javob:", data);
//   }
// });
// console.log("passed here 1");

// console.log("$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$")

// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("insert a number", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setInterval(function () {
//       callback(null, list[5]);
//     }, 1000);
//   }
// }

// console.log("passed here 0");
// maslahatBering(65, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log("javob:", data);
//   }
// });
// console.log("passed here 1");

// console.log("$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$")

// ASYNC funtion
// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
// return list[5];

// return new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve(list[5]);
//   }, 5000);
// });

//     return new Promise((resolve, reject) => {
//       setInterval(() => {
//         resolve(list[5]);
//       }, 1000);
//     });
//   }
// }

// console.log("$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$")

// call via then/catch
// console.log("passed here 0");
// maslahatBering(65)
//   .then((data) => {
//     console.log("javob:", data);
//   })
//   .catch((err) => {
//     console.log("ERROR:", err);
//   });
// console.log("passed here 1");

// console.log("$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$")

// call via async / await
// async function run() {
//   let javob = await maslahatBering(20);
//   console.log(javob);
//   javob = await maslahatBering(65);
//   console.log(javob);
//   javob = await maslahatBering(41);
//   console.log(javob);
// }
// run();

// async function run() {
//   let javob = await maslahatBering(65);
//   console.log(javob);
// }
// run();
