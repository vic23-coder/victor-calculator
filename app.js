console.log("Registration number:BD/2025/TC3/170")

import path from 'path';
console.log(`the basename of the current file is: ${path.basename (import.meta.url)}`)

import readline from 'readline';
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

import chalk from 'chalk';
import {add, subtract, multiply, divide} from './my-modules/calculator.js';

import {fname} from './my-modules/format.js';
rl.question("Enter your name: ", (name) => {
  console.log(`${fname(name)}!`);

 
  rl.question("Enter first number: ", (num1) => {
    rl.question("Enter second number: ", (num2) => {
      num1 = parseFloat(num1);
      num2 = parseFloat(num2);

      console.log(chalk.yellow(`Addition: ${add(num1, num2)}`));
      console.log(chalk.green(`Subtraction: ${subtract(num1, num2)}`));
      console.log(chalk.blue(`Multiplication: ${multiply(num1, num2)}`));
      console.log(chalk.red(`Division: ${divide(num1, num2)}`));

      rl.close();
    });
  });
});

