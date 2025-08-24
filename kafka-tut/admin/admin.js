const { Kafka } = require('kafkajs');

// Create a Kafka client
const kafka = new Kafka({
  clientId: 'my-app',
  brokers: ["localhost:9092"] // Local Kafka broker
});

const admin = kafka.admin();

const createTopic = async () => {
  try {
    await admin.connect();
    const existtopics=await admin.listTopics();
    if(existtopics.includes('test-topic')){
      console.log('Topic already exists');
      return;
    }
    await admin.createTopics({
      topics: [
        {
          topic: 'test-topic',
          numPartitions: 1,
          replicationFactor: 1 // Ensure this is not higher than the number of brokers
        }
      ]
    });
    console.log('Topic created successfully');
  } catch (error) {
    console.error('Error creating topic:', error);
  } finally {
    await admin.disconnect();
  }
};

module.exports={createTopic};