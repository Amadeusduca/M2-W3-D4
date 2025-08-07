const newTitle = document.querySelector(".page-title h1")
const newAddress = document.querySelector("footer div:nth-child(2)")
const containers = document.querySelectorAll(".card-image")
const btnTwo = document.querySelector(".btn-2")
const prices = document.querySelectorAll(".prezzo")
const newClass = document.querySelectorAll(".shop-button > a")

function fcnNewTitle(){
    newTitle.innerText = "New site Smartphones Shop"
}
newTitle.addEventListener ("mouseenter", () => {
    fcnNewTitle()
})


function fcnReturnTitle(){
    newTitle.innerText = "Smartphones Shop"
}
newTitle.addEventListener ("mouseleave", () => {
    fcnReturnTitle()
})


function changeBgBody(){
    document.body.classList.add("js-change-body")
}
document.body.addEventListener("click", () =>{
    changeBgBody()
})


function fncNewAddress() {
    newAddress.innerText = "This is the new address"
}
newAddress.addEventListener("mouseenter", () =>{
    fncNewAddress()
})

function fncReturnAddress(){
    newAddress.innerText = "Via Carlo Magno 89, TS"
}
newAddress.addEventListener("mouseleave", () =>{
    fncReturnAddress()
})

containers.forEach(container =>{
    const imageInsideContainer = container.querySelector("img")
    container.addEventListener("click", () =>{
        imageInsideContainer.classList.toggle("hidden")
    })
})

function changeColor(){ 
    let randomColor = "#" + Math.floor(Math.random()*16777215).toString(16);
    console.log(randomColor)
    return randomColor
}
btnTwo.addEventListener("click", ()=>{
    prices.forEach(price =>{
        price.style.color = changeColor()
    })
})

function addClassA (){
    newClass.forEach(element =>{
        element.classList.add ("new-class")
    })
}
addClassA()