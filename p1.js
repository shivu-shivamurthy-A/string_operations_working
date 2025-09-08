
let li = ['a', 'A', 'e', 'E', 'I', 'i', 'o', 'O', 'u', 'U'];
let vowels = 0
let consonants = 0
let btn = document.querySelector("button");
btn.addEventListener("click", function () {
    let a = document.querySelector("#input").value;
    if (a === "") {
        alert("please enter the string");
        return;
    }
    let len = document.querySelector("#length");
    len.textContent = a.length;
    let upper = document.querySelector("#upper");
    upper.textContent = a.toUpperCase();

    let lower = document.querySelector("#lower");
    lower.textContent = a.toLowerCase();


    let vo = document.querySelector("#vCount")
    let conso = document.querySelector("#cCount")
    for (let i = 0; i < a.length; i++) {
        if (li.includes(a[i])) { vowels++; }
        else
            consonants++;
    }
    vo.textContent = vowels;
    conso.innerHTML = consonants;



    let mid = document.querySelector("#mchar")
    if (a.length % 2 === 0) {
        let b1 = (a.length / 2 - 1)
        let b2 = (a.length / 2)
        mid.textContent = a[b1] + a[b2];
    }
    else {
        let one = (a.length / 2)
        mid.textContent = a[one];
    }
    wcount = 1;
    let wo = document.querySelector("#words")

    for (let i = 0; i < a.length; i++) {
        if (a[i] == " ")
            wcount++;
    }
    wo.textContent = wcount;

    // let store = document.querySelector("#camel");
    // let wordss = a.trim().split(" ")
    // for(let i=0;i<a.length;i++)
    // {
    //     if(a[i] == " ")
    //     {
    //         a[i+1] = toUpperCase()
    //     }

    // }
    // store.textContent = a;

    let store = document.querySelector("#camel");

let words = a.trim().split(/\s+/);

let result = words[0].toLowerCase();

for (let i = 1; i < words.length; i++) {
  result += words[i][0].toUpperCase() + words[i].slice(1).toLowerCase();
}

store.textContent = result; // show in page

})