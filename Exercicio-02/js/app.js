
function calcularHospedagem() {
        // A. Sorteio (1 a 30)
        const diarias = parseInt(Math.random(Math.random()) * 30) + 1;
        const valorDiariaBase = 760.00;
        let taxaServicoPorDia;

        // Lógica das taxas
        if (diarias > 15) {
            taxaServicoPorDia = 185.50;
        } else if (diarias === 15) {
            taxaServicoPorDia = 216.00;
        } else {
            taxaServicoPorDia = 248.00;
        }

        // B. 
        const totalTaxaServico = diarias * taxaServicoPorDia;
        const valorTotalDiarias = diarias * valorDiariaBase;
        const totalGeral = valorTotalDiarias + totalTaxaServico;
        
        console.log("Cálculo realizado com sucesso para " + diarias + " dias.");
        console.log(diarias);
        console.log(totalTaxaServico);
        console.log(valorDiariaBase);
        console.log(totalGeral);
    }
