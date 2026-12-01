let signup = document.querySelector('form');
let myFirstName = document.querySelector('#firstname');
let myLastname = document.querySelector('#lastname')


// this bit based on code from the labs for the signup form
if(signup){
signup.addEventListener('submit', (e) => {
    // e.preventDefault();
    const formBody = {
        firstname:myFirstName.value,
        lastname:myLastname.Value,
        email:myEmail.value,
        comment:comment.value
    };
    const requestHeaders = {
        "Content-Type": "application/json"
    };

    fetch('/contact', {
        method: 'POST',
        headers: requestHeaders,
        body: JSON.stringify(formBody)
    })
        .then(response=> response.json())

        .then((responsedata) => {
            console.log(responsedata);
            paraMessage.textContent=`Hi ${responsedata.firstname}, your message has been received, we will contact you at ${responsedata.email}`;
        
    });
    
    // message.textContent=`Hi ${myName.Value}, your message has been recieved, we will contact you at ${myEmail.value}`;
    
});
}

// this bit is where I am trying to get a thanks message to load after submitting form
const params = new URLSearchParams(window.location.search);

if (params.get("thanks") === "1") {
    console.log("thankspage")
    const formfield = document.querySelector("fieldset");

    if (formfield){
        const thanksmessage = document.createElement("p");
        thanksmessage.textContent="Thank you!, we have recieved your information!";
        formfield.append(thanksmessage);
    }

}