let btn = document.querySelector("button");
let input = document.querySelector("input");
let ul = document.querySelector("ul");

let list = ["Eat","Sleep","Code"];

let lts = document.querySelectorAll("li button");

for (bt of lts){
    bt.classList.add("delete");
}

btn.addEventListener("click",()=>{

    if(input.value == "")
    {
        alert("Empty Input");
    }
    else if(list.indexOf(input.value)==-1){
        let li = document.createElement("li");
        let delBtn = document.createElement("button");

        delBtn.innerText = "delete";
        delBtn.classList.add("delete");

        li.innerText = input.value;
        li.appendChild(delBtn);

        ul.append(li);
        list.push(input.value);

        input.value = "";
    }
    else alert("Task already exists.")

});

ul.addEventListener("click",function (e){
    if(e.target.nodeName == "BUTTON")
    {
        let par = e.target.parentElement;
        par.remove();
    }
});