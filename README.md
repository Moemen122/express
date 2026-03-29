# Working Hours Web Application

A simple Express web application that's only accessible during working hours (Monday-Friday, 9 AM - 5 PM).

## Features

- Three pages: Home, Our Services, Contact Us
- Custom middleware to restrict access to working hours only
- Responsive navigation bar
- Styled with CSS
- EJS template engine

## Installation

```bash
npm install
```

## Running the Application

```bash
npm start
```

Visit `http://localhost:3000` in your browser.

## Project Structure

- `server.js` - Express server with working hours middleware
- `views/` - EJS templates for all pages
- `public/style.css` - CSS styling
- `package.json` - Project dependencies

## Working Hours

The application is accessible:

- Monday to Friday
- 9:00 AM to 5:00 PM

Outside these hours, visitors will see a "Currently Closed" page.
