// app/page.tsx

export default function Home() {
  return (
    <section className="page">
      <p className="eyebrow">RICH WEB APPLICATIONS</p>

      <h1>Product Management System</h1>

      <p className="description">
        This application was developed as part of the Rich Web Applications
        module. It demonstrates the use of Next.js, PocketBase, API routes and
        modern web development techniques to manage laptop products through a
        simple web interface.
      </p>

      <div className="card">
        <h2>Welcome!</h2>
        <p>
          Welcome to the Product Management System. This application allows users
          to manage a collection of laptop products stored in a PocketBase
          database.
        </p>

        <br />

        <p>
          Users can add new products, browse all products currently in the
          database, view individual product information and update existing
          records. Product information includes the laptop brand, model,
          description and price.
        </p>

        <br />

        <p>
          The project was created using Next.js and makes use of API routes to
          communicate with the database. All product information is stored
          securely in PocketBase and retrieved when required by the application.
        </p>

        <br />

        <p>
          The assignment focuses on creating a responsive web application while
          demonstrating CRUD functionality (Create, Read, Update and Delete).
          The application also explores performance improvements through caching
          and optimisation techniques.
        </p>

        <br />

        <p>
          The database contains a collection of laptop products from popular
          manufacturers including Dell, Lenovo and Acer. Each product has its
          own dedicated page where information can be viewed and edited.
        </p>

        <br />

        <p>
          This project provides practical experience with frontend development,
          backend API integration, database management and web application
          testing using modern JavaScript frameworks.
        </p>
      </div>
    </section>
  );
}