const party = [
    { name: "ファイノン", hp: 1500, attack: 400, speed: 100, actionValue: 100 },
    { name: "飲月", hp: 1200, attack: 500, speed: 125, actionValue: 80 },
    { name: "丹恒", hp: 1000, attack: 300, speed: 200, actionValue: 50 }
];

const enemy = {
    name: "ボス",
    hp: 2000
};

function attack(actor, target) {
    target.hp -= actor.attack;

    if (target.hp < 0) {
        target.hp = 0;
    }

    console.log(actor.name + "の攻撃");
    console.log(target.name + "の残りHP：" + target.hp);
}

function executeTurn(members, target) {
    const alive = members
        .filter(function(member) {
            return member.hp > 0;
        })
        .sort(function(a, b) {
            return a.actionValue - b.actionValue;
        });

    if (alive.length === 0 || target.hp <= 0) {
        return;
    }

    const actor = alive[0];
    const elapsed = actor.actionValue;

    for (let i = 0; i < alive.length; i++) {
        alive[i].actionValue -= elapsed;
    }

    attack(actor, target);

    actor.actionValue = 10000 / actor.speed;
}

executeTurn(party, enemy);
executeTurn(party, enemy);
executeTurn(party, enemy);