import { links } from './links.js';

const wrapperElement = document.getElementById('links');

const linkHtml = links.map((linkObj) => `<li><a href="${linkObj.link}">${linkObj.text}</a></li>`);

wrapperElement.innerHTML = linkHtml.join('');
