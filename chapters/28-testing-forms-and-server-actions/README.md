# Chapter 28: Testing Forms and Server Actions

Code for chapter 28 of The Complete Next.js 16 Bootcamp.

- `start`: the project as it is at the beginning of the chapter, the state you finished the previous chapter in.
- `end`: the project at the end of the chapter's lessons.

The chapter's final challenge is not included, so you can try it yourself first.

## Lessons in this chapter

1. Testing Zod validation schemas
2. Testing Server Actions as functions
3. Mocking Next.js server APIs: cookies and headers
4. Mocking Next.js server APIs: redirect, revalidate
5. Testing forms with useActionState: what to test
6. Testing forms with useActionState: running tests
7. Network mocking with MSW: handlers and server
8. Network mocking with MSW: the three tests

**Note:** From this chapter on the pages fetch trail data from a small mock API. Start it in a second terminal with node mock-api/server.mjs before you run npm run dev or npm run build, because the API answers on port 4002.

## Run it

You need Node.js 20 or later. Open a terminal in the `start` or `end` folder and run:

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
