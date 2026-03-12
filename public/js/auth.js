const registerForm = document.getElementById("registerForm")
const loginForm = document.getElementById("loginForm")

// REGISTRO
if(registerForm){

registerForm.addEventListener("submit", async e => {

e.preventDefault()

const formData = new FormData(registerForm)

const data = Object.fromEntries(formData)

const res = await fetch("/api/register",{

method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(data)

})

const result = await res.json()

alert(result.mensaje)

})

}


// LOGIN
if(loginForm){

loginForm.addEventListener("submit", async e => {

e.preventDefault()

const formData = new FormData(loginForm)

const data = Object.fromEntries(formData)

const res = await fetch("/api/login",{

method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(data)

})

const result = await res.json()

if(result.token){

localStorage.setItem("token",result.token)

window.location.href="dashboard.html"

}else{

alert(result.mensaje)

}

})

}