const signup = document.querySelector('#signup');
const params = new URLSearchParams(window.location.search);
let text = {}; // text loaded from json file

console.log('script loaded');

if(signup){
    const fieldset = document.querySelector('fieldset'); // get the fieldset here do I dont have to spam document.queryselector each time I wanna get it
    const message = document.createElement('p'); // make the <p> that my message is gonna show
    message.id = 'message';
    fieldset.append(message);

    fetch('data/message.json') // load stuff from the json file
        .then(response => response.json())
        .then(data => {
            text = data;

            if (params.get('thanks') === '1') { // checking if the URL has the ?thanks=1 at the end
                message.textContent = text.thanks;
            }
            else if (params.get('thanks') === '0'){
                message.textContent = text.error;
            }
        });


signup.addEventListener('submit', (e) => {
    const firstname = document.querySelector('#firstname').value.trim(); // the trim bit removes spaces
    const lastname = document.querySelector('#lastname').value.trim();
    const email = document.querySelector('#email').value.trim();
    const comment = document.querySelector('#comment').value;

    // validating inputs now
    if (firstname.length < 2){
        e.preventDefault();
        message.textContent = text.firstname;
    }
    else if (lastname.length < 2){
        e.preventDefault();
        message.textContent = text.lastname;
    }
    else if (!email.includes('@') || !email.includes('.')){ // I am really proud of fitting this in one line :D
        e.preventDefault();
        message.textContent = text.email; // who would have known that doing so much on logic and gates in electronic engineering A-level would pay off lol
    }
    else if (comment.length > 500){
        e.preventDefault();
        message.textContent = text.comment;
    }


});
}