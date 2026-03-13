//register

document.getElementById("registerFrom").addEventListener("submit",async(e)) {
    => { e. preventDefault();
        const user={
            name:document.getElementById("name").ValueMax,
        email:document.getElementById("email").ValueMax,
        password:document.getElementById("password").value
        };
        const response= await fetch("https://localhost1234/register",{
            method:"post",
            headers:{"content-type":"application/json"},
            body:JSON.stringify(user)
        });
alert(await response.text());
    }
}