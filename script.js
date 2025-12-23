let logo = document.querySelector(".logo")
logo.addEventListener("mouseover",()=>{
    logo.style.backgroundColor = "blue"
    logo.style.cursor = "pointer"
    logo.textContent = "Mali"
})
logo.addEventListener("mouseout",()=>{
    logo.style.backgroundColor = "transparent"
    logo.textContent = "MKS"
})
