//textareas
let text1 = document.getElementById("expected");
let text2 = document.getElementById("actual");

//aray to store text1 & text2
let array1 = [];
let array2 = [];

//buttons
let compareBtn = document.getElementById("compare-btn");
let clearBtn = document.getElementById("clear-btn");

let display = document.getElementById("result");

//compare button
compareBtn.addEventListener("click", function(){
    display.innerText = ""

    //error validation
    if(text1.value === "" || text2.value === ""){
        alert("both textarea should have values!")
        return;
    }
    let count = 0;
     array1 = text1.value.trim().split("\n");
     array2 = text2.value.trim().split("\n");

    let maxLength = Math.max(array1.length, array2.length);

    let li = document.createElement("li")
    let ol = document.createElement("ol")
    let msg = document.createElement("p")
   for(let i = 0; i < maxLength; i++){
       count++;

       if(array1[i] !== array2[i]){

           msg.innerText = "Texts are different";
           li.innerHTML = `
           line ${count}:
           >${array1[i]} <br>
           >${array2[i]}
           `
        ol.id = "differences";
        ol.classList = "change";
        ol.appendChild(li);
        display.appendChild(ol);

    } else{

        li.textContent = "No different found";
        display.className = "nochange";
        display.appendChild(li)
    }
    
    
    array1.value = "";
    array2.value = "";
}

})


//clearing textareas
clearBtn.addEventListener("click", function(){
    text1.value = "";
    text2.value = "";
    display.innerText = "";
})