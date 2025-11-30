const prevButton = document.getElementById('prev')
const nextButton = document.getElementById('next')
const itens = document.querySelectorAll('.item')
const dots = document.querySelectorAll('.dot')
const number = document.querySelector('.numbers')
const list = document.querySelector('.list')

let active = 0
const total = itens.length
let timer

function update(direction) {

    // Remove classes ativas
    document.querySelector('.item.active').classList.remove('active')
    document.querySelector('.dot.active').classList.remove('active')

    // Avançar
    if (direction > 0) {
        active++

        if (active === total) {
            active = 0
        }
    }

    
    else if (direction < 0) {
        active--

        if (active < 0) {
            active = total - 1
        }
    }

    itens[active].classList.add('active')
    dots[active].classList.add('active')

  
    number.textContent = String(active + 1).padStart(2,"0")
}


prevButton.addEventListener('click', function () {
    update(-1)
})

nextButton.addEventListener('click', function () {
    update(1)
})
