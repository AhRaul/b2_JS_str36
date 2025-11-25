//Расширение обьектного литерала
//Реструктуризация
//Добавление внешних переменных в объект
/**
const name = "Tallac";
const elevation = 9738;

const funHike = { name, elevation };

console.log(funHike); //[{name: "Tallac", elevation: 9738}
**/
//-----
//Реструктуризация метода в объект
/**
const name = "Tallac";
const elevation = 9738;
const print = function() {
	console.log(`Mt. ${this.name} is ${this.elevation} feel tall`);
};

const funHike = { name, elevation, print };

funHike.print(); //Mt. Tallac is 9738 feet tall
**/
//-----
//Слово function больше не обязательно использовать 
//в определении методов объекта.
//Старый синтаксис
/**
var skier = {
	name: name,
	sound: sound,
	powderYell: function() {
		var yell = this.sound.toUpperCase();
		console.log(`${yell} ${yell} ${yell}!!!`);
	},
	speed: function(mph) {
		this.speed = mph;
		console.log("speed:", mph);
	}
};
**/
//Новый синтаксис
const skier = {
	name,
	sound,
	powderYell() {
		let yell = this.sound.toUpperCase();
		console.log(`${yell} ${yell} ${yell}!!!`);
	},
	speed(mph) {
		this.speed = mph;
		console.log("speed:", mph);
	}
};