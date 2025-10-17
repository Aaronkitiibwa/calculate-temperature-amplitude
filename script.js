'use strict';

const data1 = [17, 21, 23];
const printForecast = function (arr) {
    let result = '';
    for(let i=0; i < arr.length; i++) {
        result += `... ${arr[i]}ºC in ${i + 1} days `;
    }
    result += '...';
    console.log(result);
}
printForecast(data1);
const data2 = [12, 5, -5, 0, 4];
printForecast(data2);   



