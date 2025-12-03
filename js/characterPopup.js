var characters = document.querySelectorAll(".character");

characters.forEach(character => {
    character.addEventListener("click", () => {
    var fullDes = character.querySelector(".full-description");


    fullDes.classList.remove("inactive");
    fullDes.classList.add("active");
    })
})

var close = document.querySelectorAll(".fa-x")

close.forEach(ex => {
    ex.addEventListener("click", (event) => {
        event.stopPropagation();
        var fullDes = ex.closest(".full-description"); 

        fullDes.classList.remove("active");
        fullDes.classList.add("inactive");
    })
})