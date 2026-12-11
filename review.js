const inventory = [
    { name: "鉄の剣", price: 500, quantity: 2, locked: false },
    { name: "伝説の剣", price: 5000, quantity: 1, locked: true },
    { name: "回復薬", price: 100, quantity: 5, locked: false },
    { name: "魔法の杖", price: 800, quantity: 0, locked: false },
    { name: "強化石", price: 300, quantity: 3, locked: false }
];

// ここに関数を書く
function sellInventory(inventory){
    let total = 0;
    const sellble = inventory
    .filter(function(data){
        return data.locked===false&&data.quantity>=1; 
    })
    .sort(function(a,b){
        return b.price-a.price;
    });
    if(sellble.length===0){
        return 0 ;
    }else{
        for(let i=0;i<sellble.length;i++){
            let sellbleprice = 0;
            sellbleprice = sellble[i].price*sellble[i].quantity;
            console.log("売却商品："+sellble[i].name+"　売却金額："+sellbleprice);
            total += sellbleprice;
        }
    }
    return total;
    
}


const result = sellInventory(inventory);

console.log(result);