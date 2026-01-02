const { Kafka } = require('kafkajs');

const kafka = new Kafka({
    clientId: 'producer-client',
    brokers: [process.env.KAFKA_BROKER || '127.0.0.1:9092']
});

const producer = kafka.producer();

module.exports = { producer };
