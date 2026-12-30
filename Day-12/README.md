# Day 12 - Event-Driven Microservices using Apache Kafka

Student Registration -> Kafka Producer -> `student-events` topic -> Kafka Consumer -> Marks Service.

## Topic Setup
After starting your Kafka broker on `localhost:9092`:
```bash
kafka-topics.sh --create --topic student-events --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1
```

## Run Both Apps
1. `cd src/marks-consumer && mvn spring-boot:run` (port `8083`)
2. `cd src/student-producer && mvn spring-boot:run` (port `8081`)

## Test
POST `http://localhost:8081/students/register`:
```json
{ "studentId": 101, "studentName": "Aarav Sharma", "department": "CSE" }
```
Check `GET http://localhost:8083/marks/events` and the consumer console output.
