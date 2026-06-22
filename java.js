var userscore = 0;
var compscore = 0;
function play(choice) {
    if (userscore >= 10 || compscore >= 10) {
        document.getElementById("message").innerText = "Game is Over";
        return;
    }
    var options = ["rock", "paper", "scissors"];

    var randomindex = Math.floor(Math.random() * 3);
    var computerchoice = options[randomindex];

    if (choice === computerchoice) {

        document.getElementById("message").innerHTML =
            "Draw!<br>Computer selected " + computerchoice;
    }

    else if (
        (choice === "rock" && computerchoice === "scissors") ||
        (choice === "paper" && computerchoice === "rock") ||
        (choice === "scissors" && computerchoice === "paper")
    ) {

        userscore++;

        document.getElementById("userScore").innerText = userscore;

        document.getElementById("message").innerHTML =
            "You Win!<br>Computer selected " + computerchoice;
    }

    else {

        compscore++;

        document.getElementById("computerScore").innerText = compscore;

        document.getElementById("message").innerHTML =
            "Computer Wins!<br>Computer selected " + computerchoice;
    }
}

