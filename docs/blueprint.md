# **App Name**: BizFlow

## Core Features:

- Gmail Authentication: Implement secure Gmail login using Firebase Authentication. Save user profile information (name, email) to Firestore. Redirect users to the dashboard upon successful login and implement logout functionality.
- Customer Management: Enable users to add, edit, delete, and search/filter customer records. Customer data includes type (individual/company), name, tax ID, address, phone number, and email. This module supports full CRUD operations.
- Product/Service Management: Allow users to manage a master list of products and services. Each item includes a name, unit price, unit type, and description. Supports full CRUD operations to maintain an accurate and up-to-date product catalog.
- Quotation Creation: Enable users to create quotations by selecting a customer and adding line items. Line items can be selected from the existing product/service list or manually inputted with item name, price, quantity, and description, without adding them to the main product list. Automatically calculate subtotal, tax, and total price. Quotations are saved to Firestore and support edit, delete, and view functions. Users can also track quotation status: Pending, Confirmed, or Expired.
- Intelligent Quotation Suggestions: Leverage a generative AI model to provide suggested products or services to add to a quotation based on the customer's profile and past purchase history. The LLM tool will only make suggestions where such history exists or a profile can be automatically created based on other available information.
- Invoice & Delivery Note Generation: Allow users to create invoices from quotations or manually. Editable fields include due date, reference number, payment terms, and notes. Support editing, deleting, exporting, and emailing invoices. Invoices can be marked as paid or unpaid.
- Dashboard: Display a dashboard with monthly/yearly revenue graphs, recent documents, top customers, and best-selling products. Data is fetched from Firestore and visualized with chart libraries compatible with Bootstrap.

## Style Guidelines:

- Primary color: Sky blue (#7BC4F4) evokes trust, stability, and clarity.
- Background color: Light gray (#F0F4F7) provides a clean and neutral backdrop.
- Accent color: Orange (#F09463) to draw the user's eye to important buttons, links and information. 
- Body text: 'PT Sans', sans-serif for a modern look, warmth and personality.
- Headline Font: 'Space Grotesk', sans-serif with computerized techy feel.
- Use a consistent style of minimalist icons throughout the application.
- Employ a clean, grid-based layout for consistent spacing and alignment.