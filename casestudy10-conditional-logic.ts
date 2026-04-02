// 1
function checkSign(num: number): void{
	if (num > 0){
		console.log(`${num} is a positive number`)
	}
	else{
		console.log(`${num} is a negative number`)
	}
}

checkSign(22)
checkSign(-10)


// 2 
function evenOrOdd(num: number): void{
	if (num % 2 == 0){
		console.log(`${num} is an even number`)
	}
	else{
		console.log(`${num} is an odd number`)
	}
}

evenOrOdd(4)
evenOrOdd(23)


// 3
function getGrade(score: number): string{
	if (score >= 90){
		return 'A';
	}
	else if(score >= 80){
		return 'B';
	}
	else if (score >= 70){
		return 'C';
	}
	else if (score >= 60){
		return 'D';
	}
	else{
		return 'F';
	}
	
}

console.log(`Grade is ${getGrade(20)}`)


// 4
function provideFeedback(grade: string): void{

	switch(grade){
		case 'A':
			console.log('Feedback: Yayy, you did it!!');
			break;
		case 'B':
			console.log('Feedback: You got it, make it next time!!');
			break;
		case 'C':
			console.log('Feedback: Good, Try to give more effort!');
			break;
		case 'D':
			console.log('Feedback: You can do better actually!!');
			break;
		case 'E':
			console.log('Feedback: Never give up, until you make it to the best!!');
			break;
		case 'F':
			console.log('Feedback: If you are finding hard in anything.I am always there for you. Do not hesitate!!');
			break;
		default:
			console.log(`You entered ${grade}.Please enter a valid grade!`)

	}

}


provideFeedback('F')
provideFeedback('X')























