const members = [
    {
        name: "丹恒",
        hp: 1000,
        attack: 300,
        speed: 200,
        actionValue: 50,
        team: "ally"
    },
    {
        name: "飲月",
        hp: 1200,
        attack: 500,
        speed: 125,
        actionValue: 80,
        team: "ally"
    },
    {
        name: "ボス",
        hp: 2000,
        attack: 400,
        speed: 100,
        actionValue: 100,
        team: "enemy"
    },
    {
        name: "雑魚敵",
        hp: 600,
        attack: 200,
        speed: 250,
        actionValue: 40,
        team: "enemy"
    }
];

function getTarget(members,actor) {
    return members.filter(function(member) {
        return member.hp>0&&member.team !== actor.team;
    });
}
function attack(actor, target) {
    target.hp -= actor.attack;
    if(target.hp <= 0) {
        target.hp = 0;
    }
    console.log(actor.name + "は" + target.name + "に" + actor.attack + "のダメージを与えた！");
    console.log(target.name + "の残りHPは" + target.hp + "だ！");
}
function executeTurn(members) {
    const alivemembers = members
    .filter(function(member) {
        return member.hp > 0;
    })
    .sort(function(a, b) {
        return a.actionValue - b.actionValue;
    });
    if(alivemembers.length === 0){
        return;
    }
    let actor = alivemembers[0];
    const attacktarget = getTarget(members,actor);
    if(attacktarget.length === 0){
        return;
    }
    let action = actor.actionValue;
    for(let i=0;i<alivemembers.length;i++){
        alivemembers[i].actionValue -=action;
    }
    attack(actor,attacktarget[0]);
    actor.actionValue = 10000/actor.speed;
}
for (let i = 0; i < 5; i++) {
    executeTurn(members);
}
    