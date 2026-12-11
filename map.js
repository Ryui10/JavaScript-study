const weapons = [
    { name: "鉄の剣", attack: 200 },
    { name: "魔法の杖", attack: 350 },
    { name: "伝説の剣", attack: 800 }
];

// ここに関数を書く
function getAttackPowers(weapons){
    return weapons.map(function(data){
        return data.attack*1.5;
    });
}

const result = getAttackPowers(weapons);

console.log(result);
console.log(weapons[0].attack);