function validateData() {
            var user = document.getElementById("user").value;
            var email = document.getElementById("email").value;
            var pass = document.getElementById("pass").value;
            var conform = document.getElementById("conform").value;
          var result = document.getElementById("result");        
            
            
            
            if (user == "" && email == "" && pass == "" && conform == "") {
                result.innerHTML = "Enter Valid Data";
                return false;
            }else if (user.length<5  || user.length>15) {
                 result.innerHTML = "Enter 5-15character an number";
                return false;
            }else if (email.indexOf("@") == -1 || email.indexOf(".com") == -1) {
                 result.innerHTML = "Enter Valid Email";
                return false;
            }else if (pass.length< 8){
                result.innerHTML = "Enter a Strong password";
                return false;
            }else if (conform !== pass){
                result.innerHTML = "matshad password";
                return false;
            }
            
            
        }
            
            
            
            
             
           
           