const party = [
    { name: "ファイノン", hp: 1500, speed: 100, actionValue: 100 },
    { name: "飲月", hp: 1200, speed: 125, actionValue: 80 },
    { name: "モーディス", hp: 0, speed: 250, actionValue: 40 },
    { name: "丹恒", hp: 1000, speed: 200, actionValue: 50 }
];

// ここに関数を書く
function nextTurn(party){
    const aliveMembers = party
    .filter(function(data){
        return data.hp>0;
    })
    .sort(function(a,b){
        return a.actionValue-b.actionValue;
    });
    if(aliveMembers.length===0){
        return ;
    }
    const actor = aliveMembers[0];
    const elapsed = actor.actionValue;
    for(let i=0;i<aliveMembers.length;i++){
        aliveMembers[i].actionValue-=elapsed;
    }
    console.log(aliveMembers[0].name+"のターン");
    aliveMembers[0].actionValue = 10000 / aliveMembers[0].speed;
}

nextTurn(party);
nextTurn(party);
nextTurn(party);