# CHALLENGE #1
-we work for a company building a smart home thermometer. Our most recent task is this: "Given an array of temperatures of one day, calculate the temperature amplitude. Keep in mind that sometimes there might be a sensor error."
-the temperature amplitude is the difference between the highest and lowest temperature of that day.
-For example, if the array is [3, -2, -6, -1, 'error', 9, 13, 17, 15, 14, 9, 5], then the temperature amplitude is 17 - (-6) = 23.

# CHALLENGE #2
-Write a function 'calcTempAmplitude' that receives an array of temperatures and returns the amplitude.
-Don't forget to handle errors.

- const temperatures = [3, -2, -6, -1, 'error', 9, 13, 17, 15, 14, 9, 5];
 - understanding the problem
- what is temp amplitude? difference between highest and lowest temp
- how to compute max and min temperatures?
- what is a sensor error? and what to do?

- breaking up into sub-problems
- how to ignore errors?
- find max value in temp array
- find min value in temp array
- subtract min from max (amplitude) and return it
