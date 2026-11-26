import * as main from './main.js'


function terminalCall(user, working_directory, command_input , command_output){
	let span = document.createElement("span");
	let span2 = document.createElement("span");
	let span3 = document.createElement("span");
	if (command_output === "clear"){
		main.prompthistory_Element.innerHTML = "";
	} else if(command_output === ""){
		span.textContent = `${user}:${working_directory}$ `;
		span.classList.add("input-line");
		main.prompthistory_Element.appendChild(span);
		console.log(command_input);
		span2.innerHTML = `${command_input}\n`;
		span2.classList.add("command");
		main.prompthistory_Element.appendChild(span2);
	} else {
		span.textContent = `${user}:${working_directory}$ `;
		span.classList.add("input-line");
		main.prompthistory_Element.appendChild(span);
		span2.textContent = `${command_input}\n`;
		span2.classList.add("command");
		main.prompthistory_Element.appendChild(span2);
		span3.innerHTML = `${command_output}`;
		span3.classList.add("command-output");
		main.prompthistory_Element.appendChild(span3);
	}
}


async function parser(input){
	if (input.trim() == ""){
		return ""
	}
	const command_trimmed = input.trim();
	const command_line = command_trimmed.split(/\s+/);
	const commandName = command_line[0];        
	const args = command_line.slice(1);

	const commands = main.commands;
	
	if (!commands[commandName]) {
	        return `Command not found: "${commandName}". Type 'help' for a list of available commands.\n`;
	 }

	let command_output = "";

	if (args.length > 0 ){
	
		try {
			command_output = await commands[commandName](args);
		} catch (error) {
			command_output = `Error:${error}\nInvalid Arguments / Command Takes no arguments.\n`
		}
		
	} else {
		command_output = commands[commandName]();
	};
	
	//Debugging code Placeholder
	// console.log(`Command: ${command_line[0]}\nArguments: ${command_line.filter((_, index) => index !== 0)}`);
	return command_output;
	
}




document.addEventListener('keydown', async (event) => {
	if (event.key === 'Enter') {
		let command_output = "";
		event.preventDefault();
		console.log('Enter key was pressed!');
		if (main.COC_status.textContent === "CLEAR ON COMMAND ENTRY: ON") {
			command_output = await parser("clear");
			terminalCall(main.user, main.working_directory, main.inputline_Element.textContent, command_output);
		};
		
		command_output = await parser(main.inputline_Element.textContent);
		terminalCall(main.user, main.working_directory, main.inputline_Element.textContent, command_output);
		main.inputline_Element.textContent = "";

		
		const terminal = document.getElementById('terminal');
		terminal.scrollTop = terminal.scrollHeight;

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
