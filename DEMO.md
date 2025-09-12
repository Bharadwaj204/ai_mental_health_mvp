# AI-Powered Mental Health Companion for Students - Demo Guide

## Quickstart

1. Clone the repository and checkout the `feature/mvp` branch.
2. Copy `.env.example` to `.env` and fill in the required environment variables:
   - `OPENAI_API_KEY`
   - `ENCRYPTION_KEY`
   - `DATABASE_URL`
   - `JWT_SECRET`
   - Optional: `PINECONE_API_KEY`
3. Run `docker-compose up` to start the backend, frontend, and database.
4. Access the frontend at `http://localhost:5173`.
5. Use the app to chat, upload voice, track mood, and access emergency resources.

## Features

- Empathetic AI chat powered by OpenAI GPT-4o-mini.
- Voice transcription with Whisper.
- Mood classification and tracking.
- Crisis detection with emergency hotlines.
- Vector search with in-memory or Pinecone vector store.
- Secure transcript encryption (AES-GCM).
- Mobile-friendly UI with disclaimers.

## Testing

- Run backend tests with `npm test` inside the backend directory.
- CI runs lint, build, and tests automatically.

## Notes

- This is not a medical service. If in crisis, use emergency resources.
- Audio uploads are validated for size and type.
- Rate limiting and CORS are enabled for security.

## Troubleshooting

- Ensure environment variables are set correctly.
- Check Docker containers are running with `docker ps`.
- Review logs for errors in backend and frontend containers.

## Contact

For issues or contributions, please open an issue or pull request on GitHub.
