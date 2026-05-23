document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        alert("Message sent successfully!");

        form.reset();

    });

});
const btn=document.getElementById("theme-btn");

btn.onclick=()=>{
    document.body.classList.toggle("dark-mode");
}