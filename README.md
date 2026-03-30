Phone Hunting API

A Front-End project where the user can search for specific phone models from the following companies: Samsung, Apple and Oppo.
I used a main, intuitive HTML/CSS interface for users, and for JavaScript, two files were used: "plist.js" and "main.js".

"p.list":
This JavaScript file allocates every phone model from all the brands and acts as a database. a constant named "phoneData" was used to create an array of phones objects,
each phone has five attributes named "brand" (shows the phone's brand), "phone_name" (the phone's name), "slug" (identifying web address part), "image" (displays the phone image),
and "info" (all of the specific phone's relevant data).

"main.js"
This JavaScript file contains 5 constants:
"searchInput" = Gets the HTML ID of the search bar.
"searchBtn" = Gets the HTML ID of the search button.
"showAllBtn" = Gets the HTML ID of the show all/show less button.
"resultsContainer" = Gets the HTML ID of the results that are searched (phone cards are displayed depending of the input)
"loader" = gets the loader div user to display the loading animation on the screen when the input is clicked.

6 Javscript functions were used:

- "showLoader" = turns the "loading" animation active and displays it on the screen.

- "hideLoader" = removes the "loading animation from the screen.

- "displayPhones" = Alters the results HTML div based on the recognition of the phone attribute used in the search bar, it modifies it with the accurate results or displays
an error message if the words used do not correspond to any phone in the database. The phones are displayed in a phone card grid, with their image, name, brand and a
"show details" button.

- "loadInitialPhones" = function responsible for displaying a constant that displays 6 phones + the show all button.

- "searchPhone" = function that activates the loading animation using the "showloader" function, assimilates a constant named "filtered" to all the results of the query searched in the input bar
+ to lower case, then activates the previous function "displayPhones" inside this function with constant "filtered" as its parameter, the deactivates the animation using the "hideLoader" function.

- "showDetails" = function that uses the phone data as a parameter to create and display a modal containing the specific phone's relevant details once the "show details"
button is clicked on, an event listener of "click" is added, it used HTML button "close-btn" (the red button in the lower part of the modal) as a parameter that triggers
the event, removing the modal as an active element.

Event listeners were also used for the search bar and search button.

the "searchBtn" event listener is triggered by the click of the button and searches for the phones in the query using the "searchPhone" function.

in order to make the query more professional and expansive for the user, an event listener of the keypress type for the keyboard key "Enter" has also been added, once used
it triggers the function "searchPhones" as well.

Coded by:
- João Pedro Pereira Requejo

Languages used:
- HTML, CSS, JavaScript

