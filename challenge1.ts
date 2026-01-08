 /*
 * The function is expected to return an INTEGER.
 * The function accepts INTEGER_ARRAY responseTimes as parameter.
 */

function countResponseTimeRegressions(responseTimes: number[]): number {
    const len: number = responseTimes.length;
    if (len <= 1) return 0; // empty or 1 lentgh arrays
    let count: number = 0;
    for(let index=1; index < responseTimes.length; index++ ){
            const subArray = responseTimes.slice(0, index);
            console.log(subArray);
            const average = subArray.reduce((sum, current) => sum + current, 0) / subArray.length; 
            responseTimes[index] > average ? count++ : '';  
            console.log(responseTimes[index] + '-' + average + '-' + count + '\n'); 
    }
    return count;
}


    const result: number = countResponseTimeRegressions( [50, 100, 75, 200, 250]);

    console.log(result + '-> main\n');


/*

Given an array of positive integers, return the number of elements that are strictly greater than the average of all previous elements. Skip the first element.

Example

Input

responseTimes = [100, 200, 150,300]
Output

2
Explanation

- Day 0: 100 (no previous days, skip) 
- Day 1: 200 > average(100) = 100 → count = 1 
- Day 2: 150 vs average(100, 200) = 150 → not greater → count = 1 
- Day 3: 300 > average(100, 200, 150) = 150 → count = 2 Return 2. 
    
*/