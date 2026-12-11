const dungeon = {
    cleared:true,
    difficulty:"hard",
    bonus:true
};

function getReward(data){
    let reward = 0 ;
    if(!data.cleared){
        console.log("クリアしていない");
        reward+=0;
        return reward;
    }else if(data.difficulty==="hard"&&data.bonus){
        reward+=500;
        return reward;
    }else if(data.difficulty==="hard"){
        reward+=300;
        return reward;
    }else if(data.difficulty==="normal"){
        reward+=100;
        return reward;
    }else{
        reward+=50;
        return reward;
    }
} 

let result = getReward(dungeon);

console.log("報酬"+result);