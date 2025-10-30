# Challenge app

Small REST API service for managing users. Currently supports partial CRUD - only listing and creating new users. User data is persisted in PostgeSQL

## Getting started

### Local development

You'll need a running database for local development. To run it, you need:

1) Docker running
2) Create .env file based on .env.example and fulfill POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB with any value you like and based on them you'll be able to fulfill POSTGRES_URL as well.
3) Use the following command: `npm run db:start` to start PostgeSQL container, it will use environment variables you added automatically
4) Use `npm run migration:up` to run the migrations

Once database is running and fulfilled with the data, run `npm start:dev` to start the service in development mode

## Development roadmap

Table below lists the items on the way towards being able to deploy, further develop and maintain this REST Api in production. Tasks are
ordered according to their priority with **the topmost row being the next item the team picks for development**.

| Item                                    | Rationale                                                                                                                                                        |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Add unit tests                          | Helps to update code safely and follow business logic in a more convenient way (in case of TDD)                                                                 |
| Add integration tests (with DB)         | It is important to be check the data flow with real DB on code changes                                                                                           |
| Linter and linter rules                 | Optional from the point of priority, but helps to keep code clean, makes it easier to follow good code practices and contributes to development speed          |
| Create infrastructure (better as IaC)   | Decide on appropriate infrastructure tools and hosting platform, ensure reliability and scalability                                                              |
| Add healthcheck, readiness enpoint      | Helps to know if service is not ready or unhealthy                                                                                                               |
| Add CICD pipelines                      | For automated code checking and faster feature delivery                                                                                                          |
| Add logs                                | Helps to catch system fails easier. Can be a 3rd party app implemented as a middleware                                                                           |
| Add metrics and tracing                 | Gives the full picture of how app works, simplifies maintaining and debugging (e.g. Opentelemetry SDK)                                                          |
| Create separated environments           | Ideally dev, stg (uat) and production preparation. Separated dev environment for developers to test, staging for QA with close-to-production app build and data |
| Add API authorization                   | This API deals with users and their email addresses and therefore needs to be protected                                                                          |
| Sanitizing inputs, add input validation | Protects against malformed or malicious input (e.g. Zod, Joi)                                                                                                    |
| DB backups and migration strategy       | Pre-production preparation, good to have a plan in case of disaster                                                                                              |
| Add test coverage reporting             | Developers should have a convenient way to find blind spots in their test automation.                                                                            |

Optional, but nice to have:

- pre-commit hooks(e.g. Husky) - code checking before CI helps to avoid extra commits and accelerate development speed by easier fixes
- end-to-end tests - valuable for veryifying the full system under real life conditions
- runtime monitoring and alerting - helps to be aware of any system failures in time
- document APIs - makes service easier for integration and onbarding
