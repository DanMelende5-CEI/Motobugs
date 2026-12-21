/******************* POP UPs ****************************/

/* popup menu */
const  TRIGGER_MENU = document.getElementById('trigger-menu');
const POP_MENU = document.getElementById('popup-menu');
const CLOSE_POP = document.getElementById('close-menu');



TRIGGER_MENU.addEventListener('click', () => {
POP_MENU.classList.add('active')
});


CLOSE_POP.addEventListener('click', () => {
    POP_MENU.classList.remove('active')
});



/* Search box */
const  TRIGGER_SEARCH = document.getElementById('trigger-search');
const POP_SEARCH = document.getElementById('popup-search');
const CLOSE_SEARCH = document.getElementById('close-search');



TRIGGER_SEARCH.addEventListener('click', () => {
    console.log('Se activa')
POP_SEARCH.classList.add('active')
});


CLOSE_SEARCH.addEventListener('click', () => {
    POP_SEARCH.classList.remove('active')
});



/**/