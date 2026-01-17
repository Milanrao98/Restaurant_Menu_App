const signupbutton=document.getElementById("submit");
signupbutton.addEventListener("submit",(e)=>{
    debugger;
    e.preventDefault();
    const name=document.getElementById("fullName");
    const emial=document.getElementById("email");
    const mobile=document.getElementById("mobile");

    const Object={
        "name":name.value,
        "email":email.value,
        "mobile":mobile.value
    };

    sessionStorage.setItem("loginDetails",JSON.stringify(Object));

    name.value="";
    email.value="";
    mobile.value="";

    alert("Sign Up successfull");

    
});
    

