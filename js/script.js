let intro = document.getElementById('intro')
let pOne = document.getElementById('pOne')
let pTwo = document.getElementById('pTwo')
let eroro = document.getElementById('eroro')
let erort = document.getElementById('erort')
let erorth = document.getElementById('erorth')
let erorf = document.getElementById('erorf')
let end = document.getElementById('end')
let winner = document.getElementById('winner')
let rebtn = document.getElementById('rebtn')
// First Button Start.
let fstpage = document.getElementById('fstpage')
let fstinput = document.getElementById('fstinput')
let fstbtn = document.getElementById('fstbtn')
let fsteror = document.getElementById('fsteror')
// First Button End.

// Secound Button Start.
let secpage = document.getElementById('secpage')
let secinput = document.getElementById('secinput')
let secbtn = document.getElementById('secbtn')
let seceror = document.getElementById('seceror')
// Secound Button End.

// Third Button Start.
let thrdpage = document.getElementById('thrdpage')
let thrdinput = document.getElementById('thrdinput')
let thrdbtn = document.getElementById('thrdbtn')
let thrderor = document.getElementById('thrderor')
// Third Button End.

// Fourth Button Start.
let forpage = document.getElementById('forpage')
let forinput = document.getElementById('forinput')
let forbtn = document.getElementById('forbtn')
let foreror = document.getElementById('foreror')
// Fourth Button End.
// ========================================================================================================================

fstbtn.addEventListener('click', () => {
    console.log("clicked");
    if (fstinput.value == "") {
        fsteror.classList.remove('hidden');
    }
    else {
        fsteror.classList.add('hidden')
        fstpage.style.display = 'none';
        secpage.classList.remove('hidden')
        intro.classList.add('hidden');
        pOne.innerHTML = fstinput.value;
    }
});

// ========================================================================================================================

secbtn.addEventListener('click', () => {
    if (secinput.value == "") {
        seceror.classList.remove('hidden')
    }
    else {
        seceror.classList.add('hidden')
        secpage.classList.add('hidden')
        thrdpage.classList.remove('hidden')
    }
});

// ========================================================================================================================

thrdbtn.addEventListener("click", () => {
    if (thrdinput.value == "") {
        thrderor.classList.remove('hidden')
    }
    else {
        thrderor.classList.add('hidden')
        thrdpage.classList.add('hidden')
        forpage.classList.remove('hidden')
        pTwo.innerHTML = thrdinput.value;
    }
});

// ========================================================================================================================

let count = 0;

forbtn.addEventListener('click', () => {
    if (forinput.value == "") {
        foreror.classList.remove('hidden');
        return;
    }
    else {
        foreror.classList.add('hidden');
    }
    if (forinput.value !== secinput.value) {
        count++;
        if (count == 1) {
            eroro.classList.remove('hidden');
        }
        else if (count == 2) {
            eroro.classList.add('hidden');
            erort.classList.remove('hidden');
        }
        else if (count == 3) {
            erort.classList.add('hidden');
            erorth.classList.remove('hidden');
        }
        else if (count == 4) {
            erorth.classList.add('hidden');
            erorf.classList.remove('hidden');
        }
        else if (count == 5) {
            erorf.classList.add('hidden');
            forpage.classList.add('hidden');
            end.classList.remove('hidden');
            winner.innerHTML = fstinput.value;
        }
    }
    else {
        forpage.classList.add('hidden');
        end.classList.remove('hidden');
        winner.innerHTML = thrdinput.value;
    }
});

// ========================================================================================================================

rebtn.addEventListener('click', () => {
    end.classList.add('hidden')
    fstpage.classList.remove('hidden')
}
)