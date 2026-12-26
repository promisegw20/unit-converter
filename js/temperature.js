import { setupConverter } from "./setupConverter.js";
import { temperatureUnits } from "./units.js";
import { convertTemperature } from "./converter.js";

setupConverter(temperatureUnits, convertTemperature)