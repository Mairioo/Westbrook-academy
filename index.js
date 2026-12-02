const language_switch = document.querySelector("#language-switch")

document.addEventListener("DOMContentLoaded", () => {
    let hidden_elements = document.querySelectorAll(".content-to-show")
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if(entry.isIntersecting){
                entry.target.classList.add('show')

                observer.unobserve(entry.target)
            }
        }),
        {
            threshold: 0.6
        }
    })

    hidden_elements.forEach(el => observer.observe(el))
})

language_switch.addEventListener("click", () => {
    window.location.href = "spanish.html"
})