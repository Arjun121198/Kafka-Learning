const { consumer } = require('./kafkaClient');

const TOPIC = process.env.KAFKA_TOPIC || 'example-topic';

async function runConsumer() {
    await consumer.connect();
    await consumer.subscribe({ topic: TOPIC, fromBeginning: true });
    console.log('Consumer subscribed to', TOPIC);

    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            const msgValue = message.value.toString();
            console.log(`Received message on ${topic}[${partition}]:`, msgValue);
        },
    });
}

runConsumer().catch(err => {
    console.error('Consumer error:', err);
    process.exit(1);
});
