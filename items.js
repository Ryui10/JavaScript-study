const items = [
    { name: "回復薬", price: 100 },
    { name: "鉄の剣", price: 500 },
    { name: "魔法の杖", price: 800 }
];

// ここに関数を書く
function calculateTotal(items){
    let sum = 0;
    for(let i=0;i<items.length;i++){
        sum+=items[i].price;
    }
    return sum;
}

const result = calculateTotal(items);
console.log(result);