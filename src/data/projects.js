export const projectsData = [
  {
    id: 'edunexus',
    title: 'EduNexus',
    category: 'Full-Stack',
    featured: true,
    problem:
      'Replaces fragmented spreadsheets and manual school records by centralizing student enrollment, teacher workflows, and administration in one role-based platform.',
    description:
      'A unified school management platform connecting administrators, teachers, and students with role-scoped access to academic and administrative operations.',
    livelink: 'https://school-management-system-psi-ten.vercel.app',
    githubClient: 'https://github.com/JubairAhammedJubu/school-management-system',
    githubServer: 'https://github.com/JubairAhammedJubu/EduNexus-Server',
    image: 'https://i.ibb.co.com/Nn7gWS91/Chat-GPT-Image-Sep-26-2026-08-30-31-PM.png',
    stackLayers: {
      frontend: ['Next.js', 'React', 'Tailwind CSS'],
      backend: ['Node.js', 'Express.js'],
      database: ['MongoDB'],
      authAndIntegrations: ['Better-Auth']
    },
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Better-Auth'],
    features: [
      'Separate dashboards and permissions for Admin, Teacher, and Student roles',
      'Centralized management for classes, academic activities, and student records',
      'Authenticated sessions and role-based route protection via Better-Auth',
      'RESTful Express API backed by MongoDB collections'
    ],
    challenges:
      'Keeping role permissions consistent across both the Next.js frontend and Express API endpoints when different user roles share overlapping academic views.',
    resolution:
      'Enforced Better-Auth session verification with explicit server-side role middleware and guarded client routes so each role only reads and mutates authorized resources.',
    improvements:
      'Add automated email notifications for academic updates and real-time messaging between teachers and students.'
  },
  {
    id: 'medicare-connect',
    title: 'MediCare Connect',
    category: 'Full-Stack',
    featured: true,
    problem:
      'Removes friction from outpatient booking by letting patients search specialists, reserve open time slots, pay online, and receive digital prescriptions in one place.',
    description:
      'A healthcare booking and consultation platform with patient, doctor, and admin portals plus integrated Stripe appointment payments.',
    livelink: 'https://medicare-connect-client-theta.vercel.app',
    githubClient: 'https://github.com/Rahim-Ahmed-10/medicare-connect-client',
    githubServer: 'https://github.com/Rahim-Ahmed-10/medicare-connect-server',
    image: 'https://i.ibb.co.com/Gvj9PVRH/Chat-GPT-Image-Sep-26-2026-10-42-15-PM.png',
    stackLayers: {
      frontend: ['React 19', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
      backend: ['Dedicated Server API'],
      authAndIntegrations: ['Better-Auth', 'Stripe']
    },
    techStack: ['React 19', 'Next.js', 'Tailwind CSS', 'Better-Auth', 'Stripe', 'Framer Motion'],
    features: [
      'Specialist discovery and instant time-slot appointment scheduling',
      'Stripe payment integration for booking confirmation',
      'Role-specific portals for patients, doctors, and clinic administrators',
      'Digital prescription access and appointment status tracking'
    ],
    challenges:
      'Preventing double-booked time slots across time zones and keeping appointment status synchronized with Stripe payment completion.',
    resolution:
      'Validated slot availability on the server prior to checkout and committed confirmed appointment records only after verified payment completion.',
    improvements:
      'Add integrated video consultations and analytics views for doctor schedules and patient volume.'
  },
  {
    id: 'suncart',
    title: 'SunCart',
    category: 'Frontend',
    featured: true,
    problem:
      'Delivers a fast, client-side storefront for seasonal essentials where shoppers can filter categories, search products, and inspect items without full-page reloads.',
    description:
      'A responsive e-commerce frontend curated for summer essentials with multi-page routing, product filtering, and interactive UI states.',
    livelink: 'https://sun-cart-frontend.vercel.app',
    githubClient: 'https://github.com/Rahim-Ahmed-10/SunCart-Frontend',
    image: 'https://i.ibb.co.com/b5Rksmbw/Chat-GPT-Image-Sep-26-2026-11-46-20-PM.png',
    stackLayers: {
      frontend: ['React', 'Tailwind CSS', 'Vite', 'React Router']
    },
    techStack: ['React', 'Tailwind CSS', 'Vite', 'React Router'],
    features: [
      'Category filtering and real-time product search across catalog items',
      'Client-side navigation for product listings and detail views',
      'Responsive grid layout tuned for mobile and desktop viewports'
    ],
    challenges:
      'Keeping search and category filtering responsive across large product lists without triggering sluggish re-renders.',
    resolution:
      'Memoized derived catalog filters and decoupled filter controls from product card components to keep UI updates immediate.',
    improvements:
      'Connect a backend API for persistent user wishlists, order history, and checkout processing.'
  },
  {
    id: 'payoo',
    title: 'Payoo',
    category: 'Frontend',
    featured: true,
    problem:
      'Prototypes everyday Mobile Financial Service (MFS) workflows—transfers, cash-out, and bill payments—in a clean, mobile-first web interface.',
    description:
      'A Mobile Financial Service (MFS) web prototype built with Vanilla JavaScript for core transaction flows and real-time balance updates.',
    livelink: 'https://rahim-ahmed-10.github.io/Payoo-project',
    githubClient: 'https://github.com/Rahim-Ahmed-10/Payoo-project',
    image: 'https://i.ibb.co.com/1tqhNNKg/logo.png',
    stackLayers: {
      frontend: ['JavaScript', 'HTML5', 'CSS3']
    },
    techStack: ['JavaScript', 'HTML5', 'CSS3'],
    features: [
      'Interactive money transfer, cash-out, and utility bill payment flows',
      'Live client-side balance updates and transaction feedback',
      'PIN and amount validation before committing UI state changes'
    ],
    challenges:
      'Managing multi-view financial form state, input validation, and balance updates cleanly using only Vanilla JavaScript and direct DOM manipulation.',
    resolution:
      'Structured reusable DOM helper functions and centralized balance validation checks prior to updating account totals across views.',
    improvements:
      'Migrate to a React/Next.js frontend backed by a REST API with JWT authentication and persistent transaction records.'
  }
];
