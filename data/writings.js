export const WRITINGS = [
  {
    slug: "libuv-and-v8-engine",
    title: "Libuv & V8 Engine: How Node.js Works Under the Hood",
    category: "Backend & Internals",
    date: "2026",
    readTime: "6 min read",
    summary:
      "Breaking down how V8 executes JavaScript, how libuv manages the thread pool, and how the Event Loop phases keep Node.js non-blocking.",
    sections: [
      {
        heading: "1. The V8 Engine (JavaScript Execution)",
        body: "V8 is Google's open-source C++ engine that compiles JavaScript directly into machine code using Just-In-Time (JIT) compilation. It owns the Memory Heap (for object allocation and garbage collection) and the Call Stack (where synchronous JS runs one frame at a time). Because V8 is single-threaded, heavy I/O or blocking code would freeze everything—which is where libuv steps in.",
      },
      {
        heading: "2. Libuv & The Thread Pool",
        body: "Libuv is a C library that gives Node.js asynchronous I/O and cross-platform superpowers. While network I/O (HTTP, TCP) uses OS-level non-blocking sockets (epoll/kqueue/IOCP), operations that the OS cannot do asynchronously—like file system (fs) calls, crypto hashing, DNS lookup, and zlib compression—are offloaded to libuv's Thread Pool. By default, the pool has 4 worker threads (configurable via UV_THREADPOOL_SIZE up to 1024).",
      },
      {
        heading: "3. The Event Loop Phases",
        body: "Libuv runs an Event Loop that cycles through distinct phases in order. Between every phase, Node.js also drains the microtask queues (process.nextTick first, then resolved Promises).",
        points: [
          "Timers: Executes callbacks scheduled by setTimeout() and setInterval() whose thresholds have elapsed.",
          "Pending Callbacks: Runs I/O callbacks deferred to the next loop iteration (such as certain TCP system errors).",
          "Idle, Prepare: Used internally by libuv before moving into the poll phase.",
          "Poll: The heart of the loop—retrieves new I/O events and executes I/O-related callbacks (like fs.readFile or incoming requests). If the queue is empty, it waits here briefly until a timer is ready or a setImmediate() is scheduled.",
          "Check: Executes setImmediate() callbacks right after the poll phase completes.",
          "Close Callbacks: Handles cleanup callbacks like socket.on('close', ...).",
        ],
      },
      {
        heading: "Key Takeaway",
        body: "Node.js isn't truly single-threaded—your JavaScript execution is single-threaded, while libuv's OS async mechanisms and worker thread pool handle concurrency behind the scenes. Never block the main thread with heavy synchronous CPU loops.",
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
    title: "My College Journey: Exploring Everything to Capgemini & Beyond",
    category: "Personal & Career",
    date: "2026",
    readTime: "5 min read",
    summary:
      "How two years of experimenting with freelancing, editing, YouTube, and trading shaped my mindset—leading into placements, Capgemini, and the hunt for bigger opportunities.",
    sections: [
      {
        heading: "Years 1 & 2: The Exploration Phase",
        body: "I didn't spend my first two years of college locked into a single lane. I wanted to understand how the digital world and money actually work, so I experimented widely:",
        points: [
          "Freelancing & Video Editing: Learned how to deal with real clients, meet tight deadlines, and deliver creative work under pressure.",
          "YouTube: Understood content creation, consistency, audience retention, and storytelling from scratch.",
          "Investing & Trading: Built discipline around risk management, short-term market behavior, and keeping emotions out of decisions.",
        ],
      },
      {
        heading: "The Pivot: Going All-In on Software Engineering",
        body: "After exploring those paths, I realized I wanted to build scalable technology myself. I shifted my full focus toward placement preparation and real engineering—grinding Data Structures & Algorithms in Java, building full-stack MERN and Next.js applications, deploying production projects on AWS EC2, and contributing to open-source repositories.",
      },
      {
        heading: "Milestone: Selected at Capgemini",
        body: "All the consistency paid off when I cleared the hiring process and got selected for Capgemini. It was a huge validation that the pivot worked and gave me a solid foundation to stand on.",
      },
      {
        heading: "What's Next: Pushing for Greater Opportunities",
        body: "Getting placed isn't the finish line—it's the starting point. Right now, I'm continuing to sharpen my backend engineering, system design, and full-stack skills while actively looking for high-impact SDE roles and remote startup opportunities where I can ship meaningful products and grow even faster.",
      },
    ],
  },
  {
    slug: "2026-learnings",
    title: "2026 Learnings (Living Log)",
    category: "Notes",
    date: "Updated 2026",
    readTime: "Ongoing",
    summary:
      "A running list of technical lessons, engineering habits, and personal takeaways I'm adding throughout 2026.",
    sections: [
      {
        heading: "Engineering & Systems",
        body: "Add your manual notes here anytime by editing data/writings.js:",
        points: [
          "Understanding how runtimes work under the hood (V8 + libuv) makes debugging production bottlenecks 10x easier.",
          "Clean, readable PRs and small atomic commits matter just as much as writing clever code in open source.",
          "Deployment is half the project—configuring Nginx, PM2, and environment isolation teaches things localhost never will.",
        ],
      },
      {
        heading: "Mindset & Growth",
        body: "Personal reminders for the year:",
        points: [
          "Consistency beats intensity—showing up every day compounds faster than occasional bursts.",
          "Add your next learning right here...",
        ],
      },
    ],
  },
];