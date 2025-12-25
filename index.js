let message = "Hello!";
let phrase = message;
let user = {
    name: "John"
};
let usere = { name: "John" };
let admin = usere;
let usera = { name: 'John' };
let admine = usera;
admin.name = 'Pete';
console.log(usera.name);
let a = {};
let b = a;
console.log( a == b );
console.log( a === b );
let aa = {};
let ba = {};
console.log( aa == ba );
const userq = {
    name: "John"
};
userq.name = "Pete"; // (*)
console.log(userq.name);
let userw = {
    name: "John",
    age: 30
};

let clone = {};
for (let key in userw) {
    clone[key] = userw[key];
}
clone.name = "Pete";
console.log( user.name );
let userc = { name: "John" };

let permissions1 = { canView: true };
let permissions2 = { canEdit: true };
Object.assign(userc, permissions1, permissions2);
console.log(userc.name);
console.log(userc.canView);
console.log(userc.canEdit);
let users = { name: "John" };
Object.assign(users, { name: "Pete" });
console.log(users.name);
let userz = {
    name: "John",
    age: 30
};
let clonea = Object.assign({}, userz);
console.log(clonea.name);
console.log(clonea.age);
let userx = {
    name: "John",
    sizes: {
        height: 182,
        width: 50
    }
};
console.log( userx.sizes.height );
let useraa = {
    name: "John",
    sizes: {
        height: 182,
        width: 50
    }
};
let clonez = Object.assign({}, useraa);
console.log( useraa.sizes === clonez.sizes );
useraa.sizes.width = 60;
console.log(clonez.sizes.width);
let userww = {
    name: "John",
    sizes: {
        height: 182,
        width: 50
    }
};
let clonee = structuredClone(userww);
console.log( userww.sizes === clonee.sizes );
userww.sizes.width = 60;
console.log(clonee.sizes.width);
let userqq = {};
userqq.me = userqq;
let clonexx = structuredClone(userqq);
console.log(clonexx.me === clonexx);
let billion = 1000000000;
let billione = 1_000_000_000;
let billiona = 1e9;
console.log( 7.3e9 );
1e3 === 1 * 1000;
1.23e6 === 1.23 * 1000000;
let mcsa = 0.000001;
let mcs = 1e-6;
1e-3 === 1 / 1000;
1.23e-6 === 1.23 / 1000000;
1234e-2 === 1234 / 100;
console.log( 0xff );
console.log( 0xFF );
let aq = 0b11111111;
let bq = 0o377;
console.log( aq == bq);
let num = 255;
console.log( num.toString(16) );
console.log( num.toString(2) );
console.log( 123456..toString(36) );
let nume = 1.23456;
console.log( Math.round(nume * 100) / 100 );
let numa = 12.34;
console.log( numa.toFixed(1) );
let numq = 12.36;
console.log( numq.toFixed(1) );
let numx = 12.34;
console.log( numx.toFixed(5) );
console.log( 1e500 );
console.log( 0.1 + 0.2 == 0.3 );
console.log( 0.1 + 0.2 );
console.log(0.1.toString(2));
console.log(0.2.toString(2));
console.log((0.1 + 0.2).toString(2));
console.log( 0.1.toFixed(20) );
let sum = 0.1 + 0.2;
console.log( sum.toFixed(2) );
let sume = 0.1 + 0.2;
console.log( +sume.toFixed(2) );
console.log( (0.1 * 10 + 0.2 * 10) / 10 );
console.log( (0.28 * 100 + 0.14 * 100) / 100);
console.log( 9999999999999999 );
console.log( isNaN(NaN) );
console.log( isNaN("str") );
console.log( NaN === NaN );
console.log( isFinite("15") );
console.log( isFinite("str") );
console.log( isFinite(Infinity) );
console.log( parseInt('100px') );
console.log( parseFloat('12.5em') );
console.log( parseInt('12.3') );
console.log( parseFloat('12.3.4') );
console.log( parseInt('0xff', 16) );
console.log( parseInt('ff', 16) );
console.log( parseInt('2n9c', 36) );
console.log( Math.random() );
console.log( Math.random() );
console.log( Math.random() );
console.log( Math.max(3, 5, -10, 0, 1) );
console.log( Math.min(1, 2) );
console.log( Math.pow(2, 10) );
function random(min, max) {
    return min + Math.random() * (max - min);
}
console.log(random(1, 5));
console.log(random(1, 5));
console.log(random(1, 5));
let single = 'single-quoted';
let double = "double-quoted";
let backticks = `backticks`;
function sumaa(a, b) {
    return a + b;
}
console.log(`1 + 2 = ${sumaa(1, 2)}.`);
let guestList = `Guests:
 * John
 * Pete
 * Mary
`;
console.log(guestList);
let guestLista = "Guests:\n * John\n * Pete\n * Mary";
console.log(guestLista);
let str1 = "Hello\nWorld";
let str2 = `Hello
World`;
console.log(str1 == str2);
console.log( `The backslash: \\` );
console.log( 'I\'m the Walrus!' );
console.log( `My\n`.length );
let str = `Hello`;
console.log( str[0] );
console.log( str.at(0) );
console.log( str[str.length - 1] );
console.log( str.at(-1) );
let stra = `Hello`;
console.log( stra[-2] );
console.log( stra.at(-2) );
for (let char of "Hello") {
    console.log(char);
}
let strea = 'Hi';
strea[0] = 'h';
console.log( strea[0] );
let straq = 'Hi';
straq = 'h' + straq[1];
console.log( straq );
console.log( 'Interface'.toUpperCase() );
console.log( 'Interface'.toLowerCase() );
console.log( 'Interface'[0].toLowerCase() );
let strz = 'Widget with id';
console.log( strz.indexOf('Widget') );
console.log( strz.indexOf('widget') );
console.log( strz.indexOf("id") );
let strzz = 'Widget with id';
console.log( strzz.indexOf('id', 2) )
let strx = 'As sly as a fox, as strong as an ox';
let target = 'as';
let pos = 0;
while (true) {
    let foundPos = strx.indexOf(target, pos);
    if (foundPos == -1) break;
    console.log( `Found at ${foundPos}` );
    pos = foundPos + 1;
}
let strc = "As sly as a fox, as strong as an ox";
let targeta = "as";

let posa = -1;
while ((posa = strc.indexOf(targeta, posa + 1)) != -1) {
    console.log( posa );
}
let strza = "Widget with id";
if (strza.indexOf("Widget")) {
   console.log("We found it");
}
let strh = "Widget with id";
if (strh.indexOf("Widget") != -1) {
   console.log("We found it");
}
console.log( "Widget with id".includes("Widget") );
console.log( "Hello".includes("Bye") );
console.log( "Widget".includes("id") );
console.log( "Widget".includes("id", 3) );
console.log( "Widget".startsWith("Wid") );
console.log( "Widget".endsWith("get") );
let strvv = "stringify";
console.log( strvv.slice(0, 5) );
console.log( strvv.slice(0, 1) );
let strxx = "stringify";
console.log( strxx.slice(2) );
let strbb = "stringify";
console.log( strbb.substring(2, 6) );
console.log( strbb.substring(6, 2) );
console.log( strbb.slice(2, 6) );
console.log( strbb.slice(6, 2) );
let strb = "stringify";
console.log( strb.substr(2, 4) );
let strm = "stringify";
console.log( strm.substr(-4, 2) );
console.log( 'a' > 'Z' );
console.log( 'Österreich' > 'Zealand' );
console.log( "Z".codePointAt(0) ); // 90
console.log( "z".codePointAt(0) ); // 122
console.log( "z".codePointAt(0).toString(16) );
let strba = '';
for (let i = 65; i <= 220; i++) {
    strba += String.fromCodePoint(i);
}
console.log( strba );
console.log( String.fromCodePoint(90) );
console.log( String.fromCodePoint(0x5a) );
console.log( 'Österreich'.localeCompare('Zealand') );
function ucFirst(str) {
    if (!str) return str;
    return str[0].toUpperCase() + str.slice(1);
}
console.log( ucFirst("john") )
function checkSpam(str) {
    let lowerStr = str.toLowerCase();
    return lowerStr.includes('viagra') || lowerStr.includes('xxx');
}
console.log( checkSpam('buy ViAgRA now') );
console.log( checkSpam('free xxxxx') );
console.log( checkSpam("innocent rabbit") );
function truncate(str, maxlength) {
    return (str.length > maxlength) ?
        str.slice(0, maxlength - 1) + '…' : str;
}
console.log( extractCurrencyValue('$120') === 120 );
function extractCurrencyValue(str) {
    return +str.slice(1);
}
let arra = new Array();
let arr = [];
let fruits = ["Apple", "Orange", "Plum"];
let fruitsa = ["Apple", "Orange", "Plum"];

console.log( fruitsa[0] );
console.log( fruitsa[1] );
console.log( fruitsa[2] );
fruitsa[2] = 'Pear';
fruitsa[3] = 'Lemon';
let fruitsc = ["Apple", "Orange", "Plum"];
console.log( fruitsc.length );
let fruitsv = ["Apple", "Orange", "Plum"];
console.log( fruitsv );
let fruitsx = [
    "Apple",
    "Orange",
    "Plum",
];
let fruitsq = ["Apple", "Orange", "Plum"];
console.log( fruitsq[fruitsq.length-1] );
let fruitsn = ["Apple", "Orange", "Pear"];
console.log( fruitsn.pop() );
console.log( fruitsn );
let fruitsaa = ["Apple", "Orange"];
fruitsaa.push("Pear");
console.log( fruitsaa );
let fruitsvv = ["Apple", "Orange", "Pear"];
console.log( fruitsvv.shift() );
console.log( fruitsvv );
let fruitscc = ["Orange", "Pear"];
fruitscc.unshift('Apple');
console.log( fruitscc );
let fruitsas = ["Apple"];
fruitsas.push("Orange", "Peach");
fruitsas.unshift("Pineapple", "Lemon");
console.log( fruitsas );
let fruitsqq = ["Banana"]
let arrqq = fruitsqq;
console.log( arrqq === fruitsqq );
arrqq.push("Pear"); //
console.log( fruitsqq );
let fruitsm = [];
fruitsm[99999] = 5;
fruitsm.age = 25;
let arrm = ["Apple", "Orange", "Pear"];

for (let i = 0; i < arrm.length; i++) {
    console.log( arrm[i] );
}
let fruitsca = ["Apple", "Orange", "Plum"];
for (let fruit of fruitsca) {
   console.log( fruit );
}
let arraq = ["Apple", "Orange", "Pear"];
for (let key in arraq) {
   console.log( arraq[key] );
}
let fruitsad = [];
fruitsad[123] = "Apple";
console.log( fruitsad.length );
let arram = [1, 2, 3, 4, 5];
arram.length = 2; // truncate to 2 elements
console.log( arram ); // [1, 2]
arram.length = 5; // return length back
console.log( arram[3] );
let arrav = new Array("Apple", "Pear", "etc");
let arraf = new Array(2);
console.log( arraf[0] );
console.log( arraf.length );
const words = ["spray", "elite", "exuberant", "destruction", "present"];
const result = words.filter((word) => word.length > 6);
console.log(result);
function isBigEnough(value) {
    return value >= 10;
}
const filtered = [12, 5, 8, 130, 44].filter(isBigEnough);
const array = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
function isPrime(n) {
    if (n < 2) {
        return false;
    }
    if (n % 2 === 0) {
        return n === 2;
    }
    for (let factor = 3; factor * factor <= n; factor += 2) {
        if (n % factor === 0) {
            return false;
        }
    }
    return true;
}
console.log(array.filter(isPrime)); // [2, 3, 5, 7, 11, 13]
const arraved = [
    { id: 15 },
    { id: -1 },
    { id: 0 },
    { id: 3 },
    { id: 12.2 },
    {},
    { id: null },
    { id: NaN },
    { id: "undefined" },
];
let invalidEntries = 0;
function filterByID(item) {
    if (Number.isFinite(item.id) && item.id !== 0) {
        return true;
    }
    invalidEntries++;
    return false;
}
const arrByID = arr.filter(filterByID);
console.log("Filtered Array\n", arrByID);
console.log("Number of Invalid Entries =", invalidEntries);
const fruitsag = ["apple", "banana", "grapes", "mango", "orange"];
function filterItems(arr, query) {
    return arr.filter((el) => el.toLowerCase().includes(query.toLowerCase()));
}
console.log(filterItems(fruitsag, "ap"));
console.log(filterItems(fruitsag, "an"));
const names = ["JC63", "Bob132", "Ursula89", "Ben96"];
const greatIDs = names
    .map((name) => parseInt(name.match(/\d+/)[0], 10))
    .filter((id, idx, arr) => {
        if (idx > 0 && id <= arr[idx - 1]) return false;
        if (idx < arr.length - 1 && id <= arr[idx + 1]) return false;
        return true;
    });
console.log(greatIDs);