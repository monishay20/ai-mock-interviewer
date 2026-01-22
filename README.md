# AI Mock Interviewer

An AI-powered mock interview platform that helps users practice interviews by simulating real interview questions and providing intelligent feedback. This project is designed to improve interview confidence, communication skills, and technical understanding.


# Features

* AI-generated interview questions
* Real-time mock interview experience
* Intelligent feedback and evaluation
* User authentication
* Interview session management
* Feedback history tracking


# TECH STACK

## Frontend

* **Next.js (App Router)** – React framework for server-side rendering and routing
* **React.js** – UI development
* **Tailwind CSS** – Styling and responsive design

## Backend

* **Next.js API Routes** – Backend logic and APIs
* **Node.js** – Runtime environment

## Database

* **PostgreSQL** – Relational database
* **Neon Database** – Serverless PostgreSQL hosting

## AI Integration

* **OpenAI API** – For generating interview questions and feedback

## Authentication

* **NextAuth.js** – Secure user authentication

## Tools & Others

* **Git & GitHub** – Version control
* **npm** – Package management
* **Environment Variables (.env)** – Secure configuration


## 📁 Project Structure

```
ai-mock-interviewer/
├── app/            # Next.js App Router pages
├── components/     # Reusable UI components
├── lib/            # Utility functions & database config
├── public/         # Static assets
├── styles/         # Global styles
├── .env.example    # Environment variables example
├── package.json
└── README.md
```


## Installation & Setup (Local)

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/ai-mock-interviewer.git
   cd ai-mock-interviewer
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file using `.env.example` and add:

   ```env
   DATABASE_URL=your_neon_postgres_url
   OPENAI_API_KEY=your_openai_api_key
   NEXTAUTH_SECRET=your_secret
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## Project Status

* ✅ Fully functional in local development
* ⚠️ Deployment currently disabled due to environment configuration limitations (database & server-side API keys)


## Future Enhancements

* Role-specific interview tracks
* Voice-based interviews
* Performance analytics dashboard
* Deployment on cloud platform


## Author

**Monisha Yadav**
GitHub: [https://github.com/monishay20](https://github.com/monishay20)


## License

This project is for learning and demonstration purposes.

