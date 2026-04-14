import chalk from "chalk";
const printError = (error) => {
  console.log(chalk.bgRed('Error ') + error);
};

const printSucces = (message) => {
  console.log(chalk.bgGreen('Succes ') + message);
};

const printHelp = () => {
    console.log(
        `
        ${chalk.bgBlue('Help:')}
        -s [CITY] for changing City
        -h for help
        -t [API_KEY] for saving token
        `
    );
    
}

const printWeather = (response, icon) => {
  console.log(`
    ${chalk.bgYellowBright('WEATHER')} City weather ${response.name}
    ${icon} ${response.weather[0].description}
    Temperature: ${response.main.temp} (feels like: ${response.main.feels_like})
    Humidity: ${response.main.humidity}%
    Wind speed: ${response.wind.speed}
    `);
  
}

export { printError, printSucces, printHelp, printWeather };
