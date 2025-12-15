# Crypto Conversion App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).  
It implements a **currency conversion workflow** with recipient details using React.js and Chakra UI.

---


## Getting Started

To get a local copy of the project up and running, follow these steps:

### 1. Clone the repository

git clone https://github.com/Demi-la/novascrust-frontend-assessment
cd novascrust-frontend-assessment

### Install dependencies
npm install
# or
yarn install

### Run the development server
npm start
# or
yarn start
____

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.  
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.  

The page will reload if you make edits.  
You will also see any lint errors in the console.

---

## Project Features

- Two main screens implemented: **Conversion Tab** and **Recipient Details**  
- Reusable components: `InputWithSelect`, `SelectInput`, `CustomButton`, `InputWithSelect`  
- Form validation with error messages for required fields  
- Responsive design (mobile + desktop)  
- Mock data for currency pairs and wallet options

---

## Usage

1. On the **Conversion Tab**:  
   - Enter the amount to pay  
   - Select a currency pair  
   - Select "Pay from" and "Pay to" wallets  
   - Click **Convert now** to navigate to recipient details

2. On the **Recipient Details** page:  
   - Enter bank information, account number, and account name  
   - Click **Next** to simulate sending payment

> All data is mock; no backend integration is required.

---
