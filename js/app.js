let array = [6, 5, 4, 3, 2, 1, 0,];
console.log(array.splice(2, 3, 4, 'salom'));
console.log(array);

let arr = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0];
console.log(arr.splice(2, 3, 4, 'alik'));
console.log(arr);

let ar = [12, 11, 10, 9, 8, 7, 6,];
console.log(arr.splice(2, 3, 4, 'text'));
console.log(arr);

let a = [89, 12, 34, 5, 1, 4, 1, 5, 8];
console.log(a.splice(3, 1, 'join'));
console.log(a);

let b = [6, 5, 4, 3, 2, 1, 0,];
console.log(b.splice(2, 3, 4, 'texts'));
console.log(b);
// --------------------------------------------------------------------------------------

let texxt = ['salom', 'alik', 'qabul'];
console.log(texxt.indexOf('lorem'));

let numsz = ['mashina', 'lorem', 'velik'];
console.log(numsz.indexOf('lorem'));

let nums = ['BMW', 'MERS', 'BUGATI'];
console.log(nums.indexOf('lorem'));
// ------------------------------------------------------------------------------------------

let countries = ["Poland", "Swiden", "Usa", "Canada"];
console.log(countries.every((countries) => countries.length > 5));

let countriess = ["Messi", "Ronaldo", "Neymar", "Lewandowski"];
console.log(countriess.every((countriess) => countriess.length > 5));

let countriesss = ["English", "Uzbekistan", "Fransiya", "Poland"];
console.log(countriesss.every((countriesss) => countriesss.length > 5));
//----------------------------------------------------------------------------------------------

let pumkins = countries.some(pumkin => pumkin.includes('i'))
console.log(pumkins);

let pumkinss = countriess.some(pumkinss => pumkinss.includes('b'))
console.log(pumkinss);

let number1 = countriesss.some(number1 => number1.includes('l'))
console.log(number1);
// -----------------------------------------------------------------------------------------------

let sonlar = [0, 1, 78, 9,  8, 7, 12, 678, 90];
console.log(sonlar.sort());

let sonlar1 = [9, 1, 7, 90, 12, 9, 12, 678, 90];
console.log(sonlar1.sort());

let sonlar2 = [12, 10, 78, 9,  8, 7, 12, 678, 90];
console.log(sonlar2.sort());
// -----------------------------------------------------------------------------------------------

