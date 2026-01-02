const { Kafka } = require('kafkajs');

const kafka = new Kafka({
    clientId: 'consumer-client',
    brokers: [process.env.KAFKA_BROKER || '127.0.0.1:9092']
});

const consumer = kafka.consumer({ groupId: process.env.KAFKA_GROUP_ID || 'example-group' });

module.exports = { consumer };
