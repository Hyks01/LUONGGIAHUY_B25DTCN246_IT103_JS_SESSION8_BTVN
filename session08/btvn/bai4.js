const players = [
    "Messi - Forward - 25",
    "Ronaldo - Forward - 30",
    "Neymar - Forward - 18",
    "De Bruyne - Midfielder - 8",
    "Kante - Midfielder - 3",
    "Van Dijk - Defender - 5",
    "Alisson - Goalkeeper - 0",
];

function getReversedNames(players) {
    var names = players.map(function(player) {
        return player.split(" - ")[0];
    });
    var result = names.reverse();
    return result;
}

console.log(getReversedNames(players));
