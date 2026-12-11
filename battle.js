const party = [
    {
        name: "ファイノン",
        hp: 1500,
        attack: 500,
        critical: true
    },
    {
        name: "飲月",
        hp: 0,
        attack: 800,
        critical: false
    },
    {
        name: "モーディス",
        hp: 2000,
        attack: 600,
        critical: false
    },
    {
        name: "丹恒",
        hp: 1000,
        attack: 400,
        critical: true
    }
];

const enemy = {
    name: "スライム",
    hp: 1200,
    defense: 100
};

function calculateDamage(attacker, target) {
    // ここを自分で書く
    let damage = attacker.attack - target.defense;
    if(damage<0){
        damage = 0;
    }else if(attacker.critical){
        damage *=2;
        return damage;
    }
    return damage;
}

function battle(members, target) {
    // ここを自分で書く
    for(let i = 0;i<members.length;i++){
        let value = 0;
        if(members[i].hp<=0){
            continue;
        }else{
          value = calculateDamage(members[i],target);
          console.log(members[i].name+"の攻撃");
          console.log(members[i].name+"は"+value+"のダメージを与えた！");
        }
        target.hp-=value;
        if(target.hp<=0){
            target.hp = 0;
            console.log(target.name+"を倒した！");
            return target.hp;
        }else{
            console.log(target.name+"の残りHPは"+target.hp);
        }
    }
    return target.hp;
}

let result = battle(party, enemy);

