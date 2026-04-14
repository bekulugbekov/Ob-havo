import {getArgs} from "./helpers/args.js";
import { getWeather, getIcon } from "./service/api.service.js";
import { printError, printSucces, printHelp, printWeather } from "./service/log.servise.js";
import { getKeyValue, saveKeyValue, TOKEN_DICTIONARY } from "./service/storage.service.js";

const saveToken = async (token) => {
  if (!token.length) {
    printError("Token does`nt exist");
    return;
  }
  try {
    await saveKeyValue(TOKEN_DICTIONARY.token, token);
    printSucces("Token was saved");
  } catch (error) {
    printError(error.message);
  }
};

const saveCity = async (city) => {
  if (!city.length) {
    printError("City does`nt exist");
    return;
  }
  try {
    await saveKeyValue(TOKEN_DICTIONARY.city, city);
    printSucces("City was saved");
  } catch (error) {
    printError(error.message);
  }
};

const getForcast = async () => {
  try {
    const city = process.env.CITY ?? (await getKeyValue(TOKEN_DICTIONARY.city))
    const response = await getWeather(city);
    printWeather(response, getIcon(response.weather[0].icon))
  } catch (error) {
    if (error?.response?.status == 404) {
      printError("City not found");
    } else if (error?.response?.status == 401) {
      printError("Invalid token");
    } else {
      printError(error.message);
    }
  }
};

const startCLI = () => {
  const args = getArgs(process.argv);

  if (args.h) {
    //hepl
    return printHelp();
  }
  if (args.s) {
    //city
    return saveCity(args.s);
  }
  if (args.t) {
    //tokens
    return saveToken(args.t);
  }
  getForcast();
};

startCLI();
