const players = [
    { name: "ファイノン", damage: 85000 },
    { name: "飲月", damage: 120000 },
    { name: "モーディス", damage: 95000 },
    { name: "丹恒", damage: 45000 }
];

function showRanking(data){
    let ranking = 1;
    data.sort(function(a,b){
    return b.damage-a.damage;
    });

    for(let i=0;i<data.length;i++){
        console.log(ranking+"位："+data[i].name+" "+data[i].damage+"ダメージ");
        ranking++;
    }
    return data[0].name;
}
const result = showRanking(players);
console.log("最高ダメージ：" + result);