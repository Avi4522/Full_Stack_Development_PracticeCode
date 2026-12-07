
    // const username = document.getElementById("username").value.trim();
    // const password = document.getElementById("password").value;
    const passregex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%&*])[A-Za-z\d@#$%&*]{8,}$/;
    const pass = document.getElementById("password").value;
    
    // const name = /^[A-Za-z0-9]$/;
    // console.log(name.test("Avi@13"));

    
        // if(passregex.test(pass)) {
        //     alert("password is valid");
        // }
        // else {
        //     alert("Password is not valid");
        // }
    document.getElementById("Loginform").addEventListener("submit" , function(event){
        if(passregex.test(pass)) {
            alert("password is valid");
        }
        else {
            alert("Password is not valid");
        }
    });

 
// function validateForm() {
//     alert("Hello");
// }