/**
 * @author Miles Aube
 * @version 1.0.0
 * @date 2025-12-01
 * @fileoverview This program rounds several numbers to the required number of decimal places
 */

// variables
let n1: number = 8.5467;
let n2: number = 9.6383
let n3: number = 18.5146;
let n4: number = 125.496;

let n1Rounded: string;
let n2Rounded: string; 
let n3Rounded: string;
let n4Rounded: string;

// process
n1Rounded = n1.toFixed(3);
n2Rounded = n2.toFixed(5);
n3Rounded = n3.toFixed(1);
n4Rounded = n4.toFixed(1);

// output 
console.log("Rounded Values:");
console.log("8.5467 → " + n1Rounded);
console.log("9.6382 → " + n2Rounded);
console.log("18.5146 → " + n3Rounded);
console.log("125.496 → " + n4Rounded);