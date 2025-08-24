const { Kafka, Partitioner } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'my-app',
  brokers: ["localhost:9092"] // Local Kafka broker
});

// Create a producer instance
const producer = kafka.producer();

module.exports={producer};