const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'my-app',
  brokers: ["localhost:9092"] // Local Kafka broker
});

// Create a consumer instance with a group ID
const consumer = kafka.consumer({ groupId: 'test-group' });

const runConsumer = async () => {
  await consumer.connect(); // Connect the consumer
  await consumer.subscribe({ topic: 'test-topic', fromBeginning: true }); // Subscribe to the topic

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      console.log(`Topic is: ${topic}, with the partition: ${partition} having the message as ${message.value.toString()} and here is offset: ${message.offset}`);
    },
  });

};

runConsumer().catch(console.error);