# Kafka Projectss

## Producer Project

This is a standalone Express server that publishes messages to a Kafka topic.

**Setup**
```bash
cd producer
npm install
```

**Run**
```bash
node index.js   # runs on http://localhost:3001
```

**Endpoint**
- `POST /publish` – Accepts JSON `{ "message": "your message" }` and forwards it to the Kafka topic defined by `KAFKA_TOPIC` (default `example-topic`).

## Consumer Project

A simple Node.js process that consumes messages from the same Kafka topic and logs them.

**Setup**
```bash
cd consumer
npm install
```

**Run**
```bash
node index.js   # starts consuming
```

The consumer connects to the broker at `KAFKA_BROKER` (default `localhost:9092`) and joins the consumer group `example-group`.

---

Both projects assume a running Kafka broker. Adjust environment variables (`KAFKA_BROKER`, `KAFKA_TOPIC`, `KAFKA_GROUP_ID`) as needed.



---

## Step 1: Install Java

Check Java:

```bash
java -version
```

If not installed:

```bash
sudo apt update
sudo apt install openjdk-11-jdk -y
```

Verify:

```bash
java -version
```

---

## Step 2: Download Kafka

Move to `/opt`:

```bash
cd /opt
```

Download Kafka:

```bash
sudo wget https://downloads.apache.org/kafka/3.6.1/kafka_2.13-3.6.1.tgz
```

Extract:

```bash
sudo tar -xzf kafka_2.13-3.6.1.tgz
```

Rename (optional):

```bash
sudo mv kafka_2.13-3.6.1 kafka
```

---

## Step 3: Configure Kafka (KRaft Mode)

Go to Kafka directory:

```bash
cd /opt/kafka
```

Kafka provides a **default KRaft configuration**:

```
config/kraft/server.properties
```

No additional coordination service configuration is required.

---

## Step 4: Generate Cluster ID (IMPORTANT)

Kafka requires a **cluster ID** in KRaft mode.

Generate it:

```bash
bin/kafka-storage.sh random-uuid
```

Example output:

```
Lx9pZyZqQH2kA9R5X9cJ7A
```

📌 Copy this ID.

---

## Step 5: Format Kafka Storage

Use the generated cluster ID:

```bash
bin/kafka-storage.sh format \
-t <CLUSTER_ID> \
-c config/kraft/server.properties
```

Example:

```bash
bin/kafka-storage.sh format \
-t Lx9pZyZqQH2kA9R5X9cJ7A \
-c config/kraft/server.properties
```

✔ This step is required **only once**.

---

## Step 6: Start Kafka

Start Kafka broker:

```bash
bin/kafka-server-start.sh config/kraft/server.properties
```

✔ Kafka is now running
✔ Default port: **9092**

---

## Step 7: Verify Kafka Is Running

Check port:

```bash
ss -tulnp | grep 9092
```

or

```bash
netstat -tulnp | grep 9092
```

---

## Step 8: Create a Topic

```bash
bin/kafka-topics.sh --create \
--topic test-topic \
--bootstrap-server localhost:9092 \
--partitions 1 \
--replication-factor 1
```

List topics:

```bash
bin/kafka-topics.sh --list --bootstrap-server localhost:9092
```

---

## Step 9: Produce Messages

```bash
bin/kafka-console-producer.sh \
--topic test-topic \
--bootstrap-server localhost:9092
```

Type messages:

```
Hello Kafka
KRaft mode working
```

---

## Step 10: Consume Messages

Open another terminal:

```bash
bin/kafka-console-consumer.sh \
--topic test-topic \
--from-beginning \
--bootstrap-server localhost:9092
```

✔ Messages will appear instantly.

---

## Kafka Architecture (KRaft Mode)

```
Producer
   ↓
Kafka Broker
(Controller + Broker)
   ↓
Topic → Partition
   ↓
Consumer
```

✔ Controller runs **inside Kafka**
✔ No external coordination service

---

## Important Config File

```
config/kraft/server.properties
```

Key settings inside:

```properties
process.roles=broker,controller
node.id=1
controller.quorum.voters=1@localhost:9093
listeners=PLAINTEXT://localhost:9092,CONTROLLER://localhost:9093
```

---

## Stop Kafka

Press:

```bash
Ctrl + C
```

---

## Common Issues & Fixes

### ❌ Forgot storage format

✔ Run:

```bash
kafka-storage.sh format
```

### ❌ Port already in use

✔ Change the port in `server.properties`

### ❌ Kafka won’t start

✔ Check logs:

```bash
tail -f logs/server.log
```

---
