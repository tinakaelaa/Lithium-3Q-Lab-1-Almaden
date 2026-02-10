const C = 2.9978e8 ;

function calculateRelativisticKineticEnergy() {
    let velocity = parseFloat(document.getElementById("input-velocity").value);
    let mass = parseFloat(document.getElementById("input-mass").value);
    let relativistickineticenergy = mass * (C **2) / Math.sqrt(1/ 1 -  velocity ** 2 / C ** 2);
    

    let output = `The relativistic kinetic energy is ${relativistickineticenergy}`;
    document.getElementById("result-relativistickineticenergy").innerText = output;
}

