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
try{
let headerContent = document.querySelector(".header");
let navContent = document.querySelector(".nav");
let goalsContent = document.querySelector("#goals");
let bodyContent = document.querySelector(".body");
let footerContent = document.querySelector(".footer");
let mainContent = document.querySelector(".main");
let creditContent = document.querySelector(".credits");
let formContent = document.querySelector(".forms");
let indexJSON = "data/index.json";

document.addEventListener('DOMContentLoaded', ()=>{
    fetch(indexJSON)
    .then(response => response.json())
    .then(responseData =>{
        //Header
        if (headerContent){
        const headerText = document.createElement("h1");
        const Slogan = document.createElement("p");
        const logo = document.createElement("img");
        headerContent.appendChild(headerText);
        headerContent.appendChild(Slogan);
        headerText.textContent = responseData[0].header;
        Slogan.textContent = responseData[0].slogan;
        logo.src = responseData[0].logo;
        logo.alt = responseData[0].alt;
        headerContent.appendChild(logo);}

        //Nav
        if (navContent){
        const navList = document.createElement("ul");
        navContent.appendChild(navList);
        for (item of responseData[1]){
            const navListCont = document.createElement("li");
            navList.appendChild(navListCont);
            const navLink = document.createElement("a");
            navListCont.appendChild(navLink);;
            navLink.textContent = item.navname;
            navLink.href = item.navlink;
        }}

        //Goals
        if (goalsContent){
        const goalsList = document.createElement("ul");
        goalsContent.appendChild(goalsList);
        goalsContent.setAttribute('class', 'GoalsNav')
        for (item of responseData[2]){
            const goalsListCont = document.createElement("li");
            goalsList.appendChild(goalsListCont);
            const goalIcon = document.createElement("img");
            const goalsLink = document.createElement("a");
            goalsListCont.appendChild(goalsLink);
            goalsLink.textContent = item.goal;
            goalsLink.href = item.link;
            goalIcon.src = item.icon;
            goalIcon.alt = item.alt;
            goalsLink.appendChild(goalIcon);
            goalIcon.setAttribute('class', 'icon');
        }}

        //Images
        if (bodyContent){
        const imageSection = document.createElement('section');
        bodyContent.appendChild(imageSection);
        imageSection.setAttribute('class', 'home-images');
        for (item of responseData[4]){
        const image1 = document.createElement('img');
        image1.src = item.src;
        image1.alt = item.alt;
        imageSection.appendChild(image1);
        }

        //Paragraph
        const bodyHeader = document.createElement('h3');
        bodyContent.appendChild(bodyHeader);
        const bodyText = document.createElement('p');
        bodyContent.appendChild(bodyText);
        bodyHeader.textContent = responseData[3].heading;
        bodyText.textContent = responseData[3].paragraph;}
        
        //Footer
        if (footerContent){
        const footer = document.createElement("p");
        const footer2 = document.createElement("p");
        const UNLink = document.createElement("a");
        const SignUpLink = document.createElement("a");
        footerContent.appendChild(footer);
        footerContent.appendChild(footer2);
        footer.textContent = responseData[5].footer;
        footer2.textContent = responseData[5].footer2;
        footer.appendChild(UNLink);
        footer2.appendChild(SignUpLink);
        UNLink.textContent = responseData[5].untext;
        SignUpLink.textContent = responseData[5].signuptext;
        UNLink.href = responseData[5].un_link;
        SignUpLink.href = responseData[5].signuplink;}
        
        //Main on Goals Pages
        if (mainContent){
            for (item of responseData[6]){
                if(item.id==mainContent.id){
            const videoArticle = document.createElement('article');
            videoArticle.setAttribute('class', 'video-block');
            mainContent.appendChild(videoArticle);
            const videoTitle = document.createElement('h3');
            videoArticle.appendChild(videoTitle);
            videoTitle.textContent = item.title;
            const videoRow = document.createElement('div');
            videoRow.setAttribute('class', 'video-row');
            videoArticle.appendChild(videoRow);
            const video = document.createElement('video');
            video.width = item.videowidth;
            video.height = item.videoheight;
            video.controls = item.videocontrols;
            videoRow.appendChild(video);
            const videoSource = document.createElement('source');
            videoSource.src = item.videosource;
            videoSource.type = item.videotype;
            video.appendChild(videoSource);
            const videoWriting = document.createElement('p');
            videoWriting.textContent = item.writing;
            videoRow.appendChild(videoWriting);}}
         for (item of responseData[7]){
            if(item.id == mainContent.id){  
            const imageArticle = document.createElement('article');
            imageArticle.setAttribute('class', 'image-block');
            mainContent.appendChild(imageArticle);
            const imageMain = document.createElement('img');
            imageMain.src = item.image2;
            imageMain.alt = item.alt2;
            imageArticle.appendChild(imageMain);
            const imageText = document.createElement("div");
            imageText.setAttribute('class', 'image-text');
            imageArticle.appendChild(imageText);
            const imageTitle = document.createElement('h3');
            imageText.appendChild(imageTitle);
            imageTitle.textContent = item.title2;
            const imagePara = document.createElement('p');
            imageText.appendChild(imagePara);
            imagePara.textContent = item.writing2;}}

        

        }
        //Team Info
        if (creditContent){
            for (item of responseData[8]){
                const teamInfo = document.createElement('article');
                creditContent.appendChild(teamInfo);
                if(item.id == "1"|| item.id == "3"){teamInfo.setAttribute('class', 'team-member-reverse');}
                if(item.id == "0"|| item.id=="2")
                    {teamInfo.setAttribute('class', 'team-member');}
                const teamPicture = document.createElement('img');
                teamInfo.appendChild(teamPicture);
                teamPicture.src = item.picture_src;
                teamPicture.alt = item.picture_alt;
                teamPicture.setAttribute('class', 'team-icon');
                const teamText = document.createElement('div');
                teamInfo.appendChild(teamText);
                const teamName = document.createElement('h3');
                teamText.appendChild(teamName);
                teamName.textContent = item.name;
                const teamTextWrit = document.createElement('p');
                teamText.appendChild(teamTextWrit);
                teamTextWrit.textContent = item.duty;
            }
        }

        if (formContent){
            const formHead = document.createElement('h3');
            formContent.appendChild(formHead);
            formHead.setAttribute('class', 'form-title');
            formHead.textContent = responseData[9].formtitle;
            const form = document.createElement('form');
            form.id = responseData[9].formid;
            form.action = responseData[9].action;
            form.method = responseData[9].method;
            form.setAttribute('nonvalidate');
            const fieldset = document.createElement('fieldset');
            form.appendChild(fieldset);
            for(item of responseData[10]){
                const label = document.createElement('label');
                if (responseData[10][0]){label.setAttribute('for','firstname');}
                label.setAttribute('type', 'item.inputtype');
                label.setAttribute('name', 'item.labelname');
                label.setAttribute('id','item.labelid')
                label.name = item.labelname;
                label.id = item.labelid;
                label.placeholder = item.placeholder;
                label.minlength = item.minlength;
                
            }

        }
        
        console.log(responseData);
        
    })
    
})}
catch(err){
    console.log(err.name);
}