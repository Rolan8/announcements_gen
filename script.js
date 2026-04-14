
let output = document.querySelector('#output');

let textareas;

//https://docs.google.com/spreadsheets/d/1p7c5OC65qexuJP5rMuVLH3s2U4vw49Odp1AAvJxG4hc/edit?gid=0#gid=0
//https://docs.google.com/spreadsheets/d/1p7c5OC65qexuJP5rMuVLH3s2U4vw49Odp1AAvJxG4hc/edit?gid=7550691#gid=7550691
//https://docs.google.com/spreadsheets/d/1p7c5OC65qexuJP5rMuVLH3s2U4vw49Odp1AAvJxG4hc/edit?gid=781426813#gid=781426813
//Субботы СПО Суббота СПО
//Университетские субботы Университетская суббота
//Суббота для детей с ОВЗ
//очередная «Суббота СПО»

document.querySelector('#button').onclick = ()=>{

	let typesut = document.querySelector('#typeofstd').value

	let dateofsut = document.querySelector('#pickdate').value.split('-').reverse().join('.')

	let textoftype;

	if (typesut == 'Суббота СПО') {
		textoftype = ['Субботы СПО', 'Суббота СПО', 'https://docs.google.com/spreadsheets/d/1p7c5OC65qexuJP5rMuVLH3s2U4vw49Odp1AAvJxG4hc/edit?gid=0#gid=0' ]
	}
	else if (typesut == 'Университетская суббота') {
		textoftype = ['Университетские субботы', 'Университетская суббота', 'https://docs.google.com/spreadsheets/d/1p7c5OC65qexuJP5rMuVLH3s2U4vw49Odp1AAvJxG4hc/edit?gid=7550691#gid=7550691']
	}
	else if (typesut == 'Суббота для детей с ОВЗ') {
		textoftype = ['Субботы для детей с ОВЗ', 'Суббота для детей с ОВЗ', 'https://docs.google.com/spreadsheets/d/1p7c5OC65qexuJP5rMuVLH3s2U4vw49Odp1AAvJxG4hc/edit?gid=781426813#gid=781426813']
	}

	else if (typesut == 'День открытых дверей') {
		textoftype = ['День открытых дверей', 'День открытых дверей', 'https://docs.google.com/spreadsheets/d/1p7c5OC65qexuJP5rMuVLH3s2U4vw49Odp1AAvJxG4hc/edit?gid=0#gid=0']
	}


	textareas = document.getElementsByTagName('textarea');
	output.innerHTML = `
		«${textoftype[0]}» в РСО-Алания
		<br><br>
		В эту субботу, ${dateofsut}, в РСО-Алания пройдет очередная «${textoftype[1]}». 
		<br><br>
		Ссылка на таблицу с мероприятиями:
		${textoftype[2]}
		<br><br><br>
		Делимся с вами расписанием! <br><br>`;

		let spos = textareas[0].value.split(`\n`);

		let courses = textareas[1].value.split(`\n`);

		let time = textareas[2].value.split(`\n`);

		let allowed = textareas[3].value.split(`\n`)

		let maxSize = textareas[4].value.split(`\n`)

		let text = 'Максимальное количество участников: '

		for(let i = 0; i<spos.length; i++){

			// if (allowed[i].slice(-6)!= 'классы') {allowed[i]+= ' классы'}

			allowed[i]+= ' классы'

			if (!Number(maxSize[i])) {text = ''}
				// ${time[i]} 
			output.innerHTML += `
				⏳13:00 <br>
				🏫${spos[i]} <br>
				${courses[i]}. <br>
				Участвовать могут: «${allowed[i]}».<br>
				${text}${maxSize[i]}.<br><br>
			`
			text = 'Максимальное количество участников: '
		}

}




// for(let i = 1; i<spos.length-1; i++){

// 	if (Number(allowed[i])) {allowed[i]+= ' классы'}

// 	output.innerHTML += `
// 		⏳${time[i]} <br>
// 		🏫${spos[i]} <br>
// 		${courses[i]}. <br>
// 		Участвовать могут: «${allowed[i]}».<br>
// 		Максимальное количество участников: ${maxSize[i]}.<br><br>
// 	`
// }
