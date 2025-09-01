document.getElementById('btn-add-money').addEventListener('click', function(event){
    event.preventDefault();

    const addMoney = document.getElementById('input-add-money').value
    const pinNumber = document.getElementById('input-pin-number').value
    console.log(addMoney , pinNumber)


    // wrong way to Verify Pin
    if(pinNumber === '1234'){
        const balance = document.getElementById('Account-balance').innerText
        const newBalance = parseFloat(balance)  + parseFloat(addMoney);
        console.log( parseFloat(newBalance) );

    }
    else{
        alert('Failed to Add Money')
    }
 
    
})