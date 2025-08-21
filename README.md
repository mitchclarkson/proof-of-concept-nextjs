# Proof-of-Concept Next.js Application

## What's this project?

Last year, two friends and I embarked on a side hustle in an attempt to disrupt a small part of the legal sector by automating document creation.

We wanted to make a piece of software that would guide users through the document creation process, communicate with the appropriate APIs, and generate a document that could be used in a legal setting (pending human review, of course).

My role as the "CTO" was to wear many hats, one of which being that of a Full Stack Developer (even though I definitely lean more towards frontend stuff). I was building a Next.js frontend (this repo) and a C# .NET backend, which acted as the intermediary between the frontend and third-party APIs.

Sadly, other commitments arose and this project fell by the wayside.

## So why upload it?

It's one of the few projects I've worked on whose code I'm permitted to share publicly, and it should give you a loose idea of how I'd begin approaching a similar project in Next.js.

Note that a proper process (e.g. commits/branches based on tickets) wasn't followed because this project was simply a proof-of-concept.

As it's unfinished, I've used this README to explain my thought process behind the code that exists and the direction in which it was headed.

## Talking points...

### Application Flow

Simply, a user would authenticate and be led through a series of pages (`src/app/notice-of-intention/[documentId]/**/page.tsx`).

Each page owned a form. Submitting a valid form sent a request to the C# .NET backend, which would validate and sanitise the user input before saving it to a database. After a successful operation, the user would be redirected to the next page.

User input was saved after every successful form submission, such that a user could leave halfway through the process (even close the app entirely) and come back and resume from where they left off, without relying on `localStorage`.

### Boilerplate

The `src/components/` folder contains boilerplate from the [Catalyst](https://catalyst.tailwindui.com/) UI kit. It was used purely for prototyping. In practice, I'd typically follow a design system (e.g. from Figma) and build a suite of composable components to more bespoke standards.

### Data Stores

When there was a `<select>` field in a `PageForm` component, I used an array of `option` objects to populate it. For prototyping, this array was included in the `PageForm` component file itself. In practice, I'd rather store this data in a different file or external store, so that changes to the data wouldn't involve a direct modification to the application code.

### Environment Variables

While important API keys (e.g. for all the Auth0 stuff) were hidden in environment variables from the get-go, I'd hardcoded the localhost origin. Usually, I'd include this in the `.env.local` file too.
