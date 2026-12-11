const party = [
    {
        name: "ファイノン",
        hp: 1500,
        attack: 500
    },
    {
        name: "飲月",
        hp: 1200,
        attack: 600
    },
    {
        name: "モーディス",
        hp: 2000,
        attack: 700
    },
    {
        name: "丹恒",
        hp: 1000,
        attack: 400
    }
];

const enemy = {
    name: "ボス",
    hp: 10000,
    minDamage: 800,
    maxDamage: 1500
};

function randomInteger(min, max) {
    // 自分で書く
    let integer = max-min+1;
    let randominteger =Math.floor(Math.random()*integer)+min;
    return randominteger;
}

function getAliveMembers(members) {
    // 自分で書く
    let alivemembers =[];
    for(let i=0;i<members.length;i++){
        if(members[i].hp>0){
            alivemembers.push(members[i]);
        }
    }
    return alivemembers;
}

function selectTarget(members) {
    // 自分で書く
    let target = getAliveMembers(members);
    if(target.length===0){
        return null
    }
    let random = Math.floor(Math.random()*target.length);
    return target[random];
}

function partyAttack(members, target) {
    // 自分で書く
    for(let i=0;i<members.length;i++){
        if(members[i].hp<=0){
            continue;
        }
        target.hp-=members[i].attack;
        if(target.hp<=0){
            target.hp=0;
        }
        console.log(members[i].name+"は攻撃した！");
        console.log(members[i].name+"は"+members[i].attack+"のダメージを与えた！");
        console.log(target.name+"の残りのHPは"+target.hp);
        if(target.hp===0){
            console.log(target.name+"を倒した！");
            return;
        }
    }
}

function enemyAttack(attacker, members) {
    // 自分で書く
    let alivemembers =selectTarget(members);
    if(alivemembers===null){
        return;
    }
    let randomdamage =randomInteger(attacker.minDamage,attacker.maxDamage);
    alivemembers.hp-=randomdamage;
    if(alivemembers.hp<=0){
        alivemembers.hp=0;
    }
    console.log(attacker.name+"は攻撃した！");
    console.log(attacker.name+"は"+randomdamage+"のダメージを与えた！");
    console.log(alivemembers.name+"の残りのHPは"+alivemembers.hp);
    if(alivemembers.hp===0){
        console.log(alivemembers.name+"は戦闘不能");
    }
}

function battle(members, target) {
    // 自分で書く
    let raund = 1;
    let alivemembers = getAliveMembers(members);
    while(alivemembers.length>0&&target.hp>0){
        console.log("第"+raund+"ラウンド");
        partyAttack(members,target);
        if(target.hp===0){
            break;
        }
        enemyAttack(target,members);
        raund++;
        alivemembers = getAliveMembers(members);
    }
    if(target.hp===0){
        return "勝利";
    }else{
        return "敗北";
    }
}

const battleResult = battle(party, enemy);

console.log(battleResult);