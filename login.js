document.getElementById("login_btn").addEventListener("click", function(){
  const input_mobile = document.getElementById("mobile").value ;
  const input_pin = document.getElementById("pin").value ;
  if(input_mobile =="01627097741" && input_pin=="1234")
  {
    alert("Login successfull");
    window.location.assign("home.html");
  }
  else{
    alert("login failed");
    return;
  }
});
