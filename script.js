let matrixA = [];
let matrixB = [];

function generateMatrices() {
    const rowsA = parseInt(document.getElementById('rowsA').value);
    const colsA = parseInt(document.getElementById('colsA').value);
    const rowsB = parseInt(document.getElementById('rowsB').value);
    const colsB = parseInt(document.getElementById('colsB').value);

    generateMatrix('matrixA', rowsA, colsA, 'A');
    generateMatrix('matrixB', rowsB, colsB, 'B');
    
    document.getElementById('result').innerHTML = '';
}

function generateMatrix(containerId, rows, cols, matrixName) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    const matrixDiv = document.createElement('div');
    matrixDiv.className = 'matrix';
    matrixDiv.id = `matrix${matrixName}`;
    
    for (let i = 0; i < rows; i++) {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'matrix-row';
        
        for (let j = 0; j < cols; j++) {
            const input = document.createElement('input');
            input.type = 'number';
            input.className = 'matrix-cell';
            input.value = Math.floor(Math.random() * 10);
            input.step = 'any';
            rowDiv.appendChild(input);
        }
        
        matrixDiv.appendChild(rowDiv);
    }
    
    container.appendChild(matrixDiv);
}

function getMatrix(matrixId) {
    const matrix = [];
    const rows = document.querySelectorAll(`#${matrixId} .matrix-row`);
    
    for (let row of rows) {
        const rowData = [];
        const cells = row.querySelectorAll('.matrix-cell');
        
        for (let cell of cells) {
            rowData.push(parseFloat(cell.value) || 0);
        }
        
        matrix.push(rowData);
    }
    
    return matrix;
}

function displayResult(matrix, title = 'Hasil') {
    const resultDiv = document.getElementById('result');
    
    if (!matrix || matrix.length === 0) {
        resultDiv.innerHTML = '<p class="error">Tidak ada hasil untuk ditampilkan</p>';
        return;
    }
    
    let html = `<h4>${title}</h4>`;
    
    if (typeof matrix === 'number') {
        html += `<p class="success">Hasil: ${matrix}</p>`;
    } else {
        html += '<div class="result-matrix">';
        
        for (let i = 0; i < matrix.length; i++) {
            html += '<div class="result-row">';
            for (let j = 0; j < matrix[i].length; j++) {
                html += `<div class="result-cell">${matrix[i][j].toFixed(2)}</div>`;
            }
            html += '</div>';
        }
        
        html += '</div>';
    }
    
    resultDiv.innerHTML = html;
}

function performOperation(operation) {
    matrixA = getMatrix('matrixA');
    
    matrixB = getMatrix('matrixB');
    
    try {
        let result;
        
        switch (operation) {
            case 'add':
                result = addMatrices(matrixA, matrixB);
                displayResult(result, 'Hasil Penjumlahan');
                break;
            case 'subtract':
                result = subtractMatrices(matrixA, matrixB);
                displayResult(result, 'Hasil Pengurangan');
                break;
            case 'multiply':
                result = multiplyMatrices(matrixA, matrixB);
                displayResult(result, 'Hasil Perkalian');
                break;
            case 'determinant':
                handleDeterminant();
                break;
            case 'transpose':
                handleTranspose();
                break;
            case 'inverse':
                handleInverse();
                break;
            default:
                throw new Error('Operasi tidak dikenal');
        }
    } catch (error) {
        document.getElementById('result').innerHTML = `<p class="error">Error: ${error.message}</p>`;
    }
}

function addMatrices(a, b) {
    if (a.length !== b.length || a[0].length !== b[0].length) {
        throw new Error('Ukuran matriks tidak sama untuk penjumlahan');
    }
    
    const result = [];
    for (let i = 0; i < a.length; i++) {
        const row = [];
        for (let j = 0; j < a[i].length; j++) {
            row.push(a[i][j] + b[i][j]);
        }
        result.push(row);
    }
    
    return result;
}

function subtractMatrices(a, b) {
    if (a.length !== b.length || a[0].length !== b[0].length) {
        throw new Error('Ukuran matriks tidak sama untuk pengurangan');
    }
    
    const result = [];
    for (let i = 0; i < a.length; i++) {
        const row = [];
        for (let j = 0; j < a[i].length; j++) {
            row.push(a[i][j] - b[i][j]);
        }
        result.push(row);
    }
    
    return result;
}

function multiplyMatrices(a, b) {
    if (a[0].length !== b.length) {
        throw new Error('Jumlah kolom matriks A harus sama dengan jumlah baris matriks B');
    }
    
    const result = [];
    for (let i = 0; i < a.length; i++) {
        const row = [];
        for (let j = 0; j < b[0].length; j++) {
            let sum = 0;
            for (let k = 0; k < a[0].length; k++) {
                sum += a[i][k] * b[k][j];
            }
            row.push(sum);
        }
        result.push(row);
    }
    
    return result;
}

function determinant(matrix) {
    if (matrix.length !== matrix[0].length) {
        throw new Error('Matriks harus persegi untuk menghitung determinan');
    }
    
    const n = matrix.length;
    
    if (n === 1) return matrix[0][0];
    if (n === 2) return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
    
    let det = 0;
    for (let i = 0; i < n; i++) {
        const subMatrix = [];
        for (let j = 1; j < n; j++) {
            const row = [];
            for (let k = 0; k < n; k++) {
                if (k !== i) row.push(matrix[j][k]);
            }
            subMatrix.push(row);
        }
        det += (i % 2 === 0 ? 1 : -1) * matrix[0][i] * determinant(subMatrix);
    }
    
    return det;
}

function transpose(matrix) {
    const result = [];
    for (let i = 0; i < matrix[0].length; i++) {
        const row = [];
        for (let j = 0; j < matrix.length; j++) {
            row.push(matrix[j][i]);
        }
        result.push(row);
    }
    return result;
}

function inverse(matrix) {
    if (matrix.length !== matrix[0].length) {
        throw new Error('Matriks harus persegi untuk menghitung invers');
    }
    
    const det = determinant(matrix);
    if (Math.abs(det) < 1e-10) {
        throw new Error('Matriks singular, tidak memiliki invers');
    }
    
    const n = matrix.length;
    
    if (n === 2) {
        return [
            [matrix[1][1] / det, -matrix[0][1] / det],
            [-matrix[1][0] / det, matrix[0][0] / det]
        ];
    }
    
    // For larger matrices, use adjugate method
    const adjugate = [];
    for (let i = 0; i < n; i++) {
        const row = [];
        for (let j = 0; j < n; j++) {
            const subMatrix = [];
            for (let k = 0; k < n; k++) {
                if (k === i) continue;
                const subRow = [];
                for (let l = 0; l < n; l++) {
                    if (l === j) continue;
                    subRow.push(matrix[k][l]);
                }
                subMatrix.push(subRow);
            }
            const sign = ((i + j) % 2 === 0) ? 1 : -1;
            row.push(sign * determinant(subMatrix) / det);
        }
        adjugate.push(row);
    }
    
    return transpose(adjugate);
}

function handleDeterminant() {
    const detA = determinant(matrixA);
    const detB = determinant(matrixB);
    
    let html = '<h4>Determinan</h4>';
    html += `<p class="success">Determinan Matriks A: ${detA.toFixed(2)}</p>`;
    html += `<p class="success">Determinan Matriks B: ${detB.toFixed(2)}</p>`;
    
    document.getElementById('result').innerHTML = html;
}

function handleTranspose() {
    const transA = transpose(matrixA);
    const transB = transpose(matrixB);
    
    let html = '<h4>Transpose</h4>';
    html += '<div style="display: flex; justify-content: space-around; flex-wrap: wrap; gap: 20px;">';
    
    html += '<div><h5>Transpose Matriks A</h5>';
    html += '<div class="result-matrix">';
    for (let i = 0; i < transA.length; i++) {
        html += '<div class="result-row">';
        for (let j = 0; j < transA[i].length; j++) {
            html += `<div class="result-cell">${transA[i][j].toFixed(2)}</div>`;
        }
        html += '</div>';
    }
    html += '</div></div>';
    
    html += '<div><h5>Transpose Matriks B</h5>';
    html += '<div class="result-matrix">';
    for (let i = 0; i < transB.length; i++) {
        html += '<div class="result-row">';
        for (let j = 0; j < transB[i].length; j++) {
            html += `<div class="result-cell">${transB[i][j].toFixed(2)}</div>`;
        }
        html += '</div>';
    }
    html += '</div></div>';
    
    html += '</div>';
    
    document.getElementById('result').innerHTML = html;
}

function handleInverse() {
    try {
        const invA = inverse(matrixA);
        const invB = inverse(matrixB);
        
        let html = '<h4>Invers</h4>';
        html += '<div style="display: flex; justify-content: space-around; flex-wrap: wrap; gap: 20px;">';
        
        html += '<div><h5>Invers Matriks A</h5>';
        html += '<div class="result-matrix">';
        for (let i = 0; i < invA.length; i++) {
            html += '<div class="result-row">';
            for (let j = 0; j < invA[i].length; j++) {
                html += `<div class="result-cell">${invA[i][j].toFixed(2)}</div>`;
            }
            html += '</div>';
        }
        html += '</div></div>';
        
        html += '<div><h5>Invers Matriks B</h5>';
        html += '<div class="result-matrix">';
        for (let i = 0; i < invB.length; i++) {
            html += '<div class="result-row">';
            for (let j = 0; j < invB[i].length; j++) {
                html += `<div class="result-cell">${invB[i][j].toFixed(2)}</div>`;
            }
            html += '</div>';
        }
        html += '</div></div>';
        
        html += '</div>';
        
        document.getElementById('result').innerHTML = html;
    } catch (error) {
        document.getElementById('result').innerHTML = `<p class="error">Error Invers: ${error.message}</p>`;
    }
}

// Initialize with default matrices
window.onload = function() {
    generateMatrices();
};
