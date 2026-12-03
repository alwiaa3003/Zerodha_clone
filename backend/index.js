require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require('body-parser');
const cors = require('cors');

const {HoldingsModel}=require('./models/HoldingsModel');
const { PositionsModel } = require("./models/PositionsModel");
const { OrdersModel } = require("./models/OrdersModel");
const { holdings, positions } = require("./seedData");


const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get('/allHoldings', async(req,res) => {
    let allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
});

app.get('/allPositions', async(req,res) => {
    let allPositions = await PositionsModel.find({});
    res.json(allPositions);
});

app.post("/newOrder", async(req,res) => {
    let newOrder = new OrdersModel({
        name:req.body.name,
        qty:req.body.qty,
        price:req.body.price,
        mode:req.body.mode,
    });
    await newOrder.save();

    res.send("Order Saved");
})

async function seedIfEmpty() {
    if ((await HoldingsModel.countDocuments()) === 0) await HoldingsModel.insertMany(holdings);
    if ((await PositionsModel.countDocuments()) === 0) await PositionsModel.insertMany(positions);
}

async function start() {
    await mongoose.connect(uri);
    await seedIfEmpty();
    app.listen(PORT, () => {
        console.log(`App started on port ${PORT}`);
    });
}

start().catch((err) => {
    console.error(err);
    process.exit(1);
});
