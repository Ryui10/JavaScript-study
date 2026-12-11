const party = [
    {
        name: "ファイノン",
        hp: 1500
    },
    {
        name: "飲月",
        hp: 0
    },
    {
        name: "モーディス",
        hp: 2000
    },
    {
        name: "丹恒",
        hp: 400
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
    let range = max-min+1
    let integer = Math.floor(Math.random()*range)+min;
    return integer;
}

function getAliveMembers(members) {
    // 自分で書く
    let none = [];
    for(let i=0;i<members.length;i++){
        if(members[i].hp>0){
            none.push(members[i]);
        }
    }
    return none;
}

function selectTarget(members) {
    // 自分で書く
    let alivemembers = getAliveMembers(members);
    if(alivemembers.length===0){
        return null;
    }else{
        let i = Math.floor(Math.random()*alivemembers.length);
        return alivemembers[i];
    }
}

function enemyAttack(attacker, members) {
    // 自分で書く
    let target = selectTarget(members);
    if(target===null){
        console.log("味方全員が戦闘不能");
        return ;
    }else{
        let damage = randomInteger(attacker.minDamage,attacker.maxDamage);
        target.hp-=damage;
        if(target.hp<=0){
            target.hp=0;

        }
        console.log(attacker.name+"は攻撃した");
        console.log(target.name+"は"+damage+"のダメージを受けた");
        console.log(target.name+"の残りHPは"+target.hp);
        if(target.hp===0){
            console.log(target.name+"は戦闘不能");
        }
        return ;
    }
}

enemyAttack(enemy, party);