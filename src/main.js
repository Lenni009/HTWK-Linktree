import { links, studiApps } from './links.js';

const linkWrapperElement = document.getElementById('links');
const appWrapperElement = document.getElementById('apps');

const generateLink = (linkObj) => `<li><a href="${linkObj.link}">${linkObj.text}</a></li>`;

const linkHtml = links.map(generateLink);
const appsHtml = studiApps.map(generateLink);

linkWrapperElement.innerHTML = linkHtml.join('');
appWrapperElement.innerHTML = appsHtml.join('');
