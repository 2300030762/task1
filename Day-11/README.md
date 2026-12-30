# Day 11 - Circuit Breaker using Resilience4j

Demonstrates `CLOSED`, `OPEN`, and `HALF_OPEN` circuit breaker transitions using `resilience4j-spring-boot4` (`2.4.0`) and `spring-boot-starter-aspectj` (Spring Boot 4 replacement for `spring-boot-starter-aop`).

## Configuration Highlights
- `slidingWindowSize: 5`, `minimumNumberOfCalls: 3`, `failureRateThreshold: 50%`
- `waitDurationInOpenState: 15s`, `permittedNumberOfCallsInHalfOpenState: 2`

## How to Test State Transitions
1. Start this app (`mvn spring-boot:run`) without starting `course-service` on port `8082`.
2. Call `GET http://localhost:8081/students/1/courses` 3-5 times; each call returns the fallback response.
3. Check `GET http://localhost:8081/actuator/circuitbreakers` to see state move from `CLOSED` -> `OPEN`.
4. Wait 15 seconds to observe `HALF_OPEN`.
5. Start `course-service` (port `8082`) and call `/students/1/courses` twice to return to `CLOSED`.
