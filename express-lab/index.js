const express = require('express');
const app = express();
const PORT = 3000;

app.get('/greetings/:username', (req, res) => {
    const { username } = req.params;
    res.send(`Hello there, ${username}!`);
});

app.get('/roll/:number', (req, res) => {
    const { number } = parseInt(number);

    if (isNaN(max)) {
        return res.send('You must specify a number.');
    }

    const roll = Math.floor(Math.random() * (max + 1));
    res.send(`You rolled a ${roll}`);
});

const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];
  
  app.get('/collectibles/:index', (req, res) => {
    const { index } = req.params;
    const item = collectibles[index];
  
    if (!item) {
      return res.send("This item is not yet in stock. Check back soon!");
    }
  
    res.send(`So you want the ${item.name}? For $${item.price}, it can be yours!`);
  });

  app.get('/hello', (req, res) => {
    const { name, age } = req.query;
    res.send(`Hello there, ${name}! I hear you are ${age} years old!`);
  });

  const shoes = [
    { name: "Birkenstocks", price: 50, type: "sandal" },
    { name: "Air Jordans", price: 500, type: "sneaker" },
    { name: "Air Mahomeses", price: 501, type: "sneaker" },
    { name: "Utility Boots", price: 20, type: "boot" },
    { name: "Velcro Sandals", price: 15, type: "sandal" },
    { name: "Jet Boots", price: 1000, type: "boot" },
    { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];
  
  app.get('/shoes', (req, res) => {
    let filteredShoes = shoes;
    const { 'min-price': minPrice, 'max-price': maxPrice, type } = req.query;
  
    if (minPrice) {
      filteredShoes = filteredShoes.filter(shoe => shoe.price >= parseFloat(minPrice));
    }
    if (maxPrice) {
      filteredShoes = filteredShoes.filter(shoe => shoe.price <= parseFloat(maxPrice));
    }
    if (type) {
      filteredShoes = filteredShoes.filter(shoe => shoe.type === type);
    }
  
    res.json(filteredShoes);
  });

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

  app.get('/', (req, res) => {
    res.send('Welcome to the Express Lab! Try visiting /greetings/YourName or /roll/6');
  });