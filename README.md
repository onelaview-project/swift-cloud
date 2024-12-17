# Swift-Cloud

Swift-Cloud is a project built with NestJS as a backend API to query data related to Taylor Swift’s music.
It supports both MongoDB and an In-Memory Database, and it initializes by loading data from a CSV file on startup.

## Prerequisites

Before running this project locally, ensure you have the following installed:
- [Node.js 20](https://nodejs.org)
- [Docker](https://www.docker.com)

## Running the project locally

1. Run MongoDB using Docker
   ```bash
   docker compose up
   ```

2. Copy the `.env.example` file from the project root directory and rename it to `.env`.

3. Start the project in development mode
   ```bash
   npm run start:dev
   ```

4. In the `http/` directory, there are a bunch of `*.http` files that can be read by Visual Studio Code's [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) extension to test invoking APIs.

## Configuration

This project supports two modes of operation:
1. MongoDB Mode: Data is stored in a MongoDB database. To run with MongoDB mode, set `USE_IN_MEMORY_DB=false` in `.env` file.
2. In-Memory Database Mode: Data is stored in memory, and MongoDB is not required. To run with In-Memory mode, set `USE_IN_MEMORY_DB=true` in `.env` file.

In both modes:
- The system reads the `SwiftCloud - Sheet1.csv` file during startup.
- Data from the CSV file is loaded into the database (either MongoDB or memory).

## Documentation
API documentation for this project is available in the Documentation section at [Swift-Cloud Assignment on Notion](https://nitipon.notion.site/Swift-Cloud-Assignment-1592df2ab166807685e0d51948d78095)

## TO-DO
- Add NestJS ExceptionFilter to formalize error response
- Improve health check logic when running in MongoDB mode
- Refactor AlbumStatisticValuePoint and SongStatisticValuePoint interfaces to make them real classes
- Make use of class-validator/class-transformer for entity classes
- Add unit test / e2e test
- Refine eslint rules
- Add logging
- Add CI/CD configuration
- Add IaC configuration
- Integrate with runtime app monitoring platform (e.g. Sentry)
