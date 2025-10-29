import validator from "https://cdn.jsdelivr.net/npm/validator@13.11.0/+esm";

const passwordInput = document.getElementById('passwordInput');
const emailInput = document.getElementById('email');
const passwordButton = document.getElementById('passwordButton');
const passwordIcon = document.getElementById('lockIcon');
const form = document.getElementById('formInput');
const errorSpan = document.getElementById('error')

const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const passwordPattern =/^.{6,}$/; 


// console.log(passwordInput.type);
// console.log("password".type);

const callback =(e) =>{
    // e?.preventDefault();
    
    passwordInput.type = passwordInput.type == 'password'? 'text' : 'password'
passwordIcon.src = passwordInput.type == 'password'? '../assets/lock.svg' : '../assets/lockOpen.svg'
}

const formCallBack = async (e)=>{
        e?.preventDefault();
        const email = emailInput.value;
    const password = passwordInput.value;

    console.log (validator.isEmail(email));

    if(validator.isEmail(email) && validator.isStrongPassword(password)) {

    const myFetchPromise = fetch('http://localhost:3000/users/login',{
        method: 'POST',
        headers:{
            "content-type": "application/json",
        },
        body:JSON.stringify({
            email,
            password,
        })
    })

    myFetchPromise.then(response =>{
        return response.json()
    }).then((data) =>{
        console.log(data, "success")
    }).catch(err => {
        console.log(err, "error")
    })

    console.log("send to the header")
}
    // const isEmailCorrect =emailPattern.test(email);
    // const isPasswordCorrect = passwordPattern.test(password)

//     if(!isPasswordCorrect){
//     errorSpan.innerText = "password is not correct"
// }
// if(isEmailCorrect && isPasswordCorrect){

//     window.localStorage.setItem('user' , JSON.stringify({
//         email
//     }))
//     console.log('user is logged in')
// }
};


passwordButton.addEventListener('click' , callback);
form.addEventListener('submit', formCallBack);

// to explain event propagation
// it has three phases
// 1. the capturing phase
// 2 the target phase: this is when the event is done in this case when it is clicked
// 3. the bubbling phase or ripple phase
const grandparent = document.querySelector('#grandparent');
const parent = document.querySelector('#parent');
const child = document.getElementById('child')

grandparent.addEventListener('click', () => {
    console.log('grandparent clicked')
})

const parentFunction = () =>{
console.log('parent clicked')
};
parent.addEventListener('click', parentFunction);

const childFunction = function child(e) {
    e.stopPropagation()
console.log('child clicked')
}
child.addEventListener('click', childFunction);