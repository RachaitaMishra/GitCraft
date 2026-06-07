const templates = {

student: (data) => `

# Hi, I'm ${data.name}

🎓 Student

## About Me

${data.bio}

## Skills

${data.skills}

## Connect

GitHub: https://github.com/${data.github}
LinkedIn: ${data.linkedin}
`,

researcher: (data) => `

# ${data.name}

🔬 Researcher

## Research Interests

${data.bio}

## Technical Skills

${data.skills}

## Contact

GitHub: https://github.com/${data.github}
LinkedIn: ${data.linkedin}
`,

developer: (data) => `

# Hi 👋 I'm ${data.name}

💻 ${data.role}

## About Me

${data.bio}

## Tech Stack

${data.skills}

## Socials

GitHub: https://github.com/${data.github}
LinkedIn: ${data.linkedin}
`,

bioinformatician: (data) => `

# ${data.name}

🧬 Bioinformatician

## Research Focus

${data.bio}

## Tools & Skills

${data.skills}

## Connect

GitHub: https://github.com/${data.github}
LinkedIn: ${data.linkedin}
`
};
