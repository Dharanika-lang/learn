let butn=document.getElementById("btn");
let frm=document.getElementById("formdata");
butn.addEventListener("click",()=>{
    frm.style.display="block"

    let print=document.getElementById("prnt");
    print.addEventListener("click",()=>{
        let name=document.getElementsByClassName("name");
        console.log("Name:"+name);
    })
})
