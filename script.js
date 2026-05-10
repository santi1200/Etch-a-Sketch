const screen = document.querySelector(".screen")

for(let i = 1; i <= 256; i++)
{
    const pixel = document.createElement("div") 
    pixel.style.width = "6.25%"
    pixel.style.height = "6.25%"
    pixel.style.backgroundColor = "pink"
    pixel.style.margin= "0"
    pixel.style.flexGrow = "1"
    
    pixel.addEventListener('mouseover', () => pixel.style.backgroundColor = "black")
    screen.appendChild(pixel)
        
}
  


