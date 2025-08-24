This Folder demonstrates the working on Message Queues, here we have used 2 most widely used message queues which are BullMq and Kafka.

To start with BullMq you can got the folder bullMq and first run npm i and then run the files server.js and worker.js, further using 
the POST API endpoint you can add the message to Queue which will then be pick up an worker to process.

To start with Kafka again you have to run npm install, and then use the command docker-compose up, make sure docker desktop is installed
and running and simply use the command nodemon index.js and then go to consumer and run nodemon consumer.js, further again using the 
endpoints you can add message to queue which will be consumed by the consumer.


Next Will Include RabbitMQ, a widely used Message Queue for Microservices Architecture.
