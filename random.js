const player = {
    name: "ファイノン",
    attack: 500,
    criticalRate: 0.7,
    criticalDamage: 1.5
};

const enemy = {
    name: "スライム",
    hp: 2000,
    defense: 100
};

function calculateDamage(attacker, target) {
    let damage = attacker.attack - target.defense;

    let roll = Math.random();

    if (roll < attacker.criticalRate) {
        damage *= 1 + attacker.criticalDamage;
        console.log("会心発生！");
    }

    if (damage < 0) {
        damage = 0;
    }

    return damage;
}

let result = calculateDamage(player, enemy);

console.log(result);