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
		return "Mobile Inventory System with ChatBot Integration";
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
			about: "This shows my personal information",
			skills: "Displays my skills and proficiency",
			projects: "Displays projects and systems used",
			clear: "Clears the terminal"
		};
		const dict_length = Object.keys(helpDict).length;
		const keys = Object.keys(helpDict);
		const values = Object.values(helpDict);
		let output = "Invalid Arguments";
		if (args === "noargs"){
			output = "available commands for use: \n";
			
			for(const [key, value] of Object.entries(helpDict)){
				output += `	${key}`.padEnd(10) + `--${value}`.padEnd(60) + "\n";
			};
		} else if (args === "-usage"){
			output = "[] --> optional   {} --> required\n\nUsage:"
			for(const[key, value] of Object.entries(commands_usage)){
				output += commands_usage[key]();	
			};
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
				output += `${key}`.padStart(10) + '\n';			
			}
			return output;
		}else{
			output = projects[project_name]();
			return output; 
		}
	}
};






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
		span2.textContent = `${command_input}\n`;
		span2.classList.add("command");
		prompthistory_Element.appendChild(span2);
	} else {
		span.textContent = `${user}:${working_directory}$ `;
		span.classList.add("input-line");
		prompthistory_Element.appendChild(span);
		span2.textContent = `${command_input}\n`;
		span2.classList.add("command");
		prompthistory_Element.appendChild(span2);
		span3.textContent = `${command_output}\n`;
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
	        return `Command not found: "${commandName}". Type 'help' for a list of available commands.`;
	 }

	let command_output = "";

	if (args.length > 0 ){
		command_output = commands[commandName](args[0]);
		console.log(args[0])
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






