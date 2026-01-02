const express = require('express');
const bodyParser = require('body-parser');
const { producer } = require('./kafkaClient');

const app = express();
app.use(bodyParser.json());

const PORT = process.env.PORT || 3001;
const TOPIC = process.env.KAFKA_TOPIC || 'example-topic';

// Connect the producer before handling requests
async function startProducer() {
    await producer.connect();
    console.log('Kafka producer connected');
}

startProducer().catch(err => {
    console.error('Failed to connect producer:', err);
    process.exit(1);
});

app.post('/publish', async (req, res) => {
    const { message } = req.body;
    if (!message) {
        return res.status(400).json({ error: 'Missing "message" in request body' });
    }
    try {
        await producer.send({
            topic: TOPIC,
            messages: [{ value: typeof message === 'string' ? message : JSON.stringify(message) }]
        });
        res.json({ status: 'Message published', topic: TOPIC });
    } catch (err) {
        console.error('Publish error:', err);
        res.status(500).json({ error: 'Failed to publish message' });
    }
});

app.listen(PORT, () => {
    console.log(`Producer server listening on http://127.0.0.1:${PORT}`);
});
