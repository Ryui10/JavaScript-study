function gacha() {
    let roll = Math.random();

    if (roll < 0.05) {
        return "星5";
    } else if (roll < 0.20) {
        return "星4";
    } else {
        return "星3";
    }
}

let result = gacha();

console.log(result);