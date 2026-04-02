// 1
function describePerson(name:string, age?: number): void{
	console.log(`Name: ${name}, Age: ${age ?? "Not provided"}`)
}

describePerson("Eve")
describePerson("Frank", 28)


// 2
function calculatePrice(basePrice:number, discount:number=0.1){
	const discountAmount = basePrice * discount;
	const finalPrice = basePrice - discountAmount;

	return finalPrice;
}

console.log(calculatePrice(100));      
console.log(calculatePrice(100, 0.2));