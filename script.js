function calcular() {
    let valor = Number(document.getElementById('valor').value)
    let meta = Number(document.getElementById('meta').value)
    let result = document.getElementById('resultado')

    if (valor <= 0 || meta <= 0) {
        result.innerHTML = "Por favor, preencha os dois valores corretamente."
        return
    }

    let anual = valor * 12
    let meses = Math.ceil(meta / valor) // arredonda pra cima

    result.innerHTML = `
        <p>Economizando R$ ${valor.toFixed(2)} por mês:</p>
        <p>→ Em <strong>1 ano</strong> você terá acumulado: <strong>R$ ${anual.toFixed(2)}</strong></p>
        <p>→ Para atingir a meta de <strong>R$ ${meta.toFixed(2)}</strong> você precisará de aproximadamente <strong>${meses} meses</strong>.</p>
    `
}