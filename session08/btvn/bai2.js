const playerNames = [
    "Messi",
    "Ronaldo",
    "Neymar",
    "De Bruyne",
    "Kante",
    "Van Dijk",
    "Alisson",
];

function getUpperNames(playerNames) {
    var result = playerNames.map(function(name) {
        return name.toUpperCase();
    });
    return result;
}

console.log(getUpperNames(playerNames));
