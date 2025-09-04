var userNameInput = document.getElementById("userName");
var userEmailInput = document.getElementById("userEmail");
var userPasswordInput = document.getElementById("userPassword");
var signUpBtn = document.getElementById("signUpBtn");
var loginBtn = document.getElementById('loginButton')
var signInLink = document.getElementById("signIn");
var signUpLink = document.getElementById("signUpClick");
var homeSec = document.getElementById('home');

var userDataList = []



signUpBtn.addEventListener( 'click' , function() {
    signUpButton()
})
function clearSignUp (){
    userNameInput.value = "";
    userEmailInput.value = "";
    userPasswordInput.value = "";
}

function signUpButton() {
    var success = document.getElementById('Success');
    var required = document.getElementById('required');
    var exsistData = document.getElementById('exsist');

    var userData = {
        name: userNameInput.value,
        email: userEmailInput.value,
        password: userPasswordInput.value,
    };

    var storedData = JSON.parse(localStorage.getItem('userDataList')) || [];

    if (!userData.name && !userData.email && !userData.password) {
        required.classList.remove('d-none');
        success.classList.add('d-none');
        exsistData.classList.add('d-none');
        return;
    }

    
     

  
    var exists = storedData.some(user => user.email === userData.email);
    if (exists) {
        exsistData.classList.remove('d-none');
        success.classList.add('d-none');
        required.classList.add('d-none');
        return;
    }

   
    storedData.push(userData);
    localStorage.setItem('userDataList', JSON.stringify(storedData));

    success.classList.remove('d-none');
    required.classList.add('d-none');
    exsistData.classList.add('d-none');

    clearSignUp();
}






var displayLogIn = document.getElementById("logIn");
var hideSignUp = document.getElementById("signUpSec");


signUpLink.addEventListener('click' , function () {
    signUp()
})

function signUp() {

displayLogIn.classList.add('d-none')
hideSignUp.classList.remove('d-none')


}

signInLink.addEventListener('click', function () {
    signIn();
});

function signIn() {
    hideSignUp.classList.add('d-none');
    displayLogIn.classList.remove('d-none');
}



loginBtn.addEventListener('click', function(){loginTo()});

function loginTo() {
    var emailInput = document.querySelector('#logIn input[type="email"]').value;
    var passwordInput = document.querySelector('#logIn input[type="password"]').value;
    var storedData = JSON.parse(localStorage.getItem('userDataList'));
    var incorrect = document.getElementById('incorrect');

    if (storedData) {
        var matchedUser = storedData.find(user => user.email == emailInput && user.password == passwordInput);

        if (matchedUser) {
            displayLogIn.classList.add('d-none');
            homeSec.classList.remove('d-none');
            homeSec.querySelector('h1').textContent = `Welcome ${matchedUser.name}`;
            incorrect.classList.add('d-none');
        } else {
            incorrect.classList.remove('d-none');
        }
    } else {
        incorrect.classList.remove('d-none');
    }

    
}

var logOut = document.getElementById('logoutBtn');
logOut.addEventListener('click' , function(){logoutButton()})

function logoutButton() {
    homeSec.classList.add('d-none');
     displayLogIn.classList.remove('d-none');
}
