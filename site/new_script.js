const user = "user@linux"
let working_directory = "~/portfolio"


const prompt_Element = document.getElementById("prompt");
const inputline_Element = document.getElementById("input-line");
const prompthistory_Element = document.getElementById("prompt-history");
prompt_Element.textContent = `${user}:${working_directory}$ `;





//Command Maps and Registry

const commands_usage = {
	projects(){
		return `\n--  projects [project name]\n`;
	},
	 skills(){
	 	return`\n--  skills [skill name]\n`;
	 }
}


const projects = {
	Mobile_Inventory_System: function(){
		const title = "Mobile Inventory System with Chatbot Integration";
		let description = `Mobile app for monitoring orders and deliveries, with an integrated chatbot (OpenAI API) that answers questions and surfaces insights from stored analytics data ashaskjhak bkafhaks fhkasjfh kajfh akjh kshafkjs .`;
		let desc_span = `${title}\n<br>	<span class = "project-description">${description}</span>`
		return desc_span;
	},
	Driver_Safety_Mobile_Application: function(){
		return "Driver Safety Mobile Application";
	},
	Cybersecurity_Evaluation_Web_Application: function(){
		return "Cybersecurtiy Evaluation Web Application";
	}
};

const commands = {
	help(args = "noargs") {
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
		let output = "Invalid Arguments";
		if (args === "noargs"){
			output = "KENNETH'S PORTFOLIO — COMMAND REFERENCE \nUsage:\n	command [arguments]\n\nAvailable Commands:\n";
			
			for(const [key, value] of Object.entries(helpDict)){
				output += `	${key}`.padEnd(10) + `--${value}`.padEnd(60) + "\n";
			};
			output += "Examples:\n  projects\n  skills\n  help -usage\n\nTip:\n  Use 'projects' to explore my development work.\n";
		} else if (args === "-usage"){
			output = "[] --> optional   {} --> required\n\nUsage:"
			for(const[key, value] of Object.entries(commands_usage)){
				output += commands_usage[key]();	
			};
		} else {
			output = "Invalid arguments.\n"
		}
		return output; 
	},
	about() {return "about command executed";},
	skills() {return "skills command executed";},
	clear() {return "clear";},
	projects(project_name = "noname") {
		let output = "";
		const keys = Object.keys(projects);
		if (project_name == "noname"){
			for(const [key, value] of Object.entries(projects)){
				let key_spaced = key.replaceAll("_"," ") 
				output += `${key_spaced}`.padStart(10) + '\n';			
			}
			return output;
		}else{
			output = projects[project_name]();
			return output; 
		}
	}
};

//Terminal Append Functions
function terminalCall(user, working_directory, command_input , command_output){
	let span = document.createElement("span")
	let span2 = document.createElement("span")
	let span3 = document.createElement("span")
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

	if (args.length == 1 ){
		command_output = commands[commandName](args[0]);
		console.log(args[0])
	// } else if (args.length > 1) {
	// 	command_output = `Too many arguments for command: ${commandName}.`	
	} else if (commandName === "projects" && args.length > 1){
		let projName = "";
		for(i = 0;i < args.length;i++){
			if(i === args.length - 1 ){
				projName += args[i]
			} else {
				projName += args[i] + "_";
			}	
		};
		command_output = commands[commandName](projName);
	} else {
		command_output = commands[commandName]();
	}
	
	//Debugging code Placeholder
	console.log(`Command: ${command_line[0]}\nArguments: ${command_line.filter((_, index) => index !== 0)}`);
	console.log(command_output)
	return command_output;
	
}

document.addEventListener('keydown', (event) => {
	if (event.key === 'Enter') {
		event.preventDefault();
		console.log('Enter key was pressed!');
		command_output = parser(inputline_Element.textContent);
		terminalCall(user, working_directory, inputline_Element.textContent, command_output);
		inputline_Element.textContent = "";
		
	}

})







