const signupbutton=document.getElementById("login");
signupbutton.addEventListener("click",(e)=>{
   
    const mobilenum=document.getElementById("mobile");

    const jasonStirng=sessionStorage.getItem("loginDetails");

    const details=JSON.parse(jasonStirng);

    if(mobilenum.value==details.mobile){
        window.location.assign("index.html");
        sessionStorage.setItem("LoginStatus",JSON.stringify({isLogin:true}));
    }
    else
    {
        alert("Incorrect Details");
    }

});
    

