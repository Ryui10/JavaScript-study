const party = [
    {
        name: "ファイノン",
        hp: 1500
    },
    {
        name: "飲月",
        hp: 1200
    },
    {
        name: "モーディス",
        hp: 2000
    },
    {
        name: "丹恒",
        hp: 1000
    }
];

const enemy = {
    name: "スライム",
    hp: 3000,
    minDamage: 300,
    maxDamage: 800
};

function randomInteger(min, max) {
    // 自分で書く
    let indexenemy = max - min + 1;
    let integer = Math.floor(Math.random()*indexenemy)+min;
    return integer;
}

function selectTarget(members) {
    // 自分で書く
    let indexmembers =Math.floor(Math.random()*members.length);
    return members[indexmembers];
}

function enemyAttack(attacker, members) {
    // 自分で書く
    let target = selectTarget(members);
    let damage = randomInteger(attacker.minDamage,attacker.maxDamage);
    target.hp-=damage;
    if(target.hp<=0){
        target.hp=0;
    }
    console.log(attacker.name+"の攻撃");
    console.log(target.name+"は"+damage+"のダメージを受けた。");
    console.log(target.name+"の残りHPは"+target.hp);
    if(target.hp===0){
        console.log(target.name+"戦闘不能");
    }

}

enemyAttack(enemy, party);