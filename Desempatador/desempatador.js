// This file handles the coin comparison logic

document.addEventListener('DOMContentLoaded', function() {
    // Get the submit button
    const submitButton = document.getElementById('submitBtn');
    
    // Add click event listener to the submit button
    submitButton.addEventListener('click', function() {
        // Get values from the form
        const aVits = getNumericValue('A_vitorias');
        const aMarcs = getNumericValue('A_marcados');
        const aSofrs = getNumericValue('A_sofridos');
        
        const bVits = getNumericValue('B_vitorias');
        const bMarcs = getNumericValue('B_marcados');
        const bSofrs = getNumericValue('B_sofridos');
        
        const resultDiv = document.getElementById('result');
        
        if(aVits != bVits){
            if (aVits > bVits) {
                resultDiv.textContent = 'A ganhou pelo número de vitórias';
                resultDiv.style.color = 'green';
            } else {
                resultDiv.textContent = 'B ganhou pelo número de vitórias';
                resultDiv.style.color = 'red';
            } 
        }
        else{
            const aSaldo = aMarcs - aSofrs;
            const bSaldo = bMarcs - bSofrs;
            if(aSaldo != bSaldo){
                if (aSaldo > bSaldo) {
                    resultDiv.textContent = 'A ganhou por Saldo de Gols';
                    resultDiv.style.color = 'green';
                } else {
                    resultDiv.textContent = 'B ganhou por Saldo de Gols';
                    resultDiv.style.color = 'red';
                } 
            }
            else{
                if(aMarcs != bMarcs){
                    if (aMarcs > bMarcs) {
                        resultDiv.textContent = 'A ganhou por Gols Marcados';
                        resultDiv.style.color = 'green';
                    } else {
                        resultDiv.textContent = 'B ganhou por Gols Marcados';
                        resultDiv.style.color = 'red';
                    } 
                }
                else{
                    resultDiv.textContent = 'Empate total';
                    resultDiv.style.color = 'black';
                }
            }
        }
        
    });

    // Get the clear button
    const clearButton = document.getElementById('clearBtn');

    clearButton.addEventListener('click', function() {
        const resultDiv = document.getElementById('result');

        document.getElementById('A_vitorias').value = '';
        document.getElementById('A_marcados').value = '';
        document.getElementById('A_sofridos').value = '';

        document.getElementById('B_vitorias').value = '';
        document.getElementById('B_marcados').value = '';
        document.getElementById('B_sofridos').value = '';

        resultDiv.textContent = '?';
        resultDiv.style.color = 'black';
    });
    
    // Helper function to get numeric value from input field
    function getNumericValue(id) {
        const value = document.getElementById(id).value.trim();
        
        // If the field is empty or not a valid number, use 0
        if (value === '' || isNaN(value)) {
            return 0;
        }
        
        return parseFloat(value);
    }
});