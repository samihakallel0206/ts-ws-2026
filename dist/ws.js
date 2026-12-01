var Level;
(function (Level) {
    Level[Level["Kids"] = 15] = "Kids";
    Level[Level["Easy"] = 9] = "Easy";
    Level[Level["Medium"] = 6] = "Medium";
    Level[Level["Hard"] = 3] = "Hard";
})(Level || (Level = {}));
let lvl = "Hard";
if (lvl === "Hard") {
    console.log(`Level: ${lvl}, seconds: ${Level.Hard}`);
}
export {};
//# sourceMappingURL=ws.js.map