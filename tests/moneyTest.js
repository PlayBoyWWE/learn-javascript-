import {formatCurrency} from '../scripts/utils/money.js';

console.log('Test suite: formatCurency')

console.log('converts cents into $')
if (formatCurrency(2095) === '20.95') {
    console.log('passed');
}else {
    console.log('failed');
}


console.log("Test No to confirm if it's 0")
if(formatCurrency(0) === '0.00') {
    console.log('passed');
} else {
    console.log('failed')
}

console.log('rounds up to the nearest cent')
if (formatCurrency(2000.5) === '20.01') {
    console.log('passed');
} else {
    console.log('failed');
}