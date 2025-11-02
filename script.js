function handleinput(){
    const name=document.getElementById("name");
    const email=document.getElementById("email");
    const phno=document.getElementById("phno");
    const age=document.getElementById("age");
    if(age.value>100 || age.value<0){
        alert("ERROR: Invalid Age")
    }
    else if(name.value && email.value && phno.value && age.value){
        alert(`Name: ${name.value}\nEmail: ${email.value}\nPhone number: ${phno.value}\nAge: ${age.value}`);
    }
}