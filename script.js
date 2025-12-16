const weight = document.getElementById('weight');
const height = document.getElementById('height');
const calculateBtn = document.getElementById('calculateBtn');
const result = document.getElementById('result');

calculateBtn.addEventListener('click', () => {
    const w = parseFloat(weight.value);
    const h = parseFloat(height.value) / 100; // convert to meters
    if(w > 0 && h > 0){
        const bmi = (w / (h * h)).toFixed(2);
        let category = '';
        if(bmi < 18.5) category = 'Underweight';
        else if(bmi < 25) category = 'Normal weight';
        else if(bmi < 30) category = 'Overweight';
        else category = 'Obese';
        result.innerHTML = `Your BMI is ${bmi} (${category})`;
    } else {
        result.innerHTML = 'Please enter valid values';
    }
});
