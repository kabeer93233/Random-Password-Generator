        let lowercase = true;
        let uppercase = true;
        let number = true;
        let symbols = true;
        let eight = document.getElementById('eight');
        let ten = document.getElementById('ten');
        let twelve = document.getElementById('twelve');
        function passwordgen(length, lowercase, uppercase, number, symbols){
            let result = document.getElementById('result');
            const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
            const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
            const numberChars = "0123456789";
            const symbolsChars = "!@#$%^&*()_";
            let allowed = "";
            let password = "";
            allowed += lowercase ? lowercaseChars : "";
            allowed += uppercase ? uppercaseChars : "";
            allowed += number ? numberChars : "";
            allowed += symbols ? symbolsChars : "";

            if(length <= "0"){
                console.log("Length must me alreast 1");
            }
            if(allowed.length === 0){
                console.log("Atleast 1 set of character to be selected");
            }
            for(let i=0; i < length; i++){
                random_index = Math.floor(Math.random() * allowed.length);
                password += allowed[random_index];
            }
            result.textContent = password;
        }
        function generate(){
            let passwordLength = "0";
            if(eight.checked){
                passwordLength = "8";
            }
            else if(ten.checked){
                passwordLength = "10";
            }
            else if(twelve.checked){
                passwordLength = "12";
            }
            return passwordgen(passwordLength, lowercase, uppercase, number, symbols);
        }