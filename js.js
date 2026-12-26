var cil = false;
var cilledIn = false;
var won = false;

function cilActive() {
    if (!won) {
        cil = !cil;
        if (cil) {
            document.getElementById("csser").innerHTML = '<link rel="stylesheet" href="pencilActive.css" type="text/css">';
        } else {
            document.getElementById("csser").innerHTML = '<link rel="stylesheet" href="maincss.css" type="text/css">';
        }
    }
}

function one() {
    if (!won) {
        if (cil) {
            cilledIn = !cilledIn;
            if (cilledIn) {
                document.getElementById("cil").innerHTML = "1";
            } else {
                document.getElementById("cil").innerHTML = "";
            }
        }
        else {
            document.getElementById("csser").innerHTML = '<link rel="stylesheet" href="won.css" type="text/css">';
            document.getElementById("nocil").innerHTML = "1";
            win();
        }
    }
}

async function win() {
    won = true;
    await new Promise(resolve => setTimeout(resolve, 5000));
    window.alert("You won!");
}