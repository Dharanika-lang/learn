let btn=document.createElement("button");
btn.innerText="Create form";
document.body.append(btn);
btn.addEventListener("click",()=>{

    let frm=document.createElement("form");
    frm.style.border="2px,solid,black";
    frm.style.width="600px"
    frm.style.backgroundColor="lightblue"

    let div1=document.createElement("div");
    div1.innerText="Name:"
    let input1=document.createElement("input");
    input1.type="Text";
    frm.appendChild(div1);
    frm.appendChild(input1);

    let div2=document.createElement("div");
    div2.innerText="Age:";
    let input2=document.createElement("input");
    input2.type="number";
    frm.appendChild(div2);
    frm.appendChild(input2);

    let div3=document.createElement("div");
    div3.innerText="E-mail:";
    let input3=document.createElement("input");
    input3.type="text";
    frm.appendChild(div3);
    frm.appendChild(input3);
    document.body.append(frm);

    let prnt=document.createElement("button");
    prnt.innerText="Print";
    prnt.addEventListener("click",()=>{
        let name=document.createElement("div");
        name.innerText=`Student Name: ${input1.value}`
        prnt.appendChild(name);

        let age=document.createElement("div");
        age.innerText=`Student Name: ${input2.value}`
        prnt.appendChild(age);

        let email=document.createElement("div");
        email.innerText=`Student Name: ${input3.value}`
        prnt.appendChild(email)
    })   
    document.body.append(prnt)

})