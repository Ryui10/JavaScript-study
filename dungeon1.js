const dungeon = {
    cleared: true,
    difficulty: "hard",
    bonus: true
};

function getReward(data) {
    let reward = 0;

    if (!data.cleared) {
        return 0;
    }

    if (data.difficulty === "hard") {
        reward += 300;
    } else if (data.difficulty === "normal") {
        reward += 100;
    } else {
        reward += 50;
    }

    if (data.bonus) {
        reward += 200;
    }

    return reward;
}

let result = getReward(dungeon);

console.log(result);