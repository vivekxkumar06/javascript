const A = []
const B = []
const C = []
const D = []
const E = []

const form = document.getElementById('astromyform');
form.addEventListener("submit", (e) =>{
    e.preventDefault();
    const name =document.getElementById('name').value;
    const surname =document.getElementById('surname').value;
    const day =parseInt(document.getElementById('day').value);
    const month =parseInt(document.getElementById('month').value);
    const year =parseInt(document.getElementById('year').value);

    const text = Hi $(name) $(surname) your zodiac sign is ${A [month-1]} ${B [YEAR]} ${C} 
    document.getElementById('result').textContent = text;
    
})