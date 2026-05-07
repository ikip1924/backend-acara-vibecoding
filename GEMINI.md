# Project: backend-acara

## Project Overview
This is a Node.js backend application for **backend-acara**, built with **Express** and **TypeScript**. The project is currently in its initial setup phase.

### Core Technologies
- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **Development Tooling:** ts-node-dev for automatic restarts during development.

---

## Building and Running

### Development
To start the development server with hot-reloading:
```bash
npm run dev
```
*Note: This command currently expects an entry point at src/index.ts.*

### Testing
To run the test suite:
```bash
npm test
```
*Note: Testing is currently not configured (default echo error).*

### Production Build
- [ ] **TODO:** Add a build script to package.json (e.g., "build": "tsc").
- [ ] **TODO:** Initialize TypeScript configuration with npx tsc --init.

---

## Development Conventions

### Project Structure (Intended)
- src/: All source code should reside here.
- src/index.ts: The main entry point of the application.
- node_modules/: Project dependencies.

### Guidelines
- **Type Safety:** Use TypeScript for all source files. Define explicit types/interfaces for Express middleware and route handlers.
- **Module System:** Configured for CommonJS ("type": "commonjs").
- **Initialization:** The src directory and tsconfig.json need to be created to begin development.

## Feature,Requirement
Export Type,export default { ... }
Function Style,Method Shorthand
Response Type,Explicit status code + JSON
Type Safety,Always use Request and Response types from Express
"""""""",