let cells = document.querySelectorAll('.cell');
let heading = document.querySelector('#status');
let btn = document.querySelector('#btn');


let arr = ['','','','','','','','','',];
let player = 'x';

cells.forEach((cell,index)=>{
    cell.addEventListener('click',()=>{
        if(arr[index] != '') return;

        arr[index] = player;
        cell.innerHTML = player;


if(winner() == '1'){
    heading.innerHTML = player + "win" + "reset and restart the game";
    return;
}


if(!arr.includes('')){
    heading.innerHTML = "game tie reset and restart the game";
    return;

}

       player = player =='x'? 'o' : 'x';
       heading.innerHTML = "player" + player + "Turn";

    });

});

btn.addEventListener('click',()=>{
  //  arr = ['','','','','','','','','',];

  for(let i = 0 ;1 < 9 ; i++){
    arr[i] = '';

    cells[i] .innerHTML = '';
  }

  heading.innerHTML = "Player x turn";

  player = 'x';
    

});






function winner(){

    //horizontal
    if(arr[0]!= '' &&
        arr[0] == arr[1]&&
        arr[1] == arr[2]
    ){
        return 1;
    }

if(arr[3] != ''&&
    arr[3] == arr[4]&&
    arr[4] == arr[5]
){
    return 1;
}
if(arr[6] != ''&&
    arr[6] == arr[7]&&
    arr[7] == arr[8]
){
    return 1;
}


//verticalyy


if(arr[0]!= '' &&
        arr[0] == arr[3]&&
        arr[3] == arr[6]
    ){
        return 1;
    }

if(arr[1] != ''&&
    arr[1] == arr[4]&&
    arr[4] == arr[7]
){
    return 1;
}
if(arr[2] != ''&&
    arr[2] == arr[5]&&
    arr[5] == arr[8]
){
    return 1;
}


//digonally

if(arr[0] != ''&&
    arr[0] == arr[4]&&
    arr[4] == arr[8]
){
    return 1;
}
if(arr[2] != ''&&
    arr[2] == arr[4]&&
    arr[4] == arr[6]
){
    return 1;
}

return 0;


}