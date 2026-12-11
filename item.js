const items = [
    {
        name: "経験値素材",
        dropRate: 1.0
    },
    {
        name: "強化素材",
        dropRate: 0.6
    },
    {
        name: "レア装備",
        dropRate: 0.1
    },
    {
        name: "伝説の装備",
        dropRate: 0.01
    }
];

function getLoot(data) {
    // ここを自分で書く
    let count = 0;
    for(let i=0;i<data.length;i++){
        let roll = Math.random();
        if(roll<data[i].dropRate){
            console.log(data[i].name+"を獲得！");
            count += 1 ;
        }
    }
    return count;
}

let result = getLoot(items);

console.log("獲得アイテム数：" + result);