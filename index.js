const inquirer = require('inquirer');
const fs = require('fs');
const path = require('path');

const questions = [
  {
    type: 'input',
    name: 'projectTitle',
    message: 'What is the project title?',
    validate: (input) => input ? true : 'Project title is required'
  },
  {
    type: 'input',
    name: 'description',
    message: 'Provide a description of the project:',
    validate: (input) => input ? true : 'Description is required'
  },
  {
    type: 'input',
    name: 'installation',
    message: 'Provide installation instructions (optional):',
    default: ''
  },
  {
    type: 'input',
    name: 'usage',
    message: 'Provide usage information (optional):',
    default: ''
  },
  {
    type: 'input',
    name: 'license',
    message: 'Choose a license (optional):',
    default: 'MIT'
  },
  {
    type: 'input',
    name: 'contributing',
    message: 'Provide contributing guidelines (optional):',
    default: ''
  },
  {
    type: 'input',
    name: 'tests',
    message: 'Provide test instructions (optional):',
    default: ''
  },
  {
    type: 'input',
    name: 'questions',
    message: 'Provide questions/contact information (optional):',
    default: ''
  }
];

function generateAnswers(answers) {
  return `
# ${answers.projectTitle}

${answers.description}

## Table of Contents
- [Installation](#installation)
- [Usage](#usage)
- [License](#license)
- [Contributing](#contributing)
- [Tests](#tests)
- [Questions](#questions)

## Installation
${answers.installation || 'No installation instructions provided.'}

## Usage
${answers.usage || 'No usage information provided.'}

## License
${answers.license || 'No license specified.'}

## Contributing
${answers.contributing || 'No contributing guidelines provided.'}

## Tests
${answers.tests || 'No test instructions provided.'}

## Questions
${answers.questions || 'No questions/contact information provided.'}
`;
}

function init() {
  inquirer.prompt(questions).then(answers => {
    const readmeContent = generateAnswers(answers);
    const filePath = path.join(process.cwd(), 'README.md');
    fs.writeFileSync(filePath, readmeContent);
    console.log('README.md generated successfully!');
  });
}

module.exports = { init };
if (require.main === module) {
  init();
}