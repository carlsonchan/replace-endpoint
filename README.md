## Description
Created a POST endpoint that transform JSON object by replacing any references from "dog" to "cat". The endpoint will returned the transformed object with information on how many replacements were made and if the number of replacements has hit the limit. The current limit is set to 10 in the .env file that I have included.

## Example
Example of a call made via Postman
POST http://localhost:3000/replaces
### Body: 
```json
{
    "animal": "dog"
}
```
### Response:
```json
{
    "result": {
        "animal": "cat"
    },
    "replacements": 1,
    "stopped": false
}
```
## Assumptions
- The endpoint will process everything until the limit that is set in the .env file is met and then return the partially processed result along with replacement metadata.
- The implementation does not pre-compute the total number of possible replacements before processing begins.
- The endpoint currently only accepts JSON object.
## Trade-offs
- The current implementation allows partial replacement once the configured limit is reached. Depending on consumer expectation, they may prefer that the request fails if all the replacements cannot be completed.
- The current endpoint has basic validation using Joi and enforce a smaller payload limit. However, extremely wide or deeply nested payload will result in elevated CPU and memory consumption during traversal.
- The current endpoint is simple and does not include security measures such as using JWT.
## Improvements
- Set limitation on depth and amount of data to reduce cpu and memory usage
- Track metrics and get some performance information
- Make the replacement more generic instead of just strings
- Improve test coverage

## Project setup

```bash
$ yarn install
```

## Compile and run the project

```bash
# development
$ yarn run start

# watch mode
$ yarn run start:dev

# production mode
$ yarn run start:prod
```

## Run tests

```bash
# unit tests
$ yarn run test

# e2e tests
$ yarn run test:e2e

```
