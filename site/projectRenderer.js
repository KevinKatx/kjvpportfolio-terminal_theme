import { techSkills, openModal, closeModal } from './main.js';


export function projDictOutput(object, overview, keyFeats, implementation){
				
		let output = `PROJECT INFORMATION\n`+
        				`${"=".repeat(100)}\n`;

       	output += `<br>PROJECT NAME\n` 
       		+ `   ${object.title}` + `\n` 
       		+ `<br>OVERVIEW\n`
       		+ `<span class = "project-overview">${overview}</span>\n<br>`
       		+ `PROJECT DETAILS\n` + `${"-".repeat(100)}\n`
       		+ `<span class = "project-overview">`;
       for (const [key, value] of Object.entries(object.details)){
       		output += `${key}:`.padEnd(30) + `${value}\n`;
       };
       	output += `</span>\n<br>`;

		output += `TECHNOLOGY STACK\n`
				+ `${"-".repeat(100)}\n`;

		output += `<span class = "project-overview">${techSort(object.stack)}</span>\n<br>`;
		output += `<br>KEY FEATURES\n`
				+ `${"-".repeat(100)}\n`
				+ `<span class = "project-overview">${featStack(keyFeats)}</span>\n<br>`;

		output += `IMPLEMENTATION\n`
				+ `${"-".repeat(100)}\n`;

		output +=`<span class = "project-overview">${implementation}</span>\n<br>`;

		output +=`CHALLENGES & SOLUTIONS\n`
			+ `${"-".repeat(100)}\n`
			+ `<span class = "project-overview">${challSoloutput(object.challANDsol)}</span>\n<br>`;

		output += `MY CONTRIBUTIONS\n`
				+ `${"-".repeat(100)}\n`
				+ `<span class = "project-overview">${contribsOutput(object.contribution)}</span>\n<br>`;

		output += `PROJECT MEDIA\n`
				+ `${"-".repeat(100)}\n`
				+`<div class = "media-cont">`
				+`${projectMediaoutput(object.media, object.id)}`
				+`</div><br>`;

		output += `LINKS\n`
				+ `${"-".repeat(100)}\n<span class="project-overview">`;
		for (const [key, value] of Object.entries(object.links)){
			if(key == "Demo"){
				output += `${key}:`.padEnd(15) + `${value}\n`
						+ `<br><iframe width="560" height="315" src=${value} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
			} else {
				output += `${key}:`.padEnd(15) + `${value}\n`;
			}	
		};
		output += `</span>\n<br>`

		output += `${"=".repeat(100)}\nEND OF PROJECT INFORMATION\n<br>`
		
       	
       	return output;
};


function projectMediaoutput(imageMedia, title){
	let output = "";
	let img = "";
	for (let i = 0; i < imageMedia.length; i++){
		img = `'${title}/${imageMedia[i]}'`;
		output += `<div id = "img${i}" class = "media-item">`
				+ `<img src="images/${title}/${imageMedia[i]}" alt = "Image Number ${i}" data-image="images/${title}/${imageMedia[i]}">`
				+ `</div>\n`;
	};

	return output;
}

function contribsOutput(contribution){
	let output = "";
	for (let i = 0; i < contribution.length; i++){
		output += `- ${contribution[i]}\n`
	}

	return output;
}

function challSoloutput(challANDsol){
	let output = "";
	console.log(challANDsol);
	for (const [key, value] of Object.entries(challANDsol)){
		output += `<br>Challenge: ${key}\n	<span>${value[0]}</span>\n<br>`
				+ `Solution:\n	<span>${value[1]}</span>\n`; 
	}
	return output;
}

function techSort(stack){
	let techStackDict = {};
	for (let i = 0; i < stack.length; i++){
		for (const [key, value] of Object.entries(techSkills)){
			if(value.includes(stack[i])){;
				console.log(`${stack[i]} is added in ${key}`);
				(techStackDict[key] ??= []).push(stack[i]);
			} else {
				console.log(`${stack[i]}` + ` is not added in list ${key}`)
			};
		};
	};

	let output = "";

	for (const [key, value] of Object.entries(techStackDict)){
		const formattedValue = Array.isArray(value) ? value.join(', ') : value;
		output += `${key}:`.padEnd(30) + `${formattedValue}\n`;
	};
	
	return output; 
	
};

function featStack(keyFeats){
	let i = 1;
	let output = "";
	for (const [key, value] of Object.entries(keyFeats)){
		output += `<br>[${i}]  ${key}\n`;
		output += `    ${value}\n`;
		i++;
	};

	return output;
};

document.addEventListener('click', (event) => {
	if (event.target.matches('.media-item img')){
		const imagePath = event.target.dataset.image;
		openModal('modal', imagePath);
		console.log('Image Clicked!');
	} else if (event.target.matches('.close')){
		closeModal('modal');
	}
});


