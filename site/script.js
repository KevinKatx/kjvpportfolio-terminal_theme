const user = "user@linux"
let working_directory = "~/portfolio"


const prompt_Element = document.getElementById("prompt");
const inputline_Element = document.getElementById("input-line");
const prompthistory_Element = document.getElementById("prompt-history");
prompt_Element.textContent = `${user}:${working_directory}$ `;





//Command Maps and Registry
const projectsDict = {
	mobile_inventory: {
		id: "mobile_inventory",
        title: "KCO FoodStop (Mobile Inventory System with Chatbot Integration)",
        type: "Mobile Application",
        stack: ["Kotlin", "Jetpack Compose", "PHP", "MySQL"],
        desc: "Inventory and Order management Application with chatbot integration.",
        contribution: [
        	"Developing application screens using Kotlin, and Jetpack Compose",
        	"Working with SQLite, database handlers, and CRUD operations.",
        	"Implementing screen navigation using Navigation Compose.",
        	"Developing the analytics module and its data presentation.",
        	"Integrating the chatbot and managing its interactions through ViewModel."
        ],
        challANDsol: {
        	"Database Management":[
       			"Managing application data across multiple modules, including customers, products, orders, deliveries, and promotions, while maintaining consistent database operations.",
       			"Implementing a centralized SQLite database handler through DatabaseHelper to organize database operations and provide a common mechanism for accessing stored information."
       			],
       		
       		"UI and State Management":[
       			"Maintaining consistent UI behavior and displaying updated information when users interact with different application modules.",
       			"Utilizing Jetpack Compose and ViewModel to separate UI responsibilities from application logic and manage application state."	
       			],

       		"Application Navigation":[
       			"Organizing navigation between multiple application modules while maintaining a consistent user experience.",
       			"Implementing Navigation Compose to establish structured navigation between screens and centralize navigation management."
       			],

       		"AI Chatbot Integration":[
       			"Integrating an AI-powered chatbot into an existing Android application while allowing it to interact with business-related information.",
       			"Implementing a dedicated ChatViewModel to manage chatbot interactions and application state, providing a structured way to handle conversational functionality."
       			]
        },
        media: [
            "trimmed-Screenshot From 2026-11-16 19-24-20.png",
		    "trimmed-Screenshot From 2026-11-16 19-25-51-Picsart-BackgroundRemover.png",
		    "trimmed-Screenshot From 2026-11-16 19-24-04.png",
		    "trimmed-Screenshot From 2026-11-16 19-23-07.png",
		    "trimmed-Screenshot From 2026-11-16 19-24-50.png",
		    "trimmed-Screenshot From 2026-11-16 19-22-28.png",
		    "trimmed-Screenshot From 2026-11-16 19-23-27.png",
		    "trimmed-Screenshot From 2026-11-16 19-23-55.png",
		    "trimmed-Screenshot From 2026-11-16 19-19-56(1).png",
		    "trimmed-Firefly_RemoveBackground.png",
		    "trimmed-Screenshot From 2026-11-16 19-22-11.png",
		    "trimmed-Screenshot From 2026-11-16 19-20-46.png"

	  	],
        commandCall: "projects mobile_inventory",
        fulldetails: function() {
			const overview = "KCO FoodStop is an Android application designed to streamline food business operations " +
			"by providing a centralized platform for managing essential business activities. It aims to simplify the management of customers, " +
			"products, orders, deliveries, and promotions while providing business analytics to help monitor operations and support decision-making." + 
			"The application also incorporates a chatbot feature to provide users with an accessible way to retrieve information and insights from stored business data." 
			const keyFeats = {
				"Business Management(CRUD)": "Centralizes the management of daily food business operations, allowing administrators to manage customers, food products, orders, deliveries, and promotions.",
				"Business Analytics": "Provides an overview of business performance through organized data and analytics, helping administrators monitor operations, identify trends, and make informed business decisions.",
				"AI Chatbot": "Integrates an AI chatbot that allows users to ask questions about business operations and retrieve relevant information and insights from stored business data."
			};

        	const implementation = "	KCO FoodStop was developed as an Android application using Kotlin and Android Studio, with Jetpack Compose and Material "
        	+ "3 for its user interface. The application utilizes Navigation Compose to manage screen transitions and SQLite for local data storage, with database "
        	+ "operations handled through a DatabaseHelper implementation.\n<br>	The system integrates several management modules, including customer, product, order, "
        	+ "delivery, and promotion management, allowing administrators to handle essential food business operations within a centralized platform. It also "
        	+ "features a business analytics module that presents stored business information to help monitor operational performance and support decision-making.\n"
        	+ "<br>	Additionally, the application incorporates an AI-powered chatbot that provides conversational access to business information and analytics. Its "
        	+ "implementation utilizes a dedicated ChatViewModel to manage the chatbot's state and interactions within the application.";

       		
        	
        	let output = projDictOutput(this, this.id, overview, this.stack, this.challANDsol, this.contribution, this.media, keyFeats, implementation);
			
        
        	
        	return output;
        }
	},
	safe_drive: {
		id: "safe_drive",
		title: "SafeDrive (Driver Safety Application)",
		type: "Mobile Application",
		stack: ["HTML", "CSS", "Javascript", "Apache Cordova"],
		desc: "Application that uses computer vision to detect when the driver is drowsy and alerts them. Also hase other utilities such as speed limit alarm.",
		commandCall: "projects safe_drive",
		fulldetails: function() {
        	return "work-in-progress";
        }
	},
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
function projDictOutput(object, id, overview, stack, challANDsol, contribution, media, keyFeats, implementation){
		let output = `PROJECT INFORMATION\n`+
        				`${"=".repeat(100)}\n`;

       	output += `<br>PROJECT NAME\n` 
       		+ `   ${object.title}` + `\n` 
       		+ `<br>OVERVIEW\n`
       		+ `<span class = "project-overview">${overview}</span>\n<br>`
       		+ `PROJECT DETAILS\n` + `${"-".repeat(100)}\n`
       		+ `<span class = "project-overview">Type:`.padEnd(48) + `${object.type}\n`
       		+ `Status:`.padEnd(15) + `${object.status}\n`
       		+ `Development:`.padEnd(15) + `${object.development}\n`
       		+ `Date:`.padEnd(15) + `${object.development}</span>\n<br>`;

		output += `TECHNOLOGY STACK\n`
				+ `${"-".repeat(100)}\n`;

		output += `<span class = "project-overview">${techSort(stack)}</span>\n<br>`;
		output += `<br>KEY FEATURES\n`
				+ `${"-".repeat(100)}\n`
				+ `<span class = "project-overview">${featStack(keyFeats)}</span>\n<br>`;

		output += `IMPLEMENTATION\n`
				+ `${"-".repeat(100)}\n`;

		output +=`<span class = "project-overview">${implementation}</span>\n<br>`;

		output +=`CHALLENGES & SOLUTIONS\n`
			+ `${"-".repeat(100)}\n`
			+ `<span class = "project-overview">${challSoloutput(challANDsol)}</span>\n<br>`;

		output += `MY CONTRIBUTIONS\n`
				+ `${"-".repeat(100)}\n`
				+ `<span class = "project-overview">${contribsOutput(contribution)}</span>\n<br>`;

		output += `PROJECT MEDIA\n`
				+ `${"-".repeat(100)}\n`
				+`<div class = "media-cont">`
				+`${projectMediaoutput(media, id)}`
				+`</div><br>`;
       	
       	return output;
};


function projectMediaoutput(imageMedia, title){
	let output = "";
	let img = "";
	for (let i = 0; i < imageMedia.length; i++){
		img = `'${title}/${imageMedia[i]}'`;
		output += `<div id = "img${i}" class = "media-item">`
				+ `<img src="${title}/${imageMedia[i]}" alt = "Image Number ${i}" onclick = "openModal('modal', ${img})">`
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





const techSkills = {
	"Languages": ["Python", "Java", "C++", "Javascript", "PHP", "SQL", "Kotlin"],
	"Frameworks & Libraries": ["PyTorch", "Ultralytics YOLOv8", "Ultralytics YOLO11", "OpenCV", "Jetpack Compose"],
	"Web & Mobile Development": ["HTML", "CSS", "Android", "REST API Integration"],
	"Database": ["MySQL", "SQLite"],
	"Database Management Tools": ["phpMyAdmin"],
	"Development & Version Control": ["Git", "Github"],
	"Machine Learning & Computer Vision": ["CBAM Attention Modules", "Dataset Annotation & Augmentation", "Model Training & Evaluation (mAP, Precision, Recall)"],
	"Tools": ["Roboflow"]
}




const commands = {
	help(arg = "noargs") {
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
	about() {
		const interests = ['Software Engineering', 'Machine Learning & Computer Vision' ,'Linux Systems & Networking']; 
		const name = `Name:`.padEnd(15) + "Kenneth James V. Peralta\n";
		const role = `Role:`.padEnd(15) + "Software Developer\n";
		const location = `Location:`.padEnd(15) + "Philippines\n";
		const aboutMe = "<span class='project-description'>An aspiring software developer interensted in building practical applications" + 
						"and exploring the intersection of software development, machine learning, and infrastructure</span>\n";
		const status = "Available for Opportunities";

		let output = "\n";

		output += `USER INFORMATION\n${"-".repeat(40)}\n` + `${name}${role}${location}<br><br>`;
		output += `ABOUT ME\n${"-".repeat(40)}\n` + `${aboutMe}<br><br>`;
		output += `CURRENT INTERESTS\n${"-".repeat(40)}\n`;
		for(i = 0;i<interests.length; i++){
			console.log(i);
			output+=`> ${interests[i]}\n`;
			if (i === interests.length - 1){
				output+=`\n`;	
			};
		};
		output += `STATUS: ${status}\n<br>`;

		
		return output;
		
	},
	skills() {
		function arrayTOspan(array){
			let outputStr = "";
			for (i = 0; i<array.length;i++){
				outputStr+=`<span>${array[i]}</span>`;
			};
			console.log(outputStr);
			return outputStr;
		}
		const languages = ["Python", "C++", "JavaScript", "PHP", "SQL", "Kotlin"];
		const framwrksAndlibs = ["PyTorch", "OpenCV", "YOLO", "Dash", "Plotly", "Jetpack Compose"];
		const databases = ["MySQL","SQLite"]
		const toolsAndTech = ["Git", "Github", "Linux", "Roboflow", "Android Studio"];
		const interest = ["Computer Vision", "Machine Learning", "REST API Development", "Software Engineering"];
		langSkills = arrayTOspan(languages);
		frwrksSkills = arrayTOspan(framwrksAndlibs);
		dbaseSkills = arrayTOspan(databases);
		toolTechSkills = arrayTOspan(toolsAndTech);
		interestSkills = arrayTOspan(interest);
		
		let output = `\nTECHNICAL SKILLS\n${"=".repeat(40)}\n`

		output += `\nPROGRAMMING LANGUAGES\n`
		output += `<div class = "skillsGridCont">${langSkills}</div>\n`;
		output += `\nFRAMEWORKS AND LIBRARIES\n`
		output += `<div class = "skillsGridCont">${frwrksSkills}</div>\n`;
		output += `\nDATBASES\n`
		output += `<div class = "skillsGridCont">${dbaseSkills}</div>\n`;
		output += `\nTOOLS AND TECH\n`
		output += `<div class = "skillsGridCont">${toolTechSkills}</div>\n`;
		output += `\nAREAS OF INTEREST\n`
		output += `<div class = "skillsGridCont">${interestSkills}</div>\n`;
		return output;
	},
	projects(args = []) {
		if (args.length > 2){
			return 'Too Many Arguments. Use Command: "help --usage" for more details.'
		}
		let output = "";
		if (args.length === 1){
			return projectsDict[args[0]]['fulldetails']();
		};

		if (args[1] == "--media"){
			return `${project_name} media (WIP)`;	
		};

		if (args[1] == "--github"){
			return `${project_name} github (WIP)`
		}
		output = `PROJECT DIRECTORY\n${"=".repeat(40)}\n`;
		let i = 1;
		for (const [key] of Object.entries(projectsDict)){
			output+= `\n[${i}]${"-".repeat(40)}<div class="project-cont">`.padEnd(10) + '<span class = "color: ">' + projectsDict[key]["title"] + "\n";
			output+= `Type: `.padEnd(10) + projectsDict[key]["type"] + "\n";
			output+= `Stack: `.padEnd(10) + projectsDict[key]["stack"] + "\n";
			output+= `Description:\n<span class="project-description">`.padEnd(10) + projectsDict[key]["desc"] + "</span>\n";
			output+= `\nCommand: `.padEnd(10) + projectsDict[key]["commandCall"] + "</div>\n";
			i++;
		};
		return output;	
	},
	clear() {return "clear";}
};





//Terminal Append Functions
function terminalCall(user, working_directory, command_input , command_output){
	let span = document.createElement("span");
	let span2 = document.createElement("span");
	let span3 = document.createElement("span");
	if (command_output === "clear"){
		prompthistory_Element.innerHTML = "";
	} else if(command_output === ""){
		span.textContent = `${user}:${working_directory}$ `;
		span.classList.add("input-line");
		prompthistory_Element.appendChild(span);
		console.log(command_input);
		span2.innerHTML = `${command_input}\n`;
		span2.classList.add("command");
		prompthistory_Element.appendChild(span2);
	} else {
		span.textContent = `${user}:${working_directory}$ `;
		span.classList.add("input-line");
		prompthistory_Element.appendChild(span);
		span2.textContent = `${command_input}\n`;
		span2.classList.add("command");
		prompthistory_Element.appendChild(span2);
		span3.innerHTML = `${command_output}`;
		span3.classList.add("command-output");
		prompthistory_Element.appendChild(span3);
	}
}


function parser(input){
	if (input.trim() == ""){
		return ""
	}
	const command_trimmed = input.trim();
	const command_line = command_trimmed.split(/\s+/);
	const commandName = command_line[0];        
	const args = command_line.slice(1);
	
	if (!commands[commandName]) {
	        return `Command not found: "${commandName}". Type 'help' for a list of available commands.\n`;
	 }

	let command_output = "";

	if (args.length > 0 ){
		console.log(args[0]);
		command_output = commands[commandName](args);
		
	} else {
		command_output = commands[commandName]();
	};
	
	//Debugging code Placeholder
	console.log(`Command: ${command_line[0]}\nArguments: ${command_line.filter((_, index) => index !== 0)}`);
	console.log(command_output)
	return command_output;
	
}


const COC_toggle = document.getElementById("COC-input");
const COC_status = document.getElementById("COC-status");
COC_toggle.addEventListener('change', (event) => {
	if (event.target.checked){
		COC_status.textContent = "CLEAR ON COMMAND ENTRY: ON";
	} else {
		COC_status.textContent = "CLEAR ON COMMAND ENTRY: OFF";
	}	
});


document.addEventListener('keydown', (event) => {
	if (event.key === 'Enter') {
		event.preventDefault();
		console.log('Enter key was pressed!');
		if (COC_status.textContent === "CLEAR ON COMMAND ENTRY: ON") {
			command_output = parser("clear");
			terminalCall(user, working_directory, inputline_Element.textContent, command_output);
		};
		command_output = parser(inputline_Element.textContent);
		terminalCall(user, working_directory, inputline_Element.textContent, command_output);
		inputline_Element.textContent = "";

		
		// const terminal = document.getElementById('terminal');
		// terminal.scrollTop = terminal.scrollHeight;

		const cards = document.querySelectorAll('.media-item');
		const modal = document.querySelector('.modal');
		cards.forEach(function(card){
			card.addEventListener('click', function() {
				const img = card.querySelector('img');
				console.log('Clicked Source: ', img.src);
				console.log('Image Description: ', img.alt);
				
			    
				
			});
		});
		
	};

})

//Modal Functions

function openModal(modalID, img){
	let modal = document.getElementById(modalID);
	modal.style.display = "flex";
	modal.classList.add("show");
	modal.innerHTML = `<span class = "close" onclick = "closeModal('modal')">&times;</span><img src='${img}' class = "modal-content" >`;
}

function closeModal(modalID){
	let modal = document.getElementById(modalID);
	modal.classList.remove("show");
	modal.innerHTML = ``;
	modal.style.display = "none";
}





