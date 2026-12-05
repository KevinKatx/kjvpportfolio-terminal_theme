import {projDictOutput} from './projectRenderer.js';

export const user = "user@linux"
export let working_directory = "~/portfolio"


export const prompt_Element = document.getElementById("prompt");
export const inputline_Element = document.getElementById("input-line");
export const prompthistory_Element = document.getElementById("prompt-history");
prompt_Element.textContent = `${user}:${working_directory}$ `;


const COC_toggle = document.getElementById("COC-input");
export const COC_status = document.getElementById("COC-status");
COC_toggle.checked = false;
COC_toggle.addEventListener('change', (event) => {
	if (event.target.checked){
		COC_status.textContent = "CLEAR ON COMMAND ENTRY: ON";
	} else {
		COC_status.textContent = "CLEAR ON COMMAND ENTRY: OFF";
	}	
});





//Command Maps and Registry
export const projectsDict = {
	cybersecurity_evaluation: {
		id: "cybersecurity_evaluation",
		title: "Cybersecurity Evaluation Web App",
		type: "Web Application",
		stack: ["PHP", "HTML", "SQL"],
		desc: "Web Application designed to include interactive questionnaires and simulated cybersecurity environments to evaluate employee cybersecurity awareness.",
		commandCall: "projects cybersecurity_evaluation",
		fulldetails: function() {
        	return "work-in-progress";
        }
	}
};

//Functions used to produce detailed outputs for projects command

export const techSkills = {
	"Languages": ["Python", "Java", "C++", "Javascript", "PHP", "SQL", "Kotlin"],
	"Frameworks & Libraries": ["PyTorch", "Ultralytics YOLOv8", "Ultralytics YOLO11", "OpenCV", "Jetpack Compose", "ONNX Runtime"],
	"Web & Mobile Development": ["HTML", "CSS", "Android", "REST API Integration", "Apache Cordova"],
	"Database": ["MySQL", "SQLite"],
	"Database Management Tools": ["phpMyAdmin"],
	"Development & Version Control": ["Git", "Github"],
	"Machine Learning & Computer Vision": ["CBAM Attention Modules", "Dataset Annotation & Augmentation", "Model Training & Evaluation (mAP, Precision, Recall)"],
	"Tools": ["Roboflow"]
}




export const commands = {
	help(arg = "noargs") {
		if (Array.isArray(arg)){
			return "Too Many Arguments\n";
		}
		const helpDict = {
			about: "Display Personal Information",
			skills: "Displays technical skills and technologies",
			projects: "Lists completed projects",
			clear: "Clear the terminal screen",
			help: "Display this help message"
		};
		const dict_length = Object.keys(helpDict).length;
		const keys = Object.keys(helpDict);
		const values = Object.values(helpDict);
		let output = "KENNETH'S PORTFOLIO — COMMAND REFERENCE \nUsage:\n	command [arguments]\n\nAvailable Commands:\n";
		
		for(const [key, value] of Object.entries(helpDict)){
			output += `	${key}`.padEnd(10) + `--${value}`.padEnd(60) + "\n";
			if (key === 'help'){
				output += "\n";
			};
		};
		output += "Examples:\n  projects [project_name]\n  skills\n\nTip:\n  Use 'projects' to explore my development work.\n<br>";
		
		return output; 
	},
	about(arg = "noargs") {
		const interests = ['Software Engineering', 'Machine Learning & Computer Vision' ,'Linux Systems & Networking']; 
		const name = `Name:`.padEnd(15) + "Kenneth James V. Peralta\n";
		const role = `Role:`.padEnd(15) + "Software Developer\n";
		const location = `Location:`.padEnd(15) + "Philippines\n";
		const aboutMe = "<span class='project-description'>An aspiring software developer interensted in building practical applications" + 
						"and exploring the intersection of software development, machine learning, and infrastructure</span>\n";
		const status = "Available for Opportunities";
		const contacts = {"Contact No.":"+639471999915","Email":"kenjibossing@gmail.com"};

		let output = "\n";

		output += `USER INFORMATION\n${"-".repeat(40)}\n` + `${name}${role}${location}<br><br>`;
		output += `CONTACT INFORMATION\n${"-".repeat(40)}\n<span class = 'project-description'>`;
		for (const [key, value] of Object.entries(contacts)){
			output += `${key}`.padEnd(15) +`: ${value}\n`; 
		};
		output +=`</span>\n<br><br>`
		output += `ABOUT ME\n${"-".repeat(40)}\n` + `${aboutMe}<br><br>`;
		output += `CURRENT INTERESTS\n${"-".repeat(40)}\n`;
		for(let i = 0;i<interests.length; i++){
			console.log(i);
			output+=`> ${interests[i]}\n`;
			if (i === interests.length - 1){
				output+=`\n`;	
			};
		};
		output += `STATUS: ${status}\n<br>`;

		
		return output;
		
	},
	skills(arg = "noargs") {
		function arrayTOspan(array) {
		    let outputStr = "";
		
		    for (const item of array) {
		        outputStr += `<span>${item}</span>`;
		    }
		
		    return outputStr;
		}
		let output = `\nTECHNICAL SKILLS\n${"=".repeat(40)}\n`;

	    for (const [category, skills] of Object.entries(techSkills)) {
	        output += `\n${category.toUpperCase()}\n`;
	        output += `<div class="skillsGridCont">${arrayTOspan(skills)}</div>\n`;
	    }

	    return output;
	},
	async projects(args = []) {
	
		if (args.length > 1){
			return 'Too Many Arguments. Use Command: "help --usage" for more details.\n'
		}
		let output = "";
		if (args.length === 1){

			try{
				console.log(getData(args[0]));
				const projData = await getData(args[0]);
				let output = projDictOutput(
					projData, 
					projData.fulldetails.overview,
				    projData.fulldetails.keyFeats,
				    projData.fulldetails.implementation
				);
	
				return output;
			} catch(error){
				return `${error}\n Command Failed/Project Nonexistant.`
			}
			
			// return projectsDict[args[0]]['fulldetails']();
		};

		output = `PROJECT DIRECTORY\n${"=".repeat(40)}\n`;
		let i = 1;
		const newDict = await loadprojectJSONfiles();
		for (const [key, value] of Object.entries(newDict)){
			output+= `\n[${i}]${"-".repeat(40)}<div class="project-cont">`.padEnd(10) + '<span class = "color: ">' + newDict[key]["title"] + "\n";
			output+= `Type: `.padEnd(10) + newDict[key]["details"]["Type"] + "\n";
			output+= `Stack: `.padEnd(10) + newDict[key]["stack"] + "\n";
			output+= `Description:\n<span class="project-description">`.padEnd(10) + newDict[key]["desc"] + "</span>\n";
			output+= `\nCommand: `.padEnd(10) + newDict[key]["commandCall"] + "</div>\n";
			i++;
		};
		return output;	
	},
	clear() {return "clear";}
};


async function getData(proj){
	try{
		const response = await fetch(`./projects/${proj}.json`);
		const data = await response.json();
		return data[proj];
	}catch (error){
		console.error('Error loading JSON:', error);
	};
}

async function loadprojectJSONfiles() {
	const folderURL = './projects/';
	const listResponse = await (fetch(`${folderURL}index.json`));
	const fileNames = await listResponse.json();

	const newDict = {};

	for (const fileName of fileNames){
		const fileResponse = await fetch(`${folderURL}${fileName}.json`);
		const jsonData = await fileResponse.json();
		console.log(`Contents of ${fileName}:`, jsonData);

		newDict[fileName] = Object.values(jsonData)[0];
	}
	console.log(newDict);
	return newDict;
}




//Modal Functions
export function openModal(modalID, img){
	let modal = document.getElementById(modalID);
	modal.style.display = "flex";
	modal.classList.add("show");
	modal.innerHTML = `<span class = "close">&times;</span><img src='${img}' class = "modal-content" >`;
}

export function closeModal(modalID){
	let modal = document.getElementById(modalID);
	modal.classList.remove("show");
	modal.innerHTML = ``;
	modal.style.display = "none";
}





