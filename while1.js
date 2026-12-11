const quests = [
    { name: "素材収集", remaining: 2 },
    { name: "敵の討伐", remaining: 3 },
    { name: "宝箱探索", remaining: 1 }
];

function getActiveQuests(data) {
    const active = [];

    for (let i = 0; i < data.length; i++) {
        if (data[i].remaining > 0) {
            active.push(data[i]);
        }
    }

    return active;
}

function completeQuests(data) {
    let count = 0;

    while (getActiveQuests(data).length > 0) {
        const active = getActiveQuests(data);

        active[0].remaining--;

        console.log(active[0].name);

        count++;
    }

    return count;
}

const result = completeQuests(quests);

console.log(result);
console.log(quests.length);