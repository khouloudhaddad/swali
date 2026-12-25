# Swali 🤖

<p align="center">
  <strong>A ChatGPT-inspired AI chatbot built with Laravel 13, Gemini, and React.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Laravel-13-FF2D20?style=flat&logo=laravel&logoColor=white" alt="Laravel 13" />
  <img src="https://img.shields.io/badge/PHP-8.3%2B-777BB4?style=flat&logo=php&logoColor=white" alt="PHP 8.3+" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Gemini-AI-4285F4?style=flat&logo=google&logoColor=white" alt="Gemini AI" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
</p>

---

## ✨ About

**Swali** is an AI-powered conversational application inspired by ChatGPT. It combines Laravel's backend capabilities with Google's Gemini AI to provide an interactive chat experience.

Built using the Laravel AI SDK and React's `useChat` hook, Swali connects a modern frontend to an AI-powered backend, providing a foundation for intelligent conversations.

The project explores modern AI integration in Laravel applications, real-time conversational interfaces, and full-stack development.

## 🚀 Tech Stack

| Technology                                             | Purpose                      |
| ------------------------------------------------------ | ---------------------------- |
| [Laravel 13](https://laravel.com/)                     | Backend framework            |
| [PHP 8.3+](https://www.php.net/)                       | Backend language             |
| [Laravel AI SDK](https://laravel.com/docs/13.x/ai-sdk) | AI integration               |
| [Google Gemini](https://ai.google.dev/)                | AI model provider            |
| [React 19](https://react.dev/)                         | Frontend library             |
| [Inertia.js 3](https://inertiajs.com/)                 | Frontend/backend integration |
| [AI SDK React](https://ai-sdk.dev/)                    | Chat interface and streaming |
| [Tailwind CSS 4](https://tailwindcss.com/)             | Styling                      |
| [Vite](https://vite.dev/)                              | Frontend tooling             |

## ⚡ Getting Started

Follow these steps to run Swali locally.

### Prerequisites

Make sure you have installed:

- PHP 8.3 or higher
- Composer
- Node.js and npm
- A database (SQLite or MySQL)
- A Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/khouloudhaddad/swali.git

cd swali
```

### 2. Install PHP dependencies

```bash
composer install
```

### 3. Configure environment variables

Create your environment file:

```bash
cp .env.example .env
```

Generate the application key:

```bash
php artisan key:generate
```

### 4. Configure Gemini

Get your API key from [Google AI Studio](https://aistudio.google.com/apikey).

Add your Gemini API key to the `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Make sure the Gemini provider is configured in `config/ai.php`.

**Important:** Never commit your API key or `.env` file to GitHub.

### 5. Configure the database

By default, the project environment example uses SQLite.

For SQLite:

```bash
touch database/database.sqlite
```

For MySQL, update your `.env` configuration:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=swali
DB_USERNAME=root
DB_PASSWORD=
```

Run the migrations:

```bash
php artisan migrate
```

### 6. Install frontend dependencies

```bash
npm install
```

### 7. Start the application

Open two terminals.

**Terminal 1 – Laravel backend**

```bash
php artisan serve
```

**Terminal 2 – Vite frontend**

```bash
npm run dev
```

Open the application at:

```text
http://127.0.0.1:8000
```

## 📁 Project Structure

```text
swali/
├── app/
│   ├── Http/
│   ├── Models/
│   └── ...
├── bootstrap/
├── config/
│   └── ai.php
├── database/
│   ├── migrations/
│   └── seeders/
├── resources/
│   ├── js/
│   └── views/
├── routes/
│   └── web.php
├── tests/
├── public/
├── composer.json
├── package.json
└── vite.config.ts
```

## 🧠 How It Works

Swali brings together three main components:

1. **Laravel:** Handles application logic, backend requests, and AI integration.
2. **Laravel AI SDK:** Provides a Laravel-native interface for communicating with AI providers such as Gemini.
3. **React `useChat`:** Manages the conversational frontend and interaction with the chat endpoint.

This architecture keeps AI processing on the backend while React handles the user-facing chat experience.

## 🔮 Future Improvements

Potential directions for extending Swali include:

- Conversation history and management.
- Multiple AI model providers.
- Markdown and code syntax highlighting.
- Chat streaming and improved response handling.
- User authentication and personalized conversations.
- File uploads and AI-powered document analysis.

## 👩‍💻 Author

**Khouloud Haddad Amamou**

- GitHub: [@khouloudhaddad](https://github.com/khouloudhaddad)
- Project: [Swali](https://github.com/khouloudhaddad/swali)

## 📄 License

This project is open-source. A license has not yet been specified in the repository.

---

<p align="center">
  Made with ❤️ using Laravel, React, and Gemini.
</p>
