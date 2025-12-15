// ================= CHAPTER 1 ALERT ==================== ?

alert("Assalam-o-Alaikum");
alert("Welcome To Our Website \n Happy Coding");
alert("Hello... I Can Run Js Throught My Web Browser Console");



//================ VARIABLE DECLARE ===================== ?

document.write(`(  VARIABLE DECLARE CHAPTER 2  ) <br> <br>`);

let userName;

userName = "Zain Ul Abdin";

alert(` My Name Is ${userName}`)

let studentBio = "ZainWorks097@gamil.com";

alert(studentBio);

let pizzaMessage = (`Pizza \n Pizz \n Piz \n Pi \n P`);

alert(pizzaMessage);

document.write("Yah I Can Write HTML Content Through Javascipt <br> <br> <br> <br>");

let design = "▬▬▬▬▬▬▬▬▬\n" +
    "❥❥❥❥❥\n" +
    "▬▬▬▬▬▬▬▬▬";
alert(design);


// =============== VARAIABLE FOR NUMBER ==================== ?

document.write(`(  VARAIBLE FOR NUMBER CHAPTER 3 ) <br> <br>`);

let age = 18;
alert(`IM ${age} Year Old`);

let visitor = 4;
alert(`You Have Visited This Site ${visitor} Times`);

let ageYear = 2007;

document.write(`My Brith Day Year Is ${ageYear}`);

let visitorName = "Zain Ul Abdin";
let productTitle = "T-Shirt";
let quantity = 5;

document.write(`<br> <br> ${visitorName} Ordered ${quantity} ${productTitle} On XYZ Clothing Store <br><br>  <br><br>`);


// ==================  VARIABLE NAMES LEGAL ILLEGEL ==================== ?


// ================= 3 VARIABLE IN ONE STATMENT ======================= ?

let a = 1, b = 2, c = 3;

// ===================5 LEGAl VARIABLE NAMES ========================= ?

let name, UserName, _age, $price, my_1stVariable;

//==================== RULES ========================== ?

document.write(`( RULES OF VARIABLE CHAPTER 4 ) <br> <br>`);

document.write("Rules For Naming JS variables <br><br>");

document.write("Variable Names can only contain letters, numbers, $ and _. For example $my_1stVariable  <br><br>");

document.write("Variables Must begin with a letter, $ or _. For example $name, _name or name  <br><br>");

document.write("Variable Names Are Case Sensitive <br><br>");

document.write("Variable Names Should Not Be JS Keywords <br><br><br><br>");


//================== MATH EXPRESSIONS==================== ?

document.write(`( MATH EXPRESSIONS chapter 5 ) <br><br>`);

// ================ ADDITON ======================= ?

let Num1 = 3, Num2 = 5;

let total = Num1 + Num2;

document.write(`sum of ${Num1} and ${Num2} is ${total} <br><br>`);

// =================== MULTIPLY ================== ?

let Num3 = 3, Num4 = 5;

let multiply = Num3 * Num4;

document.write(` ${Num3} Multiply  ${Num4} is ${multiply} <br><br> `);

// ================== MINUS =================== ?

let Num5 = 3, Num6 = 5;

let minus = Num6 - Num5;

document.write(` ${Num6} minus ${Num5} is ${minus}  <br><br>`);

// ================== DIVIDE ================= ?

let Num7 = 3, Num8 = 5;

let divide = Num7 / Num8;

document.write(` ${Num7} divide  ${Num8} is ${divide}  <br><br>`);

// =============== MODULUS ================= ?

let Num9 = 3, Num10 = 5;

let modules = Num9 % Num10;

document.write(` ${Num9} modules ${Num10} is ${modules}  <br><br>`);

let num;

document.write(`Value after variable declaration is:  ${num} <br><br>`);

num = 5;

document.write(`Initial value ${num}  <br><br>`);

num++;

document.write(`value after increment ${num} <br><br>`);

num += 7;

document.write(`value after addition 7 is ${num} <br><br>`);

--num;

document.write(`value after dcrement ${num} <br><br>`);

num %= 3;

document.write(` 3 Modulus The remainder is  ${num} <br><br>`);


let ticketPrice = 600;

let numOfTicket = 5;

let totalPrice = ticketPrice * numOfTicket;

document.write(`price of ticket ${ticketPrice} total cost to buy ${numOfTicket} is ${totalPrice}PKR <br><br>`);


//==================== INPUT == NAME ================= ?


let names = prompt("enter your name");

alert(`welcome to my web page ${names}`);


//================== INPUT == TABLE ===================== ?


let enterNumber = +prompt("enter the number of tables");

for (let i = 1; i <= 10; i++) {

    let tables = enterNumber * i

    document.write(`<pre> ${enterNumber} * ${i} = ${tables} </pre>`)
};


// ===============SUBJECTS ======================= ?

let subject1 = prompt("Enter first subject name");
let subject2 = prompt("Enter second subject name");
let subject3 = prompt("Enter third subject name");

// ================= TOTAL MARKS ===================== ?

let totalMarks = 100;

//================== OBAINED MARKS ==================== ?

let obtained1 = +prompt(`Enter Marks Of ${subject1}`);
let obtained2 = +prompt(`Enter Marks Of ${subject2}`);
let obtained3 = +prompt(`Enter Marks Of ${subject3}`);

// ================ CALCULATIONS ====================== ?

let totalObtained = obtained1 + obtained2 + obtained3;

let grandTotal = totalMarks * 3;

let percentage = (totalObtained / grandTotal) * 100;

let subject1Percentage = ( obtained1 / totalMarks ) *100;

let subject2Percentage = ( obtained2 / totalMarks ) *100;

let subject3Percentage = ( obtained3 / totalMarks ) *100;

// ================ OUT TABLE ================= ?

document.write(`
        <table border="1" cellpadding="15" style="border-collapse: collapse; text-align: center;">
            <tr>
                <th>Subject</th>
                <th>Total Marks</th>
                <th>Obtained Marks</th>
                <th>Percentage</th>
            </tr>
            <tr>
                <td>${subject1}</td>
                <td>${totalMarks}</td>
                <td>${obtained1}</td>
                <td>${subject1Percentage}%</td>
            </tr>
            <tr>
                <td>${subject2}</td>
                <td>${totalMarks}</td>
                <td>${obtained2}</td>
                <td>${subject2Percentage}%</td>
            </tr>
            <tr>
                <td>${subject3}</td>
                <td>${totalMarks}</td>
                <td>${obtained3}</td>
                <td>${subject3Percentage}%</td>
            </tr>
            <tr>
                <th>Result</th>
                <th>${grandTotal}</th>
                <th>${totalObtained}</th>
                <th>${percentage.toFixed(2)}%</th>
            </tr>
        </table>
    `);

    // ================================================ CHAPTER 1 TO 9 COMPELET ASSIGNMENT ====================================================================
























