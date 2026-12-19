# ExchangeRate By Ross

## Project Overview

ExchangeRate By Ross is a responsive currency converter web application 
The application main goal is to allows users to convert currencies using the latest available exchange rates provided by the Frankfurter API " which is not real bank rates as they lag behind". It also provides information about selected currencies and supports desktop, tablet and mobile devices.

##  THe Main Features of the application 

- Currency conversion using an external exchange rate API.
- Eight selectable currencies.
- Currency swap functionality.
- Quick selection of popular currency pairs.
- Dynamic currency information and country flags.
- Recent conversion history with individual and full deletion options.
- Light and dark mode with saved theme preferences.
- Responsive design for desktop, tablet and mobile devices.
- Input validation and error handling.

## Techiques Used for the creation of the application

- React
- JavaScript
- HTML5
- CSS3
- Node.js
- Express.js
- Vite
- Frankfurter API
- FlagCDN

## How to run the application 

Make sure Node.js and npm are installed on your computer.

Open the project folder in Visual Studio Code and run the following command to install the required dependencies:

```bash
npm install
```

## Running the Application after that in Development Mode

Open two terminals inside the project folder.

In the first terminal, start the backend server:

```bash
npm run server
```

In the second terminal, start the frontend:

```bash
npm run dev
```

Open the following address that is printed in your terminal

## Windows PowerShell Troubleshooting

If you are using Windows PowerShell and receive an error stating that running scripts is disabled on this system, use `npm.cmd` instead of `npm`.

To install the dependencies:

```powershell
npm.cmd install
```

In the first terminal, start the backend:

```powershell
npm.cmd run server
```

In the second terminal, start the frontend:

```powershell
npm.cmd run dev
```

Keep both terminals running and open the printer address in your browser 

Alternatively, you can use Command Prompt instead of PowerShell with the original npm commands.

No changes to Windows security settings are needed.



## Project Structure

- src/App.jsx - This is the Main application and conversion functionality.
- src/style.css - Here is the Website styling and responsive design.
- src/CurrencyInfo.jsx - These are the Reusable currency information components.
- src/currencies.js - Main Currency information and descriptions.
- src/main.jsx - This is the React application entry point.
- server/index.js - Main Express backend and API integration.
- vite.config.js - Vite configuration and development proxy.
- package.json - Project dependencies and commands.


## The Application Limitations

The application requires an internet connection to retrieve external exchange rates and country flags.

Exchange rates are reference rates and might be different from those offered by banks and financial institutions.

Conversion history is limited to the ten most recent conversions and is cleared when the page is refreshed.
