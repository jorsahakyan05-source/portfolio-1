const navItem = document.querySelector(".nav_item")
const faBars = document.querySelector(".fa-bars")

faBars.addEventListener("click", () => {
    navItem.classList.toggle("show")
})

const section4Left = document.querySelector(".section4_left")
const section4Right = document.querySelector(".section4_right")

let sec4left = [
    {
        logo: "foto/sec4_1.png",
        name: "Send & Receive",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat nulla suspendisse tortor aene."
    },

    {
        logo: "foto/sec4_2.png",
        name: "100% Secure Wallet",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat nulla suspendisse tortor aene."
    },


]

let sec4right = [

    {
        logo: "foto/sec4_3.png",
        name: "Trading Charts",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat nulla suspendisse tortor aene."
    },

    {
        logo: "foto/sec4_4.png",
        name: "Real Time Trading",
        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Feugiat nulla suspendisse tortor aene."
    },
]



sec4left.map((item, index) => {
    section4Left.innerHTML += `<div class="sec4_left_up">
                <div class="sec4_left_up_logo"><img src="${item.logo}" alt=""></div>
                <div class="sec4_left_up_h1"><h1>${item.name}</h1></div>
                <div class="sec4_left_up_p"><p>${item.text}</p></div>
            </div>`
})

sec4right.map(item => {
    section4Right.innerHTML += `<div class="sec4_left_up">
                <div class="sec4_left_up_logo"><img src="${item.logo}" alt=""></div>
                <div class="sec4_left_up_h1"><h1>${item.name}</h1></div>
                <div class="sec4_left_up_p"><p>${item.text}</p></div>
            </div>`
})