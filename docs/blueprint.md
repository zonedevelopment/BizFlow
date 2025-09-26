# **App Name**: BizFlow Central

## Core Features:

- Gmail Login: Authenticate users with their Gmail accounts via Firebase Authentication, saving user profiles (display name, email, UID) to Firestore for personalized experiences.
- Customer Management: Enable CRUD operations for customer profiles, supporting different types (Company/Individual) and search functionality by name, email, or Tax ID.
- Product & Service Catalog: Provide CRUD operations for products and services, including name, unit price, unit type, and description, essential for generating accurate quotations and invoices.
- Quotation Generator: Generate and manage quotations. Users can choose existing items from the product catalog, or the AI tool helps create new product or service descriptions to build 'on the fly' quotations.
- Invoice and Delivery Note Manager: Streamline invoice and delivery note creation and management, enabling creation from quotations or from scratch, along with updating fields, deletion, export, and email functionalities.
- Report Generator: Automatically generates reports like monthly revenue chart, top customers, top-selling products using Jquery
- Organization Settings: Admin tools to let users manage company profile, document formatting and brand images

## Style Guidelines:

- Primary color: Deep Indigo (#4B0082) to convey trust, authority, and intelligence. This color helps anchor the business/management context of the application. The slightly unconventional choice can still suggest the creative agency feel requested.
- Background color: Very light, desaturated indigo (#F0F8FF). Keeping this close to the primary hue ensures consistency, while its light value establishes a clean professional feel.
- Accent color: Gold (#FFD700) to highlight key actions and data points. A more saturated hue sets it apart from the more quiet primary and background colors.
- Body text: 'PT Sans', a humanist sans-serif.
- Headline font: 'Playfair', a modern sans-serif.
- Use simple, modern icons from Font Awesome to represent common actions and entities.
- Employ a grid-based layout with Bootstrap to ensure responsiveness and visual harmony across devices.