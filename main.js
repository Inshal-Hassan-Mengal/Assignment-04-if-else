// var age=20;

// if( age >=18 ) {
// console.log("You are a adult");


// } else {
// console.log("you are a minore")


// }






// var num = -9;
// if (num >0) {
//     console.log("Positive number");
// } else {
// console.log("not positive");

// }






// var num = 14;
// if (num % 2 === 0) {
// console.log("Even number");

// } else {
//     console.log("Odd Number")
// }







// var userName = `computer`;

// if(userName === `admin`) {
//     console.log("Welcome, admin!");
// }else {
//     console.log("Access denied");
// }






// var num1 = prompt("Enter first number");
// var num2 = prompt("Enter 2nd Number");

// if(num1 === num2) {
//     console.log("Both numbers are same")
// } else {
//     console.log('The numbers are different')
// }







// var num1 = (prompt ("Enter one number"));
// var num2 = (prompt ("Enter one more number"));

// if (num1 > num2) {
//     console.log("First is larger")
// } else {
//     console.log("Second is larger");
    
// }





// var num = 104;

// if(num >100) {
//   console.log("Too big!")
// } else if (num <=100) {
//     console.log("Within range");
    
// }



// Ask for a score. If it’s 50 or higher, log "You passed!", else log "You failed."


// var score = 51;

// if(score >=50) {
//   console.log("You Passed!")
// } else if (score <50 ) {
//     console.log("You failed");
    
// }






// var temperature = (prompt("Enter a temperature"))

// if(temperature >30) {
    
//     alert("Its hot")
// }else {
//     alert("It's not hot");
// }






// var number = (prompt ("Enter a number"))

// if( number === "0" ) {
//     alert("Zero")
// } else {
//     alert("Not Zero")
// }





// var age = (prompt("Enter Your Age"));

// if( age >=60 ) {
//     console.log("You Are A Senior Citizen");
// } else {
//     console.log("You Are Not A Senior citizen");
// }






// var Name = (prompt ("Enter Your User Name"));

// if (Name = "Alice") {
//     alert("Hi alice");
// } else {
// alert("You are not alice");

// }







// var password = (prompt('Enter Your password'));

// if( password === "12345" ) {
//     console.log("Correct password");
// }else {
//     console.log("Wrong password");
// }







// var hour = Number(prompt('Enter the current hour (0-23):'));

// if (hour >= 0 && hour < 12) {
//     console.log("Good morning! Now go to your job.");
// } else if (hour >= 12 && hour <= 23) {
//     console.log("Good afternoon!");
// } else {
//     console.log("This hour doesn't exist on our clock.");
// }







// Ask the user if they want to play a game (yes/no). If they type "yes", alert "Let's
// play!"; else alert "Maybe next time"


// var user = prompt("Do you want to play a game? (yes/no)");

// if (user && user.toLowerCase() === "yes") {
//     alert("Let's play!");
// } else {
//     alert("Maybe next time!");
// }


// var color = prompt("Enter a color:");

// if (color === "blue") {
//     console.log("Cool choice!");
// } else {
//     console.log("Interesting color!");
// }


// var day = prompt("What day is it today?");

// if (day === "Sunday") {
//     alert("Weekend!");
// } else {
//     alert("Weekday");
// }


// var fruit = prompt("Enter a fruit:");

// if (fruit === "banana" || fruit === "apple") {
//     alert("We have that!");
// } else {
//     alert("Sorry, out of stock.");
// }


// var input = prompt('Type "start" to begin:');

// if (input === "start") {
//     alert("Game started!");
// } else {
//     alert("Waiting for input...");
// }























var marks = parseInt(prompt("Enter marks (0-100):"));

if (marks >= 0 && marks <= 100) {
    if (marks >= 80) {
        console.log("Distinction");
    } else if (marks >= 50) {
        console.log("Pass");
    } else {
        console.log("Fail");
    }
} else {
    console.log("Invalid Marks");
}










var age = parseInt(prompt("Enter your age:"));
var isPremium = prompt("Are you a premium member? (yes/no)");

if (age >= 60 && isPremium === "yes") {
    console.log("Senior Premium Discount");
} else if (age >= 60) {
    console.log("Senior Discount");
} else if (isPremium === "yes") {
    console.log("Premium Discount");
} else {
    console.log("No Discount");
}





var loggedIn = prompt("Are you logged in? (yes/no)");
var emailVerified = prompt("Is your email verified? (yes/no)");

if (loggedIn === "yes") {
    if (emailVerified === "yes") {
        console.log("Access granted");
    } else {
        console.log("Please verify your email");
    }
} else {
    console.log("Please log in");
}






var age = parseInt(prompt("Enter your age:"));
var country = prompt("Enter your country:");
var banned = prompt("Are you banned? (yes/no)");

if (age < 18 || age > 35) {
    console.log("Not eligible due to age");
} else if (country !== "Pakistan" && country !== "India") {
    console.log("Not eligible due to region");
} else if (banned === "yes") {
    console.log("Not eligible because banned");
} else {
    console.log("You are eligible!");
}










var plan = prompt("Enter your subscription plan (premium/free):");
var loggedIn = prompt("Are you logged in? (yes/no)");

if (loggedIn === "yes") {
    if (plan === "premium") {
        console.log("Welcome Premium User");
    } else if (plan === "free") {
        console.log("Welcome Free User");
    } else {
        console.log("Invalid subscription");
    }
} else {
    console.log("Please log in to continue");
}








var price = parseFloat(prompt("Enter product price:"));
var stock = parseInt(prompt("Enter stock quantity:"));
var member = prompt("Are you a member? (yes/no)");

if (stock === 0) {
    console.log("Out of stock");
} else if (price > 1000 && member === "yes") {
    console.log("Buy now with discount");
} else if (stock > 0) {
    console.log("Buy now");
} else {
    console.log("Invalid product");
}













var hoursWorked = parseInt(prompt("Enter hours worked:"));
var isWeekend = prompt("Is it weekend? (yes/no)");

if (hoursWorked === 0) {
    console.log("No work");
} else if (hoursWorked > 40 && isWeekend === "no") {
    console.log("Overtime");
} else if (hoursWorked > 0 && isWeekend === "yes") {
    console.log("Weekend work");
} else {
    console.log("Regular hours");
}










var age = parseInt(prompt("Enter age:"));
var gender = prompt("Enter gender (male/female):");

if (age >= 13 && age <= 19) {
    if (gender === "male") {
        console.log("Teen Male");
    } else if (gender === "female") {
        console.log("Teen Female");
    } else {
        console.log("Teen");
    }
} else if (age >= 20) {
    console.log("Adult");
} else if (age < 13) {
    console.log("Child");
} else {
    console.log("Invalid age");
}











var temp = parseFloat(prompt("Enter temperature:"));
var humidity = parseFloat(prompt("Enter humidity (%):"));

if (temp >= 40 && humidity >= 60) {
    console.log("Heatwave Alert");
} else if (temp >= 40 && humidity < 60) {
    console.log("Hot and Dry");
} else if (temp <= 20) {
    console.log("Cool Weather");
} else {
    console.log("Moderate");
}















var score = parseInt(prompt("Enter score (0-100):"));

if (score >= 0 && score <= 100) {
    if (score >= 90) {
        console.log("Excellent");
    } else if (score >= 70) {
        console.log("Good");
    } else if (score >= 50) {
        console.log("Average");
    } else if (score >= 30) {
        console.log("Poor");
    } else {
        console.log("Fail");
    }
} else {
    console.log("Invalid Score");
}

