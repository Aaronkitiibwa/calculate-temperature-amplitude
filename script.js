// Remember, we're gonna use strict mode in all scripts now!
'use strict';

//CHALLENGE #1
//-we work for a company building a smart home thermometer. Our most recent task is this: "Given an array of temperatures of one day, calculate the temperature amplitude. Keep in mind that sometimes there might be a sensor error."
//-the temperature amplitude is the difference between the highest and lowest temperature of that day.
//-For example, if the array is [3, -2, -6, -1, 'error', 9, 13, 17, 15, 14, 9, 5], then the temperature amplitude is 17 - (-6) = 23.
//CHALLENGE #2
//-Write a function 'calcTempAmplitude' that receives an array of temperatures and returns the amplitude.
//-Don't forget to handle errors.

const temperatures = [3, -2, -6, -1, 'error', 9, 13, 17, 15, 14, 9, 5];
//- understanding the problem
//- what is temp amplitude? difference between highest and lowest temp
//- how to compute max and min temperatures?
//- what is a sensor error? and what to do?

//- breaking up into sub-problems
//- how to ignore errors?
//- find max value in temp array
//- find min value in temp array
//- subtract min from max (amplitude) and return it
const calcAmplitude = function (temps) {
    let max = temps[0];
    let min = temps[0];
for (let i = 0; i < temps.length; i++) {
    let curTemp = temps[i];
if(typeof curTemp !== 'number') continue;   

    if (curTemp > max) max = curTemp;
    if(curTemp < min) min = curTemp;
}   
    console.log(max, min);
    return max - min;
}
const amplitude = calcAmplitude(temperatures);
console.log(amplitude);

//CHALLENGE 
//-Write a function 'calcTempAmplitude' that receives an array of temperatures and returns the amplitude.
//-Don't forget to handle errors.

//Understand the problem
//-with 2 arrays, should we implement functionality twice? NO! Just merge two arrays

//-Breaking up into sub-problems
//-merge 2 arrays

const calcAmplitudeNew = function (t1, t2) {
    const temps = t1.concat(t2);
    let max = temps[0];
    let min = temps[0];
for (let i = 0; i < temps.length; i++) {
    let curTemp = temps[i];
if(typeof curTemp !== 'number') continue;   

    if (curTemp > max) max = curTemp;
    if(curTemp < min) min = curTemp;
}   
    console.log(max, min);
    return max - min;
}
const amplitudeNew = calcAmplitudeNew([2,3,4,5],[9,7,1,0] );
console.log(amplitude);