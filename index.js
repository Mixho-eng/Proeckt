
let mony = 3000;
console.log(mony,'денег');
function Button_BMW(){
    if (mony >= 1000){
        window.alert("вы купили BMW! поздровляю!")
        mony = mony-1000
        console.log('увас осталось ',mony);
        document.getElementById("Sum").innerHTML = mony
    }
    else{
        window.alert("увас нехвотает денег!")
    }
}

function button_Camry(){
     if (mony >= 2000){
        window.alert("вы купили Camry! поздровляю!")
        mony = mony - 2000
        console.log('увас осталось ',mony);
        document.getElementById("Sum").innerHTML = mony
    }
    else{
        window.alert("увас нехвотает денег!")
    }
}
function button_Mersedes_Cls(){
     if (mony >= 3000){
        window.alert("вы купили Mersedes_Cls! поздровляю!")
        mony = mony - 3000
        console.log('увас осталось ',mony);
        document.getElementById("Sum").innerHTML = mony
    }
    else{
        window.alert("увас нехвотает денег!")
    }
}

function Button_TRX(){
    if (mony >= 4000){
        window.alert("вы купили Ram_Trx! поздровляю!")
        mony = mony - 4000
        console.log('увас осталось ',mony);
        document.getElementById("Sum").innerHTML = mony
    }
    else{
        window.alert("увас нехвотает денег!")
    }
}

function Button_GTR(){
    if (mony >= 5000){
        window.alert("вы купили Nissan_GT-R! поздровляю!")
        mony = mony - 5000
        console.log('увас осталось ',mony);
        document.getElementById("Sum").innerHTML = mony
    }
    else{
        window.alert("увас нехвотает денег!")
    }
}



