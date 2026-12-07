



function validateData(){
  var user = document.getElementById("user").value;
  var email = document.getElementById("email").value;
  var pass = document.getElementById("pass").value;
  var confirm = document.getElementById("confirm").value;
  var result = document.getElementById("result");

  result.setAttribute("class","alert theme-danger text-center d-block");

  if (user=="" && email=="" && pass=="" && confirm=="") {
    result.innerHTML = "Enter Data";
    return false;
  }else if (user.length<3 || user.length>15){
    result.innerHTML = "Enter 3-15 charater in Name";
    return false;
  }else if (email.indexOf("@",1) ==-1 || email.indexOf(".com",5) ==-1){
    result.innerHTML = "Enter vaild Email";
    return false;
  }else if (pass.length<8){
    result.innerHTML = "Week password";
    return false;
  }else if (pass != confirm){
    result.innerHTML = "Matched Password";
    return false;
  }

}