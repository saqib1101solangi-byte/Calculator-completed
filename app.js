var number = document.getElementById("number")


onfocus()

function onfocus(){
    number.focus
}




number.addEventListener("keydown", function (e) {
    if (e.keyCode == 8) {
        backSpace()
    }
})


number.addEventListener("keypress", function (e) {
    console.log(e.keyCode)
    if (e.keyCode >= 48 && e.keyCode <= 57) { // 0 to 9
        SetNum(e.key)
    }
    else if (e.keyCode == 43) {
        SetNum("+")
    }
    else if (e.keyCode == 45) {
        SetNum("-")
    }
    else if (e.keyCode == 2) {
        SetNum("*")
    }
    else if (e.keyCode == 47) {
        SetNum("/")
    }
    else if (e.keyCode == 13) {
        equalResult()
    }
    else if (e.keyCode == 8) {
        backSpace()
    }

})

function SetNum(numb) {


    var lastNumber = number.value.toString().slice(number.value.length - 1)

    if (number.value.length == 0) {
        if (numb == "*" || numb == "/" || numb == "%") {
            alert("bha start ma * ya / nhi ho sakat")

        }

        else {
            number.value += numb
        }
    }


    else if (lastNumber == "+" || lastNumber == "-" || lastNumber == "*" || lastNumber == "/" || lastNumber == "%") {
        if (numb == "+" || numb == "-" || numb == "*" || numb == "/" || numb == "%") {
            alert("please enter correct data")
        }
        else {
            number.value += numb
        }
    }
    else {
        number.value += numb
    }

}

function backSpace() {

    number.value = number.value.toString().substring(0, number.value.length - 1)


}


function clearAll() {
    number.value = ""
}


function equalResult() {
    var lastNumber = number.value.toString().slice(number.value.length - 1)
    if (lastNumber == "+" || lastNumber == "-" || lastNumber == "*" || lastNumber == "/" || lastNumber == "%") {
        alert("bhai last ma operator nhi ho sakta")
    }
    else {
        number.value = eval(number.value)
    }

}


function Square() {
    number.value = number.value * number.value

}




function percentage() {

    SetNum('%')

    // 20+10%   50 OF 25%    50+50%
    var numb1 = number.value.split("+")  // [20,10%]
    // 20,10%    , 50,50%
    var numb2 = numb1[1].replace("%", "")
    // 10           //50
    var numb3 = numb2 / 100;
    // 0.1          0.2
    var final = numb1[0] * numb3
    //  20*0.1   
    number.value = final.toFixed(1)


}

function SquareRoot() {
    number.value = Math.sqrt(number.value)

}

function addMinusAdd() {
    // -679
    if (number.value.length > 0) {
        if (number.value[0] == "-") {
            // remove minus
            number.value = number.value.toString().substring(1, number.value.length)

        }
        else {
            // add minns sign
            number.value = "-" + number.value.toString().substring(0, number.value.length)
        }

    }
}