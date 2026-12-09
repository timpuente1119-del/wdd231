import {apiFetch, forecastFetch, displayResults, displayForecast} from './weather-api.mjs';

displayResults(await apiFetch());
displayForecast(await forecastFetch());