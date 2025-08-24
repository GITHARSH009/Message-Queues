const express = require('express');
const bodyParser = require('body-parser');
const { createTopic } = require('./admin/admin'); // Import createTopic function
const { producer } = require('./producer/producer'); // Import producer

const app = express();
const port = 3000;

app.use(bodyParser.json());
createTopic().catch(console.error); // Call createTopic function

const runProducer = async (message) => {
    try {
        await producer.connect(); // Connect the producer
        // Send a message to the 'test-topic'
        await producer.send({
            topic: 'test-topic',
            messages: [
                { value: message },
            ],
        });
        await producer.disconnect(); // Disconnect the producer
    } catch (error) {
        console.log(error);
    }
};


app.get("/", (req, res) => {
    res.send("Hello From this side");
});

app.post("/message", async (req, res) => {
    try {
        await runProducer(req.body.message);
        res.status(201).send("Message Sent Successfully");
    } catch (error) {
        res.status(500).send("Error sending message");
    }
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});