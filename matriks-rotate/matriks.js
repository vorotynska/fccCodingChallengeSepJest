//matriks.js

function rotate(matrix) {

    return matrix.reverse();
}

console.log(rotate([
    [1, 2],
    [3, 4]
])) // should return [[3, 1], [4, 2]]

// index.js

function rotateMatrix(matrix) {
    const n = matrix.length;
    const m = matrix[0].length;
    const rotated = [];

    for (let col = 0; col < m; col++) {
        const newRow = [];
        for (let row = n - 1; row >= 0; row--) {
            newRow.push(matrix[row][col]);
        }
        rotated.push(newRow);
    }

    return rotated;
}

// Пример использования:
const input = [
    [1, 2],
    [3, 4]
];

const result = rotateMatrix(input);
console.log(result); // [[3, 1], [4, 2]]

// index.js

/**
 * Функция для поворота матрицы на 90 градусов по часовой стрелке
 * @param {number[][]} matrix - исходная матрица
 * @returns {number[][]} - повернутая матрица
 */
function rotateMatrix1(matrix) {
    const n = matrix.length;
    const result = Array.from({
        length: n
    }, () => Array(n).fill(0));

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            result[j][n - 1 - i] = matrix[i][j];
        }
    }

    return result;
}

// Пример использования
const matrix = [
    [1, 2],
    [3, 4]
];

const rotated = rotateMatrix1(matrix);
console.log(rotated); // [[3, 1], [4, 2]]