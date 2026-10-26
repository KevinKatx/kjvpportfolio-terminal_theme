const user = "user@linux"
let working_directory = "~/portfolio"


const prompt_Element = document.getElementById("prompt");
const inputline_Element = document.getElementById("input-line");
const prompthistory_Element = document.getElementById("prompt-history");

prompt_Element.textContent = `${user}:${working_directory}$ `;

function terminalCall(user, working_directory, command_input , command_output){
	let span = document.createElement("span")
	let span2 = document.createElement("span")
	let span3 = document.createElement("span")
	if(command_output === ""){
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


function checkCommand(input){
	if(input == "/help"){
		return "Command Executed";
	} else if (input == "clear"){
		clearTerminal()
	} else if (input == ""){
		return "";
	} else {
		return `There is no command such as '${input}'\nType '/help' to see command list.`;
	}
}

document.addEventListener('keydown', (event) => {
	if (event.key === 'Enter') {
		event.preventDefault();
		console.log('Enter key was pressed!');
		command_output = checkCommand(inputline_Element.textContent);
		terminalCall(user, working_directory, inputline_Element.textContent, command_output);
		inputline_Element.textContent = "";

	}

})

function clearTerminal(){
	prompthistory_Element.replaceChildren();
}
