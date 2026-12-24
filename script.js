let block = document.querySelector('.block')
document.addEventListener('mousemove', function(e){
    let dx = e.pageX - window.innerWidth / 2
    let dy = e.pageY - window.innerHeight / 2
    let angleX = 4 * dx / (window.innerWidth / 2)
    let angleY = 4 * dy / (window.innerHeight * 4)
    block.style.transform = `rotateX(${angleY}deg) rotateY(${-angleX}deg)`
})