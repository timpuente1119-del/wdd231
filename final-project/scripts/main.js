import {apiFetch, forecastFetch, displayResults, displayForecast} from './weather-api.mjs';
import {getTLevels, displayHomeLevels} from './tourny-info.mjs';

// home page
displayResults(await apiFetch());
displayForecast(await forecastFetch());

displayHomeLevels(await getTLevels());


