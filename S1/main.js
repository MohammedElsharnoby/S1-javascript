//Question 1 :
var num =(window.prompt("Enter your number"));
console.log(num);
//-----------------------------------------------------------------------------------------------//

//Question 2 :
var num = number(window.prompt("Enter a number"));
if(num % 3 == 0 && num % 4 == 0){
    console.log("Yes");
}
else{
    console.log("No");
}
//-------------------------------------------------------------------------------------------------//

//Question 3 :
var num1 = number(window.prompt("Enter first number"));
var num2 = number(window.prompt("Enter second number"));
if(num1 > num2){
    console.log(num1);
}
else{
    console.log(num2);
}
//--------------------------------------------------------------------------------------------------//

//Question 4 :
var num = number(window.prompt("Enter an integer"));
if(num < 0){
    console.log("Negative");
}
else{
    console.log("Positive");
}
//---------------------------------------------------------------------------------------------------//

//Question 5 :
var num1 = number(window.prompt("Enter first number"));
var num2 = number(window.prompt("Enter second number"));
var num1 = number(window.prompt("Enter third number"));

//find max number :-

var max = num1;
if(num2 > max){
    max = num2;
}
if(num3 > max){
    max = num3;
}

//find min number :-

var min = num1;
if(num2 < min){
    min = num2;
}
if (num3 < min){
    min = num3;
}
console.log(" max number = " + max);
console.log(" min number = " + min);
//-------------------------------------------------------------------------//

//Question 6 :
var num = number(window.prompt("Enter an interger"));
if(num % 2 == 0){
    console.log("even");
}
else{
    console.log("odd");
}
//------------------------------------------------------------------------------//

//Question 8 :
var char = window.prompt("Enter a charachter");
if(char === 'a'  || char === 'e' || 
    char === 'i' || char === 'o' ||
    char === 'u' || 
    char === 'A' || char === 'E' ||
    char === 'I' || char === 'O' ||
    char ==='U')
    {
        console.log("Vowel");
    }
    else{
        console.log("Consonant");  
    }
    //-------------------------------------------------------------------------------//

    //Question 9 :
    var num = number(window.prompt("Enter a nummber"));
     for(let x = 1 ; x <= num ; x++) {
        console.log(x);
     }
     //----------------------------------------------------------------------------------//

     //Question 10 :
     var num = number(prompt("Enter a number"));
     for ( var x = 1 ; x <= 12 ; x++){
        console.log(num * x);
     }
     //-----------------------------------------------------------------------//

     /Question 11 :
     var num = number(prompt("Enter a number"));
     for ( var x = 2 ; x <= num ; x += 2){
        console.log(x);
     }
     //--------------------------------------------------------------------//

     //Question 12 :
     var num1 = number(prompt("Enter a number"));
     var num2 = number(prompt("Enter the power"));
     var result = 1;
     for ( var x = 1 ; x <= num ; x++){
        result = result * num1;
    }
    console.log(result);
    //---------------------------------------------------------------------//

    //Question 12 :
    var num1 = Number(prompt("Enter your first number"));
    var num2 = Number(prompt("Enter your second number"));
    var num3 = Number(prompt("Enter your third number"));
    var num4 = Number(prompt("Enter your forth number"));
    var num5 = Number(prompt("Enter your fifth number"));
    let total = num1 + num2 + num3 + num4 + num5;
    let average = total / 5;
    let percentage = ( total / 500) * 100;

    console.log("Total marks = " + total);
    console.log("Avrage marks = " + average);
    console.log("Percentage = " + percentage);
    //---------------------------------------------------------------------//

    //Question 13 :
    var month = Number(prompt("Enter month number"));
    if( month == 1 || month == 3 || month == 5 || month == 7
        month == 8 || month == 10 || month == 12) {
            console.log("Days in month 31");
        }
        else if( month == 4 || month == 6 || 
            month == 9 || month ==11) {
                console.log("Days in month 30");
            }
            else if ( month == 2) {
                console.log("Days in month 28");
            }
            else{
                log("Invalid month");
            }
     //---------------------------------------------------------------//

     //Question 14 :
     var physics = Number(prompt("Enter Physics mark"));
     var chemistry = Number(prompt("Enter Chemistry mark"));
    var biology = Number(prompt("Enter Biology mark"));
    var mathematics = Number(prompt("Enter Mathematics mark"));
    var computer = Number(prompt("Enter Computer mark"));
    var total physics + chemistry + biology + mathematics + computer;

       var percentage = (total / 500) * 100;
          console.log("Percentage = " + percentage);
          if (percentage >= 90) {
            console.log("Grade A");
        } 

        else if (percentage >= 80) {
            console.log("Grade B");
            }

        else if (percentage >= 70) {
            console.log("Grade C");
            } 

        else if (percentage >= 60) {
            console.log("Grade D");
            } 

        else if (percentage >= 40) {
            console.log("Grade E");
            } 
        else {
             console.log("Grade F");
            }
        //---------------------------------------------------------//

        //Using switch case :-

        //Question 15 :
        var month = number (prompt("Enter month number"));
        switch(month){
            case 1 :
            case 3 :
             case 5 :
             case 7 :
            case 8 :
            case 8 :
            case 12 :
                console.log("Days in month 31");
                break ;

            case 4 :
            case 6 :
            case 9 :
            case 11 :
                console.log("Days in month 30");
                break ;

            case 2 :
                console.log("Days in month 28");
                break ;

            default :
                console.log("Invalid month");
        }
        //-----------------------------------------------------------//

        //Question 16 :
        var char = prompt("Enter a charachter");
        switch(char){
            case "a" || "A" :
            case "e" || "E" :
            case "i" || "I" :
            case "o" || "O" :
            case "u" || "U" :
                console.log("vowel");
                break;

                default : 
                console.log("consonant");
        }
        //---------------------------------------------------------//

        //Question 17 :
        var num1 = Number(prompt("Enter first number"));
        var num2 = Number(prompt("Enter second number"));

        switch(true) {
            case(num1 > num2) :
            console.log(num1);
            break;

            case(num2 > num1) :
            console.log(num2);
            break;

            default :
            console.log("Equal numbers");
        }
       //----------------------------------------------------------------------//

       //Question 18 :
       var num = Number(prompt("Enter your number"));
       switch(num % 2 ) {
        case 0 :
            console.log("even");
            break;

            case 1 :
                console.log("odd");
       }
       //---------------------------------------------------------------//

       //Question 19 :
       var num = Number(prompt("Enter your number"));
       switch(true){
        case (num > 0) :
            console.log("positive");
            break;

            case (num < 0) :
                console.log("negative");
                break;

                default :
                console.log("Zero");
       }
       //--------------------------------------------------------------------//

       //Question 20 :
       var num1 = Number(window.prompt("Enter first number:")); 
       var operator = window.prompt("Enter operator (+, -, *, /):");
       var num2 = Number(window.prompt("Enter second number:"));

         switch (operator) {
          case "+":
            console.log(num1 + num2);
             break;
          
           case "-":
            console.log(num1 - num2);
            break;

            case "*":
                console.log(num1 * num2);
                break;


            case "/":
                if (num2 !== 0) {
                console.log(num1 / num2);
                }

                else {
                console.log("Cannot divide by zero");
                }

                break;

                 default:
    console.log("Invalid operator");
}
                 //----------------------------------------------------------------//

    
    
    


    

    


