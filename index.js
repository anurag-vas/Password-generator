const btnE1 = document.querySelector(".btn");
const inputE1 = document.getElementById("input");
const copyIconE1 = document.querySelector(".fa-copy");
const alertContainerE1 = document.querySelector(".alert-container")

btnE1.addEventListener("click", () => {
    createPassword();
});
copyIconE1.addEventListener("click", () => {
    copyPassword();
    if (inputE1.value) {                                            //if statement to diplat pop up when input contain text or not
        alertContainerE1.classList.remove("active");                  //remove the class
        setTimeout(() => {                                              //create a timer of 2s 
            alertContainerE1.classList.add("active");                 // active the class
        }, 2000)
    }
})

function createPassword() {
    const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+{}[]<>?/|~-=";
    const passwordLength = 16;
    let password = "";
    for (let index = 0; index < passwordLength; index++) {
        const randomNum = Math.floor(Math.random() * chars.length)                     //math floor convert decimal to round num,
        // math.ramdom select random num between 0 and 1,char.length is length of character 
        password += chars[randomNum];                    //store  passwors means in first it get A and in second 7 so password be A7
    }
    inputE1.value = password;
    alertContainerE1.innerText = password + "copied!";
}
function copyPassword() {

    inputE1.select();                                                                                      //select the input
    inputE1.setSelectionRange(0, 9999);                                                                     //mobile devics
    navigator.clipboard.writeText(inputE1.value);                                                         //copy the input password

}