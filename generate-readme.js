const fs = require('fs');
const path = require('path');

const answers = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'answers.json'), 'utf8'));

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

const readmeContent = generateAnswers(answers);
const filePath = path.join(process.cwd(), 'README.md');
fs.writeFileSync(filePath, readmeContent);
console.log('README.md generated successfully!');
