// Todo: Make M+ M- MC Functional 
let string = "";
let memory = 0; 
let buttons = document.querySelectorAll('.button');
Array.from(buttons).forEach((button)=>{
    button.addEventListener('click', (e)=>{
        let buttonText = e.target.innerHTML;
        if(buttonText == '='){
            try {
                string = eval(string);
                document.querySelector('input').value = string;
            } catch {
                document.querySelector('input').value = "Error";
                string = ""
            } 
        }
        else if(e.target.innerHTML == "C"){
            string = ""
            document.querySelector('input').value = string;
        }
        else if (buttonText == "M+") {
            // Adds current display value to memory .
            memory +=parseFloat(document.querySelector('input').value || 0);
            string ="";
        }
        else if (buttonText == "M-") {
            memory -= parseFloat(document.querySelector('input').value || 0);
            string = "";
        }
        else if (buttonText == "MC") {
            memory = 0;
            alert("Memory Cleared");
        }
        else {
        string = string + buttonText;
        document.querySelector('input').value = string;
        }
    })
})