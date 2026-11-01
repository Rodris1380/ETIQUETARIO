let selectedUnit = 'mL';

function selectUnit(unit) {
    selectedUnit = unit;

    document.querySelectorAll('.unit-btn').forEach(btn => {
        btn.classList.remove('selected');
    });

    document.querySelectorAll('.unit-btn').forEach(btn => {
        if (btn.textContent.trim() === unit) {
            btn.classList.add('selected');
        }
    });

    document.getElementById('unitDisplay').textContent = unit;
    atualizarEtiqueta();
}

function atualizarEtiqueta() {
    const productName = document.getElementById('productNameInput').value.trim();
    document.getElementById('productNameDisplay').textContent =
        productName ? productName.toUpperCase() : '';

    const reais = document.getElementById('priceReais').value || '0';
    const centavos = document.getElementById('priceCentavos').value || '00';
    const precoFormatado = `${parseInt(reais)},${String(centavos).padStart(2, '0')}`;
    document.getElementById('priceDisplay').textContent = precoFormatado;

    document.getElementById('unitDisplay').textContent = selectedUnit;
}

// FUNÇÃO PARA SALVAR COMO IMAGEM
function salvarComoImagem() {
    const elemento = document.getElementById('etiquetaParaSalvar');

    html2canvas(elemento, {
        scale: 2,
        backgroundColor: '#ffffff',
        allowTaint: false,
        useCORS: true
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = `etiqueta-${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    }).catch(error => {
        console.error('Erro ao salvar imagem:', error);
        alert('Erro ao salvar imagem. Tente novamente.');
    });
}

function escapeHtml(value) {
    return value.replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

// FUNÇÃO PARA IMPRIMIR (A4 PAISAGEM)
function imprimirEtiqueta() {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
        alert('Permita a abertura de janelas para imprimir a etiqueta.');
        return;
    }

    const productName = document.getElementById('productNameDisplay').textContent;
    const priceDisplay = document.getElementById('priceDisplay').textContent;
    const unitDisplay = document.getElementById('unitDisplay').textContent;

    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Imprimir Etiqueta</title>
            <style>
                @page { size: A4 landscape; margin: 10mm; }

                * { margin: 0; padding: 0; box-sizing: border-box; }

                body {
                    font-family: 'Arial Black', Arial, sans-serif;
                    background: #fff;
                    padding: 10mm;
                }

                .etiqueta-impressao {
                    width: 80mm;
                    height: 30mm;
                    background: #fff;
                    padding: 2mm;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    color: #000;
                    border: 1px dashed #ccc;
                }

                .header-line {
                    display: flex;
                    align-items: center;
                    gap: 1.5mm;
                    width: 100%;
                }

                .product-name {
                    font-size: 12px;
                    font-weight: 900;
                    text-transform: uppercase;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    min-width: 0;
                }

                .unit-display {
                    font-size: 14px;
                    font-weight: 900;
                    flex-shrink: 0;
                    white-space: nowrap;
                }

                .price-line {
                    display: flex;
                    align-items: baseline;
                    gap: 2px;
                }

                .real-symbol { font-size: 20px; font-weight: 900; }
                .price-value {
                    font-size: 48px;
                    font-weight: 900;
                    letter-spacing: -1px;
                    line-height: 1;
                }

                @media print {
                    body { padding: 10mm; }
                    .etiqueta-impressao { border: none; }
                }
            </style>
        </head>
        <body>
            <div class="etiqueta-impressao">
                <div class="header-line">
                    <span class="product-name">${escapeHtml(productName)}</span>
                    <span class="unit-display">${escapeHtml(unitDisplay)}</span>
                </div>
                <div class="price-line">
                    <span class="real-symbol">R$</span>
                    <span class="price-value">${escapeHtml(priceDisplay)}</span>
                </div>
            </div>
            <script>
                window.onload = function() {
                    window.print();
                    setTimeout(function() { window.close(); }, 800);
                };
            <\/script>
        </body>
        </html>
    `);

    printWindow.document.close();
}

// Inicialização
selectUnit('mL');
atualizarEtiqueta();

document.getElementById('productNameInput').addEventListener('input', atualizarEtiqueta);
document.getElementById('priceReais').addEventListener('input', atualizarEtiqueta);
document.getElementById('priceCentavos').addEventListener('input', atualizarEtiqueta);