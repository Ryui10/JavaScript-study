const party = [
    { name: "ファイノン", speed: 100, actionValue: 100 },
    { name: "飲月", speed: 125, actionValue: 80 },
    { name: "丹恒", speed: 200, actionValue: 50 }
];

function nextTurn(members) {
    members.sort(function(a, b) {
        return a.actionValue - b.actionValue;
    });

    const actor = members[0];
    const elapsed = actor.actionValue;

    for (let i = 0; i < members.length; i++) {
        members[i].actionValue -= elapsed;
    }

    console.log(actor.name + "のターン");

    actor.actionValue = 10000 / actor.speed;
}

nextTurn(party);
nextTurn(party);