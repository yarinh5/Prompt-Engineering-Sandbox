# Prompt Engineering Sandbox

Hey there! Welcome to my Prompt Engineering Sandbox - a cozy little space where you can experiment with AI prompts, see how they perform, and organize them like a pro. Think of it as your personal playground for crafting the perfect prompts!

Whether you're just getting started with AI or you're a seasoned prompt engineer, this tool will help you create, test, and refine your prompts with ease. Built with love using React/Next.js and Node.js.

## What You Can Do

Here's what makes this sandbox special:

-  **Prompt Management**: Create, edit, and organize your prompts with categories and tags - no more messy spreadsheets!
-  **Real-time Execution**: Test your prompts instantly with different models and see results immediately
-  **Execution History**: Keep track of what worked and what didn't - learn from your experiments
-  **Model Configuration**: Fine-tune temperature, max tokens, and model selection to get the perfect response
-  **Evaluation Tools**: Rate your prompts and see which ones perform best
-  **Version Control**: Never lose a good prompt - track all your changes and iterations
-  **Beautiful UI**: Clean, Apple-inspired design that's easy on the eyes and fun to use

## The Tech Behind the Magic

I've put together a modern, reliable tech stack that makes everything run smoothly:

### Frontend (The Pretty Part)
- **Next.js 14** with App Router - because we love the latest and greatest
- **React 18** with TypeScript - for that sweet type safety
- **Tailwind CSS** - making everything look beautiful with utility classes
- **Framer Motion** - smooth animations that make the app feel alive
- **React Syntax Highlighter** - because code should look good too
- **React Markdown** - rendering AI responses beautifully

### Backend (The Brain)
- **Node.js** with Express - fast and reliable
- **File-based storage** (JSON files) - simple and effective for getting started
- **CORS** enabled - so your frontend and backend can talk to each other
- **Modular API** structure - clean and maintainable code

## Let's Get You Started!

Ready to dive in? Here's how to get everything up and running in just a few minutes:

### What You'll Need
- **Node.js 18+** (if you don't have it, grab it from [nodejs.org](https://nodejs.org))
- **npm or yarn** (comes with Node.js)

### Super Quick Setup

1. **Clone and install everything at once:**
```bash
git clone <repository-url>
cd prompt-engineering-sandbox
npm run install-all
```

2. **Start both servers with one command:**
```bash
npm run dev
```

That's it! The backend will start on port 5000 and the frontend on port 3000. Just open `http://localhost:3000` in your browser and you're ready to go!

### Manual Setup (If You're Feeling Fancy)

Prefer to do things step by step? No problem! Here's how to set up each part individually:

**Backend Setup:**
```bash
cd server
npm install
npm run dev
```

**Frontend Setup:**
```bash
cd client
npm install
npm run dev
```

This gives you more control, but honestly, the quick setup above works great too!

## How to Use It (It's Actually Pretty Fun!)

Once you've got everything running, here's how to make the most of your new prompt playground:

1. **Fire up your browser** and head to `http://localhost:3000`
2. **Click "New Prompt"** to start creating your first masterpiece
3. **Write your prompt** in the beautiful editor - don't worry, it has syntax highlighting!
4. **Play around** with different inputs and model parameters to see what happens
5. **Check out the results** and see how your prompt performed
6. **Organize everything** with categories and tags so you can find your best prompts later

Pro tip: Start with something simple, then experiment with different temperatures and token limits. You'll be amazed at how much difference small tweaks can make!

## API Endpoints (For the Curious Minds)

Want to integrate with other tools or build something cool? Here are all the endpoints you can use:

### Prompts
- `GET /api/prompts` - Grab all your prompts
- `POST /api/prompts` - Create a shiny new prompt
- `PUT /api/prompts/:id` - Update an existing prompt
- `DELETE /api/prompts/:id` - Say goodbye to a prompt
- `POST /api/prompts/:id/execute` - Run a prompt and see what happens
- `GET /api/prompts/:id/executions` - Check out the execution history

### Health Check
- `GET /api/health` - Make sure the server is feeling good

## Configuration (Time to Make It Yours!)

### Environment Variables

Create a `.env` file in the `server` directory with your settings:

```env
PORT=5000
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
```

### Connecting to Real AI Models

Right now, the sandbox uses simulated responses so you can test everything without burning through API credits. But when you're ready to connect to real AI models:

1. **Update the simulation function** in `server/index.js` 
2. **Add your API key** to the environment variables above
3. **Implement the actual API calls** to your favorite LLM provider

Don't worry - the simulated responses are pretty realistic and great for testing!

## Project Structure (A Peek Under the Hood)

Here's how everything is organized - it's actually pretty clean and logical:

```
prompt-engineering-sandbox/
├── client/                 # The beautiful frontend
│   ├── src/
│   │   ├── app/           # Next.js app router pages
│   │   ├── components/    # All the React components
│   │   ├── hooks/         # Custom hooks for data fetching
│   │   ├── lib/           # Utilities and API helpers
│   │   └── types/         # TypeScript type definitions
│   ├── package.json
│   └── tailwind.config.js
├── server/                 # The reliable backend
│   ├── data/              # Where your prompts live (JSON files)
│   ├── index.js           # The main server file
│   └── package.json
├── package.json           # Root package with handy scripts
└── README.md              # This file you're reading right now!
```

Everything is organized in a way that makes sense - frontend stuff in `client/`, backend stuff in `server/`, and shared scripts at the root. Clean and simple!

## Features in Detail (The Good Stuff!)

### Prompt Editor
- **Syntax highlighting** that makes your prompts look beautiful
- **Real-time character count** so you know exactly how much you're writing
- **Model parameter configuration** - tweak temperature, tokens, and more
- **Smart input validation** that catches errors before they become problems

### Execution Results
- **Rich response display** with full markdown support - see your results in all their glory
- **Detailed token usage stats** - know exactly what you're using
- **Complete execution history** with timestamps and metadata
- **Rating system** - mark your best prompts so you can find them later

### Prompt Management
- **Powerful search and filter** - find any prompt in seconds
- **Category-based organization** - keep things tidy and logical
- **Smart tagging system** - organize however makes sense to you
- **Version tracking** - never lose a good iteration

## Want to Contribute? We'd Love Your Help!

Found a bug? Have an awesome idea? Want to make something even better? Here's how you can help:

1. **Fork the repository** - make it yours for a bit
2. **Create a feature branch** - give your changes a nice home
3. **Make your magic happen** - code, design, whatever you're good at
4. **Add tests if you can** - help keep everything working smoothly
5. **Submit a pull request** - let's see what you've built!

We're all about making this tool better for everyone, so don't be shy!

## License

MIT License - basically means you can use it, modify it, and share it freely. See the LICENSE file for the full details.

## Need Help? We've Got Your Back!

Running into issues or have questions? Here's how to get help:

- **Create an issue** in the repository - we'll see it and help you out
- **Check the documentation** - you might find the answer right here
- **Review the API endpoints** - sometimes the code tells the story better than docs

## Thanks for Being Here!

**Built with love for the AI community**

Thanks for checking out this project! Whether you're just starting your AI journey or you're a seasoned prompt engineer, I hope this tool makes your life a little easier and your prompts a lot better. 

Happy prompt engineering!
