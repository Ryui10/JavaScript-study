const quests = [
    { name: "素材収集", level: 5, completed: false },
    { name: "ボス討伐", level: 30, completed: false },
    { name: "宝箱探索", level: 10, completed: true },
    { name: "遺跡調査", level: 15, completed: false },
    { name: "魔物討伐", level: 20, completed: false }
];

function getAvailableQuests(data,level){
    return data.filter(function(quests){
        return quests.level<=level&&!quests.completed;
    });
}

const result = getAvailableQuests(quests, 20);

for (let i = 0; i < result.length; i++) {
    console.log(result[i].name);
}

console.log("受注可能数：" + result.length);