# Day 10 - Spring Cloud Gateway

Single entry point (`8080`) routing requests through Eureka discovery (`lb://...`) using Spring Cloud Gateway WebFlux (`spring.cloud.gateway.server.webflux.routes` for Spring Cloud 2026.0.1).

## Routes
- `GET http://localhost:8080/api/students/**` -> `lb://student-service/students/**`
- `GET http://localhost:8080/api/courses/**` -> `lb://course-service/courses/**`
- `GET http://localhost:8080/api/marks/**` -> `lb://marks-service/marks/**`

## How to Run
Start Eureka and the three services from Day 09 first, then start `src/api-gateway`.

## Direct Access vs Gateway Access
- Direct: clients must know each host and port (`8081`, `8082`, `8083`) and CORS/auth rules are duplicated.
- Gateway: clients call one URL (`8080`), routing uses Eureka service names, and cross-cutting filters live in one place.
