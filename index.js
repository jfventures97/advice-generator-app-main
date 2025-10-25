
const diceContainer = document.getElementById('dice-container')





diceContainer.addEventListener('click', () => { 
fetch('https://api.adviceslip.com/advice')
.then(res=> res.json())
.then(data => {
    console.log(data)
    document.getElementById('advice-text').innerHTML = `${data.slip.advice}`
    document.getElementById('advice-number').innerHTML =`ADVICE #${data.slip.id}` }
)

})