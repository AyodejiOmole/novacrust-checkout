# Checkout Flow (Crypto to Cash)

This project implements a multi-step checkout flow using **Next.js (App Router)**, **React Context** for shared state management, **lucide-react** for the icon library, **react-hook-form** for the form, and **zod** for the form validation. The main implemented flow is **Crypto → Cash**, with placeholders for additional checkout types.

---

## Setup Instructions

### Install dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
```

### Next, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Architecture Overview

- React Context (`FormProvider`) is used to manage form data and step navigation.
- The provider is scoped to the checkout flow to avoid unnecessary global state.
- `currentStep` controls which screen is rendered in the Crypto → Cash flow.
- Navigation tabs are conditionally hidden once the user progresses past the first step.

---

## Crypto → Cash Flow Steps

| Step | Screen |
|------|--------|
| 0 | FirstScreen |
| 1 | RecipientDetailsOne |
| 2 | RecipientDetailsTwo |
| 3 | SendETH |
| 4 | SuccessScreen |

---

## Assumptions & Trade-offs

### Assumptions
- Users should not switch checkout types after starting the Crypto → Cash flow.
- Checkout state resets on page refresh.
- Since  it's a multistep form, it made a lot of sense to have the various screens of the form share a single form. To do this, i resolved to using react context to share the form details across the various screens. For this shared state, the choice was React Context due to its simplicity and clarity. 

### Trade-offs
- React Context was cused in such a way that it's local to the checkout component. 
- State persistence and step guards are not implemented but can be added later.
- No APIs was implemented in fetching the currency details or any of the other dynamic data.
- As the other tabs - cash to fiat loan and crypto to cash - are added, the form could get more complex and require even more shared states, contexts, and, thus, more abstractions.

---

## Notes

- Components consuming checkout state must be rendered inside `FormProvider`.


## Live Demo

The application is available live at:

👉 https://novacrust-checkout-widget.netlify.app/