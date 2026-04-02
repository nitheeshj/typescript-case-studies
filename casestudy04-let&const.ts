//Declare a variable score with let and assign it a number.
let score = 223;


/*Inside a block (e.g., an if statement), 
declare another score variable with a different value and print it.*/
if (true){
	let score = 400;
	console.log(score);	//400
}

console.log(score);	//223

//Declare a constant COUNTRY and assign it your favorite country.
const COUNTRY = "Finland";


//Try to change the value of COUNTRY and observe what happeNS?
/*COUNTRY = "Israel";

	When I run this, it is showing the error:
	casestudy04-let&const.ts:19:1 - error TS2588: Cannot assign to 'COUNTRY' because it is a constant.

19 COUNTRY = "Israel";
~~~~~~~
*/


//Try to re-declare score in the same block and see the result.
if (true){
	let score = 400;
	console.log(score); 	//400
	score =154;
	console.log(score);		//154
}