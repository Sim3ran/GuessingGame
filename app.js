let max=prompt("Enter the max number");
let random=Math.floor(Math.random()*max)+1;
let guess=prompt("Guess the number");
while(true){
    if(guess=="quit"){
        console.log(`you quit the game!the random number was ${random}`);
        break;
    }
    if(guess==random){
        console.log("congrats,you guessed it right!");
        break;
    }else if(guess<random){
        guess=prompt("your guess is too small,please try again");
    }else{
        guess=prompt("your guess is too large,please try again");
    }

}
