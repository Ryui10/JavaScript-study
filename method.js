const players = [
    { name: "ファイノン", damage: 85000, cleared: true },
    { name: "飲月", damage: 120000, cleared: true },
    { name: "モーディス", damage: 150000, cleared: false },
    { name: "丹恒", damage: 95000, cleared: true }
];

// ここに関数を書く
function getRanking(players){
    return players
    .filter(function(players){
        return players.cleared;
    })
    .sort(function(a,b){
        return b.damage - a.damage;
    })
    .map(function(players){
        return players.name+":"+players.damage;
    });
}

const result = getRanking(players);

console.log(result);