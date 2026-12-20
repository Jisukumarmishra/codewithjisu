export const WRITINGS = [
   {
  slug: "libuv-and-v8-engine",
  title: "Libuv & V8 Engine: How Node.js Works Under the Hood",
  category: "Backend & Internals",
  date: "2026",
  readTime: "7 min read",
  summary:
    "A crisp breakdown of V8's multi-tier JIT engine, libuv's 3 core components, the 4 Event Loop phases, and why Node.js isn't strictly single-threaded.",
  sections: [
    {
      heading: "1. Inside the V8 Engine (How JS Runs at Near-Native Speed)",
      body: "Interpreted languages run line by line, while compiled languages convert high-level code into machine code upfront. Google's V8 engine (written in C++) combines both via Just-In-Time (JIT) compilation. It manages the Memory Heap (with a generational Garbage Collector) and the single-threaded Call Stack.",
      points: [
        "Ignition (Interpreter): Parses JS into an AST, generates bytecode, and starts executing immediately.",
        "Sparkplug & Maglev (Mid-Tier Compilers): Quickly turn bytecode into faster native code before full optimization kicks in.",
        "TurboFan (Optimizing Compiler): Compiles 'hot' (frequently run) code into peak machine code. If runtime assumptions break (e.g., changing variable types), it triggers deoptimization and falls back to bytecode.",
        "Hidden Classes & Inline Caching: V8 secretly assigns internal 'shapes' (Maps) to objects. Creating objects with the same properties in the same order lets V8 skip slow dictionary lookups and access memory at near C++ speed.",
      ],
    },
    {
      heading: "2. Inside Libuv: The 3 Core Components",
      body: "Because V8 is single-threaded, heavy I/O would freeze your app. Libuv (a C library) gives Node.js non-blocking, cross-platform superpowers through 3 components:",
      points: [
        "Event Loop: Checks if the Call Stack is empty and schedules waiting callbacks from the queues into execution.",
        "Callback / Priority Queue: Holds async callbacks waiting for the Global Execution Context (GEC) to finish before running in priority order.",
        "Thread Pool: A set of background worker threads that handle blocking tasks off the main thread.",
      ],
    },
    {
      heading: "3. The Event Loop: 4 Phases, Microtasks & Ticks",
      body: "Never judge Node.js execution order by line position—it follows internal phases and priorities. One full cycle of the Event Loop is called 1 Tick. Before the first phase—and before every single phase—Node.js always drains two microtask queues in order: process.nextTick() first, then Promise callbacks.",
      points: [
        "1. Timers: Runs callbacks from setTimeout() and setInterval().",
        "2. Poll (Major Phase): Handles I/O callbacks—incoming connections, API calls, and file reads. If there is nothing to do, the Event Loop pauses and waits right here.",
        "3. Check: Runs setImmediate() callbacks right after the Poll phase.",
        "4. Close: Runs cleanup callbacks like socket.on('close', ...).",
      ],
    },
    {
      heading: "4. The Thread Pool (Default Size: 4)",
      body: "Blocking work like file reading (fs), crypto, dns.lookup(), and custom async tasks cannot run on the main thread without freezing the app. Libuv offloads them to its Thread Pool, which has 4 worker threads by default (tunable via UV_THREADPOOL_SIZE).",
    },
    {
      heading: "5. Is Node.js Single-Threaded or Multi-Threaded?",
      body: "It depends on your code. Purely synchronous code runs single-threaded on V8's main thread. The moment your code uses async operations, Node.js delivers multi-threaded performance behind the scenes via libuv's Thread Pool and OS-level async I/O.",
    },
  ],
},
  {
    slug: "nlp-learning-journey",
    title: "My NLP Learning Journey: From Raw Text to Vectors",
    category: "AI & NLP",
    date: "2026",
    readTime: "7 min read",
    summary:
      "Core concepts from my Natural Language Processing journey—from end-to-end pipelines and text preprocessing to Bag of Words, TF-IDF, and Word2Vec.",
    sections: [
      {
        heading: "1. What is NLP & The End-to-End Pipeline",
        body: "Natural Language Processing enables machines to read, understand, and generate human language. Building any real NLP system follows a structured pipeline:",
        points: [
          "Data Acquisition: Collecting raw text from datasets, APIs, web scraping, or databases.",
          "Text Preparation: Cleaning and normalizing noisy text so models don't get confused by formatting or symbols.",
          "Feature Engineering: Converting cleaned text into numerical vectors that ML/DL models can process.",
          "Modelling & Evaluation: Training classifiers or sequence models and evaluating them with accuracy, F1-score, or perplexity.",
          "Deployment & Monitoring: Serving the model via APIs and tracking drift over time.",
        ],
      },
      {
        heading: "2. Text Preprocessing Essentials",
        body: "Raw text from the real world is messy. Before vectorization, we clean it step by step:",
        points: [
          "Lowercasing & Noise Removal: Standardizing case and stripping HTML tags, URLs, and unnecessary punctuation.",
          "Stopword Removal & Spelling Normalization: Filtering high-frequency filler words (like 'the', 'is', 'and') when they add no semantic value, and handling slang or chat abbreviations.",
          "Tokenization: Splitting paragraphs into sentences or individual words (tokens).",
          "Stemming vs. Lemmatization: Stemming crudely chops word endings (fast, e.g., 'running' → 'run', sometimes producing non-words), while Lemmatization uses vocabulary and grammar to return the true dictionary root word (slower, cleaner).",
        ],
      },
      {
        heading: "3. Text Representation (Turning Words into Numbers)",
        body: "Machine learning models only understand numbers, so choosing the right text representation makes or breaks performance:",
        points: [
          "One-Hot Encoding: Represents each word as a binary vector of vocabulary size. Simple, but creates huge sparse matrices and captures zero semantic meaning.",
          "Bag of Words (BoW): Counts how many times each vocabulary word appears in a document. Great baseline for spam detection and sentiment analysis, though it ignores word order.",
          "N-Grams: Extends BoW by grouping consecutive words (bigrams, trigrams) so phrases like 'not good' keep their context instead of splitting into 'not' and 'good'.",
          "TF-IDF (Term Frequency – Inverse Document Frequency): Weighs words by how important they are to a specific document relative to the entire corpus—down-weighting common words and highlighting rare, informative terms.",
          "Word2Vec (CBOW & Skip-Gram): Learns dense, low-dimensional embeddings where semantically similar words sit close together in vector space (capturing relationships like King - Man + Woman ≈ Queen).",
        ],
      },
    ],
  },
   {
  slug: "my-college-journey",
  title: "My College Journey: Trying Everything Before Finding My Direction",
  category: "Personal & Career",
  date: "2026",
  readTime: "5 min read",
  summary:
    "From teaching students and editing videos to travelling, investing, and eventually falling in love with coding. A little story about how I spent my college years figuring out what I really wanted to do with my life.",
  sections: [
    {
      heading: "First Year: I Had No Idea What I Wanted to Do",
      body: "When I entered college, I honestly had no idea what I wanted to do with my life. Like most students, I had dreams of becoming successful and earning my own money, but I had absolutely no idea how to get there. So, I decided to try whatever interested me. I started exploring content creation and also worked as a Doubt Expert at Vedantu, where I helped students understand concepts and solve their doubts. Teaching was an interesting experience for me. Sometimes, I had to explain the same concept in completely different ways until a student finally understood it. That experience improved my communication skills, taught me patience, and helped me become more comfortable talking to people. It also gave me the satisfaction of earning something through my own efforts.",
    },
    {
      heading: "Trying New Things and Earning My Own Money",
      body: "By the next semester, my curiosity had taken me in a completely different direction. I started learning video editing, exploring freelancing, and developing an interest in investing and trading. I spent hours learning things that had absolutely nothing to do with my college syllabus. Some things worked out, some didn't, and a few helped me earn money along the way. There was something special about being able to spend money that I had earned myself. I was learning, making mistakes, enjoying life, and slowly understanding how the world outside college worked. Somewhere between all these experiments, I was also discovering things about myself.",
    },
    {
      heading: "A Small Academic Win That Meant a Lot to Me",
      body: "As I entered my second year, something happened that I was genuinely proud of. My first-year CGPA was good enough to make me eligible for a branch change, and I successfully moved into the Core Computer Science and Engineering branch. It was one of my biggest academic achievements in college at that point. The funny part is that even after getting into the branch I wanted, I still wasn't particularly serious about coding.",
    },
    {
      heading: "Second Year: Living the College Life",
      body: "If someone asked me which year of college I enjoyed the most, I would probably say my second year. Academics took a bit of a back seat, and I spent more time making memories, travelling, exploring different interests, and earning money whenever I could. I visited places across Rajasthan, went to Mathura, Vrindavan, Akshardham, and several other places. Those trips, random plans, conversations, and little moments are some of the things I will remember long after college ends. Looking back, I spent almost two years exploring video editing, freelancing, investing, trading, content creation, and teaching. Basically, I did almost everything a Computer Science student could do, except coding.",
    },
    {
      heading: "Third Year: It Was Time to Get Serious",
      body: "As my third year approached, a few personal circumstances made me think seriously about my future. Placements were getting closer, and I could no longer keep postponing the question of what I wanted to do after college. I decided to put my other interests on hold and give my complete attention to software engineering and placement preparation. Starting at that point wasn't easy. I knew that many students had already spent the last two years coding, while I was still figuring out where to begin. There were moments when I wondered whether I had started too late. But thinking about the time I had already spent wasn't going to help me, so I started with what I could do that day.",
    },
    {
      heading: "From Struggling With Problems to a 365-Day Streak",
      body: "I started learning Data Structures and Algorithms in Java through Kunal Kushwaha's lectures. Gradually, I explored competitive programming and learned the fundamentals through CSES, Codeforces, and CodeChef. Alongside problem-solving, I started learning the MERN stack through Akshay Saini's courses. Initially, even relatively simple problems could take me hours to understand. There were days when I felt confident about my progress and days when a single problem made me question everything I had learned. Still, I kept showing up. By the end of my third year, I had completed my MERN stack learning journey and achieved something that meant a lot to me personally — a 365-day streak on LeetCode. For someone who had barely touched coding during the first two years of college, solving problems every single day for an entire year felt like a big achievement. More than anything, it showed me that I was capable of staying committed to something for a long time.",
    },
    {
      heading: "How I Discovered Open Source",
      body: "While learning from Kunal Kushwaha, I also came across his personal journey and read about how open source played such an important role in building his career. That made me curious about the world of software development beyond tutorials, personal projects, and coding platforms. I wanted to understand how developers from different parts of the world worked together to build something that people actually used. So, I started exploring open source. Reading unfamiliar codebases, understanding issues, and contributing to existing projects was a completely different learning experience for me. Currently, I contribute to projects across multiple open-source organizations, and I'm still learning something new with every contribution.",
    },
    {
      heading: "Where I Am Today",
      body: "As I write this, I'm a final-year Computer Science student preparing for placements and looking for the right opportunity to begin my professional career. I'm spending my time improving my problem-solving skills, exploring backend engineering and system design, building projects, and contributing to open source. I still have a lot to learn, and honestly, I don't have everything figured out yet. But compared to the person who entered college a few years ago, I have a much clearer understanding of what I enjoy doing and where I want to grow. For now, I'm excited to see where this journey takes me.",
    },
    {
      heading: "If I Could Go Back and Talk to My First-Year Self",
      body: "I would probably tell him to keep exploring, but to start a little earlier. One thing I've learned throughout my college journey is that it's completely okay to have no idea what you want to do with your life. You don't have to restrict yourself to a particular field just because everyone around you seems to be doing it. If you haven't found something you genuinely enjoy or feel you're good at, give yourself the freedom to try different things. You might discover your passion in the most unexpected place. Just make sure you start early enough to give yourself time to explore, make mistakes, change your mind, and eventually make a thoughtful decision. When you leave everything until the last moment, pressure and circumstances can end up making those decisions for you. And sometimes, you have to live with those decisions for much longer than you expected.",
    },
    {
      heading: "Before You Go...",
      body: "Sometimes I wonder where I would have been today if I had started coding in my first year. Maybe I would have been a better programmer by now. But then again, I might have missed out on so many experiences that helped shape the person I am today. Teaching helped me communicate, freelancing taught me responsibility, investing taught me patience, travelling gave me memories, and coding taught me consistency. I don't regret taking a little longer to find my direction. After all, I was also growing up along the way. Thank you for taking the time to read a little part of my life. And if you're someone who's still trying to figure things out, I hope my story makes you feel a little less alone.",
    },
  ],
},
 {
  slug: "2026-learnings",
  title: "Things 2026 Taught Me",
  category: "Life & Reflections",
  date: "December 20, 2026",
  readTime: "4 min read",
  summary:
    "As 2026 comes to an end, I wanted to take a moment to write down a few things this year taught me about consistency, time, people, curiosity, health, and life.",
  sections: [
    {
     heading: "Before This Year Ends...",
     body: "Today is December 20, 2026. With just a 10 days left before we step into 2027 with new energy and motivation, I wanted to take a moment to reflect on what this year taught me. Some lessons came from achievements, some from mistakes, and a few from simply experiencing life.",
   },{
  heading: "01. Obsession With Consistency Beats Almost Everything",
  body: "If there's one thing 2026 taught me, it's to stay consistent and refuse to give up. During my college training program, there were days when even understanding advanced DP and graph problems felt overwhelming. But I kept showing up, and slowly, things started making sense. We often underestimate what we can become in a year because we're too busy looking for results in a week.",
},
    
    {
      heading: "02. Time Is Your Biggest Asset",
      body: "This year, I became a little more conscious about where and, more importantly, with whom I spend my time. You can earn money again, rebuild something you've lost, and find new opportunities, but you can never get back the time you've already given away. Be very particular about who deserves your time, your attention, and your energy. You don't have to be available for everyone all the time. Spend time with people who genuinely care about you, respect your presence, and make your life a little better. At the end of the day, it's your time, and you should be the one deciding where it goes.",
    },
    {
      heading: "03. Show Up Every Single Day",
      body: "Some days, you'll feel like you can achieve anything in the world. On other days, even getting started will feel like a task. And that's completely fine. You don't have to give your 100% every single day. Some days, your 20% might be everything you have to offer. Give that 20% and be proud of yourself for showing up. Solve one problem, read a few pages, write a few lines of code, or learn one small thing. Whatever it is, just keep the connection with your goal alive. A bad day doesn't have to turn into a bad week.",
    },
    {
      heading: "04. Keep Your Curiosity Alive",
      body: "One thing I never want to lose as I grow older is my curiosity. The habit of asking why something happens, how something works, and what would happen if I tried doing it differently. Somewhere between deadlines, placements, responsibilities, and chasing goals, we often forget how enjoyable it is to learn something simply because we're curious about it. A lot of the things I know today started with a random question in my head. Follow those questions. Explore things even when they have nothing to do with your career. You never know where a little curiosity might take you.",
    },
    {
      heading: "05. Don't Wait for the Perfect Partner",
      body: "Want to start something? Start it. Want to learn something? Start learning. Want to go somewhere? Go. We often delay so many things simply because we're waiting for someone to join us. A friend to start a project with, someone to go to the gym with, or a person who shares the same ambitions. I realized that if I kept waiting for the right people to begin, I might end up waiting for a very long time. Learn to start alone. Learn to enjoy your own company. As you move forward, you'll naturally have more opportunities to meet people who are walking in the same direction as you.",
    },
    {
      heading: "06. You Don't Have to Figure Everything Out in One Day",
      body: "Sometimes, I get so excited about improving my life that I want to fix everything at once. Wake up early, exercise, eat healthy, solve more problems, build projects, learn new technologies, read books, and somehow manage everything perfectly from tomorrow morning. And then, a few days later, it all becomes overwhelming. This year taught me to slow down a little. Build one habit at a time. Give yourself enough time to understand things, make mistakes, and improve. You have an entire life ahead of you. You don't have to become the person you want to be overnight.",
    },
    {
      heading: "07. Take Care of the Person Behind All Those Dreams",
      body: "While chasing a better career, better opportunities, and a better future, it's very easy to forget about the person who is going to experience all of it. Your health deserves just as much attention as your ambitions. Eat proper meals, include fruits in your diet, drink enough water, get some sunlight, go for a walk, exercise, and sleep well. Spending hours in front of a laptop and sacrificing sleep every night shouldn't be something to feel proud of. What's the point of working so hard for a future if you aren't healthy enough to enjoy it? Take care of yourself along the way.",
    },
    {
      heading: "A Little Note to My Future Self",
      body: "I don't know where I'll be when I read this again. Maybe I'll have achieved some of the things I'm currently dreaming about, or maybe life will have taken me somewhere completely unexpected. Whatever happens, I hope you're still curious, still learning, still taking care of yourself, and still finding happiness in the little things. I hope you haven't become so busy building a life that you've forgotten to live it. And if things haven't worked out the way you planned, remember that you've figured things out before. You'll figure them out again.",
    },
    {
      heading: "See You in 2027.",
      body: "2026, thank you for the lessons, the memories, the mistakes, the people, and all the little moments that made this year what it was. I'm walking into 2027 with a little more clarity, a little more patience, and a lot more faith in what consistent effort can do. And to anyone who made it this far, thank you for taking a few minutes of your time to read this. I hope the coming year brings you closer to the life you quietly dream about.",
    },
  ],
},
];