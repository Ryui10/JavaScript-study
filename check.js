const party = [
    { name: "ファイノン", hp: 1000 },
    { name: "飲月", hp: 0 },
    { name: "丹恒", hp: 300 }
];

function getAliveMembers(members) {
    const aliveMembers = [];

    for (let i = 0; i < members.length; i++) {
        if (members[i].hp > 0) {
            aliveMembers.push(members[i]);
        }
    }

    return aliveMembers;
}

const first = getAliveMembers(party);

first[1].hp = 0;

const second = getAliveMembers(party);

console.log(first.length);
console.log(second.length);
console.log(first[1].hp);
console.log(party[2].hp);
console.log(party.length);