'use strict';


const QUESTION_BANK = [

  {
    level: 1, id: 1, isBoss: false,
    category: "PROGRAMMING",
    question: "What does 'OOP' stand for in software development?",
    options: ["Object-Oriented Programming", "Online Output Protocol", "Object Output Processing", "Optimized Operation Program"],
    answer: 0
  },
  {
    level: 1, id: 2, isBoss: false,
    category: "PROGRAMMING",
    question: "Which data structure operates on a LIFO (Last In, First Out) principle?",
    options: ["Queue", "Stack", "Linked List", "Tree"],
    answer: 1
  },
  {
    level: 1, id: 3, isBoss: false,
    category: "PROGRAMMING",
    question: "What is the time complexity of a binary search algorithm?",
    options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
    answer: 2
  },
  {
    level: 1, id: 4, isBoss: false,
    category: "PROGRAMMING",
    question: "In Python, which keyword is used to define a function?",
    options: ["function", "func", "def", "define"],
    answer: 2
  },
  {
    level: 1, id: 5, isBoss: false,
    category: "PROGRAMMING",
    question: "What does 'API' stand for?",
    options: ["Application Programming Interface", "Automated Process Integration", "Applied Protocol Index", "Async Process Instruction"],
    answer: 0
  },
  {
    level: 1, id: 6, isBoss: false,
    category: "PROGRAMMING",
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: ["#", "//", "/* */", "--"],
    answer: 1
  },
  {
    level: 1, id: 7, isBoss: false,
    category: "PROGRAMMING",
    question: "What is a 'variable' in programming?",
    options: ["A fixed constant value", "A named storage location in memory", "A type of loop construct", "A mathematical operator"],
    answer: 1
  },
  {
    level: 1, id: 8, isBoss: false,
    category: "PROGRAMMING",
    question: "Which programming paradigm treats functions as first-class citizens?",
    options: ["Procedural", "Object-Oriented", "Functional", "Declarative"],
    answer: 2
  },
  {
    level: 1, id: 9, isBoss: false,
    category: "PROGRAMMING",
    question: "What is 'recursion' in programming?",
    options: ["A loop that runs forever", "A function calling itself", "A class inheriting from another", "Reversing an array"],
    answer: 1
  },
  {
    level: 1, id: 10, isBoss: true,
    category: "PROGRAMMING — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ What is the output of `2 ** 10` in Python? (** is the exponentiation operator)",
    options: ["20", "1024", "512", "2048"],
    answer: 1,
    bossName: "SYNTAX.EXE"
  },

  // ──────── LEVEL 2: Hardware & Computer Architecture ────
  {
    level: 2, id: 11, isBoss: false,
    category: "HARDWARE",
    question: "What does 'CPU' stand for?",
    options: ["Central Processing Unit", "Core Power Unit", "Computed Protocol Utility", "Central Power Upload"],
    answer: 0
  },
  {
    level: 2, id: 12, isBoss: false,
    category: "HARDWARE",
    question: "Which type of memory is volatile and loses its data when power is cut?",
    options: ["SSD", "HDD", "ROM", "RAM"],
    answer: 3
  },
  {
    level: 2, id: 13, isBoss: false,
    category: "HARDWARE",
    question: "What is the primary function of the GPU?",
    options: ["Storing files long-term", "Handling network packets", "Processing graphical data and parallel computation", "Managing power supply"],
    answer: 2
  },
  {
    level: 2, id: 14, isBoss: false,
    category: "HARDWARE",
    question: "What does 'BIOS' stand for?",
    options: ["Binary Input/Output System", "Basic Input/Output System", "Base Integrated Operating Software", "Built-In Operating Sequence"],
    answer: 1
  },
  {
    level: 2, id: 15, isBoss: false,
    category: "HARDWARE",
    question: "Which storage technology offers faster read/write speeds: HDD or SSD?",
    options: ["HDD", "SSD", "They are equal", "Depends on the OS"],
    answer: 1
  },
  {
    level: 2, id: 16, isBoss: false,
    category: "HARDWARE",
    question: "What is the purpose of a CPU cache?",
    options: ["Backup storage for files", "Speed up access to frequently used data", "Connect to the internet", "Cool down the processor"],
    answer: 1
  },
  {
    level: 2, id: 17, isBoss: false,
    category: "HARDWARE",
    question: "What does 'USB' stand for?",
    options: ["Unified Serial Bus", "Universal System Bridge", "Universal Serial Bus", "Unified System Byte"],
    answer: 2
  },
  {
    level: 2, id: 18, isBoss: false,
    category: "HARDWARE",
    question: "In a computer, what does the motherboard primarily do?",
    options: ["Generates electricity for all components", "Stores the operating system", "Connects all hardware components together", "Processes all graphics"],
    answer: 2
  },
  {
    level: 2, id: 19, isBoss: false,
    category: "HARDWARE",
    question: "How many bits are in 1 byte?",
    options: ["4", "16", "8", "32"],
    answer: 2
  },
  {
    level: 2, id: 20, isBoss: true,
    category: "HARDWARE — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ A CPU is described as '4 cores, 8 threads.' Which technology enables a single physical core to handle 2 threads simultaneously?",
    options: ["Overclocking", "Hyper-Threading (SMT)", "Turbo Boost", "Cache Prefetching"],
    answer: 1,
    bossName: "BIOS.ROM"
  },

  // ──────── LEVEL 3: Networking ──────────────────────────
  {
    level: 3, id: 21, isBoss: false,
    category: "NETWORKING",
    question: "What does 'IP' stand for in IP address?",
    options: ["Internal Protocol", "Internet Protocol", "Interface Point", "Integrated Path"],
    answer: 1
  },
  {
    level: 3, id: 22, isBoss: false,
    category: "NETWORKING",
    question: "Which protocol is used to send email?",
    options: ["FTP", "HTTP", "SMTP", "SSH"],
    answer: 2
  },
  {
    level: 3, id: 23, isBoss: false,
    category: "NETWORKING",
    question: "What does 'DNS' stand for?",
    options: ["Dynamic Network System", "Domain Name System", "Direct Node Server", "Digital Network Service"],
    answer: 1
  },
  {
    level: 3, id: 24, isBoss: false,
    category: "NETWORKING",
    question: "Which layer of the OSI model handles end-to-end communication (TCP/UDP)?",
    options: ["Network Layer", "Session Layer", "Transport Layer", "Application Layer"],
    answer: 2
  },
  {
    level: 3, id: 25, isBoss: false,
    category: "NETWORKING",
    question: "What is the maximum number of IP addresses in IPv4?",
    options: ["About 4.3 billion", "About 4.3 million", "Unlimited", "About 65,000"],
    answer: 0
  },
  {
    level: 3, id: 26, isBoss: false,
    category: "NETWORKING",
    question: "What does a 'router' do in a network?",
    options: ["Filters spam emails", "Connects devices locally via cables", "Forwards packets between networks", "Encrypts all data in transit"],
    answer: 2
  },
  {
    level: 3, id: 27, isBoss: false,
    category: "NETWORKING",
    question: "Which port does HTTPS use by default?",
    options: ["80", "21", "25", "443"],
    answer: 3
  },
  {
    level: 3, id: 28, isBoss: false,
    category: "NETWORKING",
    question: "What is a 'subnet mask' used for?",
    options: ["Encrypting network traffic", "Dividing an IP address into network and host portions", "Speeding up DNS lookups", "Managing firewall rules"],
    answer: 1
  },
  {
    level: 3, id: 29, isBoss: false,
    category: "NETWORKING",
    question: "What does 'VPN' stand for?",
    options: ["Virtual Private Network", "Very Protected Node", "Virtual Public Network", "Verified Protocol Network"],
    answer: 0
  },
  {
    level: 3, id: 30, isBoss: true,
    category: "NETWORKING — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ In TCP/IP, the 'three-way handshake' for establishing a connection uses which sequence of messages?",
    options: ["ACK → SYN → FIN", "SYN → SYN-ACK → ACK", "REQ → RES → CON", "INIT → CONFIRM → DONE"],
    answer: 1,
    bossName: "PACKET.DAT"
  },

  // ──────── LEVEL 4: Cybersecurity ───────────────────────
  {
    level: 4, id: 31, isBoss: false,
    category: "CYBERSECURITY",
    question: "What type of malware encrypts files and demands payment to restore them?",
    options: ["Spyware", "Adware", "Ransomware", "Rootkit"],
    answer: 2
  },
  {
    level: 4, id: 32, isBoss: false,
    category: "CYBERSECURITY",
    question: "What does 'SQL Injection' attack target?",
    options: ["Operating system kernel", "Database queries via user input", "Network hardware", "Encryption keys"],
    answer: 1
  },
  {
    level: 4, id: 33, isBoss: false,
    category: "CYBERSECURITY",
    question: "What is 'phishing'?",
    options: ["A network speed test", "Stealing credentials via deceptive communications", "Brute-forcing a password", "Scanning open ports"],
    answer: 1
  },
  {
    level: 4, id: 34, isBoss: false,
    category: "CYBERSECURITY",
    question: "What does 'HTTPS' provide over HTTP?",
    options: ["Faster page loads", "Offline access to websites", "Encrypted and authenticated communication", "Automatic compression"],
    answer: 2
  },
  {
    level: 4, id: 35, isBoss: false,
    category: "CYBERSECURITY",
    question: "What is 'two-factor authentication' (2FA)?",
    options: ["Using two passwords", "Verifying identity with two separate methods", "Encrypting data twice", "Logging in from two devices"],
    answer: 1
  },
  {
    level: 4, id: 36, isBoss: false,
    category: "CYBERSECURITY",
    question: "A 'zero-day vulnerability' refers to:",
    options: ["A bug fixed in zero days", "A flaw unknown to the software vendor with no patch available", "A server with zero uptime", "A test environment with no data"],
    answer: 1
  },
  {
    level: 4, id: 37, isBoss: false,
    category: "CYBERSECURITY",
    question: "What is a 'firewall' used for?",
    options: ["Cooling server rooms", "Monitoring and filtering network traffic based on rules", "Encrypting hard drives", "Compressing files for storage"],
    answer: 1
  },
  {
    level: 4, id: 38, isBoss: false,
    category: "CYBERSECURITY",
    question: "Which hashing algorithm is considered BROKEN and insecure for password storage?",
    options: ["bcrypt", "Argon2", "SHA-256", "MD5"],
    answer: 3
  },
  {
    level: 4, id: 39, isBoss: false,
    category: "CYBERSECURITY",
    question: "What is a 'DDoS' attack?",
    options: ["Deleting files from a server", "Overwhelming a service with traffic from many sources", "Intercepting private messages", "Installing a hidden backdoor"],
    answer: 1
  },
  {
    level: 4, id: 40, isBoss: true,
    category: "CYBERSECURITY — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ In cryptography, what does an asymmetric encryption system use to encrypt and decrypt data?",
    options: ["Same key for both operations", "Two physically separate computers", "A public key to encrypt and a private key to decrypt", "A shared password phrase"],
    answer: 2,
    bossName: "ZERO_DAY.EXE"
  },

  // ──────── LEVEL 5: Artificial Intelligence ─────────────
  {
    level: 5, id: 41, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "What is 'machine learning' a subset of?",
    options: ["Quantum Computing", "Artificial Intelligence", "Data Engineering", "Blockchain"],
    answer: 1
  },
  {
    level: 5, id: 42, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "What type of neural network is most commonly used for image recognition?",
    options: ["RNN (Recurrent Neural Network)", "CNN (Convolutional Neural Network)", "GAN (Generative Adversarial Network)", "Transformer"],
    answer: 1
  },
  {
    level: 5, id: 43, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "In supervised learning, what do you need to train a model?",
    options: ["Only test data with no labels", "Labeled training data with input-output pairs", "Unlabeled data clusters", "A pre-trained model only"],
    answer: 1
  },
  {
    level: 5, id: 44, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "What is 'overfitting' in a machine learning model?",
    options: ["The model has too few parameters", "The model performs well on training data but poorly on new data", "The model trains too slowly", "The model ignores all training data"],
    answer: 1
  },
  {
    level: 5, id: 45, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "What does 'NLP' stand for in AI?",
    options: ["Neural Learning Protocol", "Network Layer Processing", "Natural Language Processing", "Non-Linear Programming"],
    answer: 2
  },
  {
    level: 5, id: 46, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "What is a 'Large Language Model' (LLM)?",
    options: ["A database of large text files", "A deep learning model trained on vast text data to understand and generate language", "A compiler for a new programming language", "A high-speed network router"],
    answer: 1
  },
  {
    level: 5, id: 47, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "Which algorithm is used in reinforcement learning to find optimal actions?",
    options: ["K-Means Clustering", "Linear Regression", "Q-Learning", "Principal Component Analysis"],
    answer: 2
  },
  {
    level: 5, id: 48, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "What does 'GAN' stand for?",
    options: ["General Algorithm Node", "Generative Adversarial Network", "Graph Attention Network", "Gradient Accumulation Node"],
    answer: 1
  },
  {
    level: 5, id: 49, isBoss: false,
    category: "ARTIFICIAL INTELLIGENCE",
    question: "The architecture behind models like GPT and BERT is called:",
    options: ["Recurrent Network", "Convolutional Network", "Transformer", "Autoencoder"],
    answer: 2
  },
  {
    level: 5, id: 50, isBoss: true,
    category: "AI — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ In a neural network, what is the role of the 'activation function'?",
    options: ["It loads the training dataset", "It introduces non-linearity, allowing networks to learn complex patterns", "It shuffles the training data", "It calculates the final prediction only"],
    answer: 1,
    bossName: "NEURAL.CORE"
  },

  // ──────── LEVEL 6: Operating Systems ───────────────────
  {
    level: 6, id: 51, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "What is the 'kernel' of an operating system?",
    options: ["The user interface", "The core that manages hardware and system processes", "The file manager application", "The network driver"],
    answer: 1
  },
  {
    level: 6, id: 52, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "Which command in Linux lists files in a directory?",
    options: ["dir", "ls", "list", "show"],
    answer: 1
  },
  {
    level: 6, id: 53, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "What does a 'process scheduler' do in an OS?",
    options: ["Defragments the disk", "Decides which process gets CPU time and when", "Manages network connections", "Updates system drivers"],
    answer: 1
  },
  {
    level: 6, id: 54, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "What is 'virtual memory'?",
    options: ["Memory inside a virtual machine only", "Using disk space as an extension of RAM", "A type of RAM with no physical chips", "Cloud-based memory storage"],
    answer: 1
  },
  {
    level: 6, id: 55, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "In Linux file permissions, what does 'chmod 777' grant?",
    options: ["Read only for everyone", "Read/write/execute for owner, group, and others", "Admin-only access", "Executable for root only"],
    answer: 1
  },
  {
    level: 6, id: 56, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "What is a 'deadlock' in operating systems?",
    options: ["A system that boots too slowly", "A situation where two or more processes wait for each other indefinitely", "A corrupted boot sector", "A full disk drive"],
    answer: 1
  },
  {
    level: 6, id: 57, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "Which Windows utility shows running processes and resource usage?",
    options: ["File Explorer", "Task Manager", "Registry Editor", "Disk Manager"],
    answer: 1
  },
  {
    level: 6, id: 58, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "What does 'POSIX' define?",
    options: ["A graphics rendering standard", "A portable operating system interface standard for Unix-like systems", "A specific Linux distribution", "A network routing protocol"],
    answer: 1
  },
  {
    level: 6, id: 59, isBoss: false,
    category: "OPERATING SYSTEMS",
    question: "What is the difference between a process and a thread?",
    options: ["They are identical", "A process is an independent program; a thread is a lightweight execution unit within a process", "A thread runs on a separate CPU", "Processes are faster than threads"],
    answer: 1
  },
  {
    level: 6, id: 60, isBoss: true,
    category: "OPERATING SYSTEMS — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ In Linux, which command would you use to view the manual/documentation for another command?",
    options: ["help", "info", "man", "doc"],
    answer: 2,
    bossName: "KERNEL.SYS"
  },

  // ──────── LEVEL 7: Databases ───────────────────────────
  {
    level: 7, id: 61, isBoss: false,
    category: "DATABASES",
    question: "What does 'SQL' stand for?",
    options: ["Structured Query Language", "Simple Query Logic", "System Queue Link", "Sequential Query Library"],
    answer: 0
  },
  {
    level: 7, id: 62, isBoss: false,
    category: "DATABASES",
    question: "Which SQL clause is used to filter rows?",
    options: ["ORDER BY", "GROUP BY", "WHERE", "HAVING"],
    answer: 2
  },
  {
    level: 7, id: 63, isBoss: false,
    category: "DATABASES",
    question: "What is a 'primary key' in a relational database?",
    options: ["The most important table", "A unique identifier for each row in a table", "The first column of a table", "An encrypted field"],
    answer: 1
  },
  {
    level: 7, id: 64, isBoss: false,
    category: "DATABASES",
    question: "Which database type stores data as key-value, document, or graph formats?",
    options: ["Relational Database", "NoSQL Database", "SQL Database", "Flat-file Database"],
    answer: 1
  },
  {
    level: 7, id: 65, isBoss: false,
    category: "DATABASES",
    question: "What is database 'normalization'?",
    options: ["Backing up the database", "Converting data to lowercase", "Organizing data to reduce redundancy and improve integrity", "Encrypting database files"],
    answer: 2
  },
  {
    level: 7, id: 66, isBoss: false,
    category: "DATABASES",
    question: "What does an 'INDEX' in a database do?",
    options: ["Deletes duplicate rows", "Speeds up data retrieval by creating a searchable lookup structure", "Encrypts table columns", "Compresses large tables"],
    answer: 1
  },
  {
    level: 7, id: 67, isBoss: false,
    category: "DATABASES",
    question: "Which of these is a popular NoSQL database?",
    options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle DB"],
    answer: 2
  },
  {
    level: 7, id: 68, isBoss: false,
    category: "DATABASES",
    question: "What does 'ACID' stand for in database transactions?",
    options: ["Access, Control, Integrity, Durability", "Atomicity, Consistency, Isolation, Durability", "Automated, Cascading, Indexed, Data", "Async, Concurrent, Integrated, Dynamic"],
    answer: 1
  },
  {
    level: 7, id: 69, isBoss: false,
    category: "DATABASES",
    question: "What is a 'JOIN' in SQL?",
    options: ["Merging two databases into one file", "Combining rows from two or more tables based on a related column", "Adding a new column to a table", "Connecting to a remote database"],
    answer: 1
  },
  {
    level: 7, id: 70, isBoss: true,
    category: "DATABASES — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ Which SQL command is used to retrieve unique values from a column, eliminating duplicate results?",
    options: ["UNIQUE", "DISTINCT", "FILTER", "GROUP ONLY"],
    answer: 1,
    bossName: "QUERY.EXE"
  },

  // ──────── LEVEL 8: Web Development ─────────────────────
  {
    level: 8, id: 71, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "What does 'HTML' stand for?",
    options: ["HyperText Markup Language", "High Text Machine Language", "Hybrid Transfer Markup Logic", "HyperText Management Link"],
    answer: 0
  },
  {
    level: 8, id: 72, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "In CSS, what does 'z-index' control?",
    options: ["Font size of an element", "The stacking order of overlapping elements", "Zoom level of the browser", "The x-axis position of elements"],
    answer: 1
  },
  {
    level: 8, id: 73, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "What is the purpose of JavaScript's 'fetch()' API?",
    options: ["Load external CSS styles", "Make HTTP requests and handle responses asynchronously", "Render HTML templates", "Fetch files from local storage"],
    answer: 1
  },
  {
    level: 8, id: 74, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "What does 'REST' stand for in RESTful APIs?",
    options: ["Remote Execution State Transfer", "Representational State Transfer", "Reliable Endpoint Service Technology", "Recursive Entity State Transmission"],
    answer: 1
  },
  {
    level: 8, id: 75, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "Which HTTP method is used to UPDATE an existing resource?",
    options: ["GET", "POST", "DELETE", "PUT"],
    answer: 3
  },
  {
    level: 8, id: 76, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "What is the CSS 'Box Model'?",
    options: ["A 3D rendering technique", "Layout model defining content, padding, border, and margin of elements", "A JavaScript DOM structure", "A grid layout system"],
    answer: 1
  },
  {
    level: 8, id: 77, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "What does 'SPA' stand for in web development?",
    options: ["Server-Performed Application", "Single Page Application", "Static Page Architecture", "Scalable Public API"],
    answer: 1
  },
  {
    level: 8, id: 78, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "What is 'CORS' in web development?",
    options: ["A CSS animation library", "Cross-Origin Resource Sharing — a security mechanism for cross-domain requests", "A compression algorithm", "A routing protocol for web apps"],
    answer: 1
  },
  {
    level: 8, id: 79, isBoss: false,
    category: "WEB DEVELOPMENT",
    question: "Which JavaScript framework/library was created by Facebook?",
    options: ["Vue.js", "Angular", "Svelte", "React"],
    answer: 3
  },
  {
    level: 8, id: 80, isBoss: true,
    category: "WEB DEVELOPMENT — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ In JavaScript, what is the difference between `==` and `===`?",
    options: ["They are identical", "`==` checks value only (with coercion); `===` checks value AND type", "`===` is faster to execute", "`==` is only for numbers; `===` is for strings"],
    answer: 1,
    bossName: "DOM.GHOST"
  },

  // ──────── LEVEL 9: Cloud Computing ─────────────────────
  {
    level: 9, id: 81, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "What does 'SaaS' stand for?",
    options: ["Software as a Service", "System as a Server", "Storage and a Service", "Secure Application Suite"],
    answer: 0
  },
  {
    level: 9, id: 82, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "Which of these is a major cloud service provider?",
    options: ["Oracle Linux", "Ubuntu Server", "AWS (Amazon Web Services)", "VMware Fusion"],
    answer: 2
  },
  {
    level: 9, id: 83, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "What is 'containerization' in cloud computing?",
    options: ["Shipping servers in physical containers", "Packaging an app and its dependencies into isolated, portable units", "Encrypting cloud data at rest", "Splitting a database across multiple servers"],
    answer: 1
  },
  {
    level: 9, id: 84, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "What is 'Kubernetes' used for?",
    options: ["Writing backend API code", "Orchestrating and managing containerized applications at scale", "Designing database schemas", "Building frontend interfaces"],
    answer: 1
  },
  {
    level: 9, id: 85, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "What does 'IaaS' provide to the user?",
    options: ["Only the application layer", "Virtualized computing infrastructure over the internet", "Pre-built software as subscriptions", "Managed platforms for app deployment"],
    answer: 1
  },
  {
    level: 9, id: 86, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "What is 'serverless computing'?",
    options: ["Running code without any internet connection", "A model where the cloud provider manages servers; developers deploy functions only", "Computers with no physical hard drives", "A form of peer-to-peer computing"],
    answer: 1
  },
  {
    level: 9, id: 87, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "What is the primary benefit of cloud 'auto-scaling'?",
    options: ["Reducing cloud provider costs only", "Automatically adjusting resources up or down based on demand", "Eliminating the need for software updates", "Making all services free during low-traffic periods"],
    answer: 1
  },
  {
    level: 9, id: 88, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "What does 'CDN' stand for?",
    options: ["Cloud Data Node", "Content Delivery Network", "Central Domain Name", "Compressed Data Network"],
    answer: 1
  },
  {
    level: 9, id: 89, isBoss: false,
    category: "CLOUD COMPUTING",
    question: "Which company created Docker, the popular containerization platform?",
    options: ["Google", "Microsoft", "Docker Inc.", "Amazon"],
    answer: 2
  },
  {
    level: 9, id: 90, isBoss: true,
    category: "CLOUD COMPUTING — BOSS",
    question: "⚠️ BOSS FIGHT ⚠️ In cloud architecture, what is the key difference between 'horizontal scaling' and 'vertical scaling'?",
    options: ["Horizontal = add more powerful hardware; Vertical = add more servers", "Horizontal = add more server instances; Vertical = upgrade existing server resources", "They are the same concept", "Horizontal is only for databases; Vertical is for web servers"],
    answer: 1,
    bossName: "CLOUD.TITAN"
  },

  // ──────── LEVEL 10: FINAL LEVEL — Tech History & Advanced
  {
    level: 10, id: 91, isBoss: false,
    category: "TECH HISTORY",
    question: "Who is widely credited as the inventor of the World Wide Web?",
    options: ["Bill Gates", "Linus Torvalds", "Tim Berners-Lee", "Vint Cerf"],
    answer: 2
  },
  {
    level: 10, id: 92, isBoss: false,
    category: "ADVANCED CONCEPTS",
    question: "What is 'blockchain' technology fundamentally?",
    options: ["A centralized database managed by one company", "A distributed, immutable ledger of chained transaction records", "A type of encryption algorithm", "A new programming language"],
    answer: 1
  },
  {
    level: 10, id: 93, isBoss: false,
    category: "TECH HISTORY",
    question: "The first commercially successful web browser was called:",
    options: ["Internet Explorer", "Netscape Navigator", "Opera", "Mosaic"],
    answer: 1
  },
  {
    level: 10, id: 94, isBoss: false,
    category: "ADVANCED CONCEPTS",
    question: "What is 'quantum computing' advantage over classical computing?",
    options: ["It runs on lower electricity", "It uses qubits that can represent superpositions, solving certain problems exponentially faster", "It is immune to all hacking", "It requires no programming"],
    answer: 1
  },
  {
    level: 10, id: 95, isBoss: false,
    category: "TECH HISTORY",
    question: "Linux was first created by:",
    options: ["Richard Stallman", "Dennis Ritchie", "Linus Torvalds", "Ken Thompson"],
    answer: 2
  },
  {
    level: 10, id: 96, isBoss: false,
    category: "ADVANCED CONCEPTS",
    question: "What is 'Edge Computing'?",
    options: ["Coding at the edge of a code file", "Processing data near the source rather than in a central cloud", "Using only the outer CPUs in a cluster", "A Microsoft Azure-exclusive feature"],
    answer: 1
  },
  {
    level: 10, id: 97, isBoss: false,
    category: "TECH HISTORY",
    question: "The programming language C was created by:",
    options: ["Bjarne Stroustrup", "Dennis Ritchie", "James Gosling", "Guido van Rossum"],
    answer: 1
  },
  {
    level: 10, id: 98, isBoss: false,
    category: "ADVANCED CONCEPTS",
    question: "What is 'DevOps'?",
    options: ["A new programming framework", "A culture combining development and operations for faster software delivery", "A database management system", "An AI development platform"],
    answer: 1
  },
  {
    level: 10, id: 99, isBoss: false,
    category: "TECH HISTORY",
    question: "The first computer 'bug' was literally:",
    options: ["A software logic error typed by a programmer", "A moth found inside the Harvard Mark II computer", "A virus created by hackers", "A memory overflow error"],
    answer: 1
  },
  {
    level: 10, id: 100, isBoss: true,
    category: "FINAL BOSS",
    question: "⚠️ FINAL BOSS FIGHT ⚠️ In the context of computing, what is 'Moore's Law'?",
    options: [
      "Internet bandwidth doubles every 18 months",
      "The number of transistors on a chip doubles roughly every 2 years, driving exponential performance gains",
      "Software complexity doubles every year",
      "Hard drive storage capacity halves in price every decade"
    ],
    answer: 1,
    bossName: "SYSTEM.FINAL"
  }
];

// ─── BUFF DEFINITIONS ───────────────────────────────────────
/**
 * Gacha buff pool. Each buff has an id, display info, and
 * a type key used by the state machine to apply effects.
 */
const BUFFS = [
  {
    id: 'shield',
    icon: '🛡️',
    name: 'PERISAI',
    desc: 'Kebal dari 1 jawaban salah',
    color: '#00F5FF'
  },
  {
    id: 'double_points',
    icon: '💎',
    name: 'POIN GANDA',
    desc: 'Dapatkan 200 poin tiap benar Jawaban',
    color: '#BF5FFF'
  },
  {
    id: 'extra_life',
    icon: '💖',
    name: 'NYAWA TAMBAHAN',
    desc: 'Mulai dengan nyawa +1 di level berikutnya',
    color: '#FF6B8A'
  },
  {
    id: 'fifty_fifty',
    icon: '✂️',
    name: '50:50',
    desc: 'Menghapus 2 pilihan jawaban pada satu pertanyaan',
    color: '#00FF94'
  }
];


let gameState = {
  currentLevel: 1,           // 1-10
  currentQuestionIndex: 0,   // 0-9 (index within the level's 10 questions)
  score: 0,                  // cumulative total score
  levelScore: 0,             // score earned this level only
  lives: 3,                  // current lives
  currentBuff: null,         // active buff object or null
  buffUsed: false,           // track if 50:50 buff was used this question
  shieldActive: false,       // track if shield blocked once
  completedLevels: new Set(),// which levels have been beaten
  pendingBuff: null,         // buff to apply for NEXT level (from gacha)
};

// ─── SCREEN MANAGER ─────────────────────────────────────────
const screens = {};
const SCREEN_IDS = ['menu','howto','levels','game','gacha','gameover','victory'];

function initScreens() {
  SCREEN_IDS.forEach(id => {
    screens[id] = document.getElementById(`screen-${id}`);
  });
}


function showScreen(targetId) {
  SCREEN_IDS.forEach(id => {
    screens[id].classList.remove('active');
  });
  // Small timeout lets CSS transition play nicely
  requestAnimationFrame(() => {
    screens[targetId].classList.add('active');
  });
}

// ─── LEVEL SELECTOR ─────────────────────────────────────────
function renderLevelGrid() {
  const grid = document.getElementById('levels-grid');
  grid.innerHTML = '';

  for (let lvl = 1; lvl <= 10; lvl++) {
    const card = document.createElement('div');
    card.className = 'level-card';

    const isCompleted = gameState.completedLevels.has(lvl);
    const isLocked = lvl > 1 && !gameState.completedLevels.has(lvl - 1);
    const isFinalLevel = lvl === 10;

    if (isCompleted) card.classList.add('completed');
    if (isLocked)    card.classList.add('locked');

    let badgeHTML = `<span class="level-badge boss">⚔ BOSS</span>`;
    if (isFinalLevel)  badgeHTML = `<span class="level-badge final">★ FINAL</span>`;
    if (isCompleted)   badgeHTML += `<span class="level-badge done">✓ DONE</span>`;
    if (isLocked)      badgeHTML = `<span style="font-size:1.2rem">🔒</span>`;

    card.innerHTML = `
      <div class="level-num">${lvl.toString().padStart(2,'0')}</div>
      <div class="level-label">LEVEL ${lvl}</div>
      ${badgeHTML}
    `;

    if (!isLocked) {
      card.addEventListener('click', () => startLevel(lvl));
    }

    grid.appendChild(card);
  }
}

// ─── GAME INITIALIZATION ─────────────────────────────────────
/**
 * Resets state for a fresh game from level 1.
 */
function initGame() {
  gameState.score = 0;
  gameState.completedLevels = new Set();
  gameState.currentBuff = null;
  gameState.pendingBuff = null;
  renderLevelGrid();
  updateHeaderScore();
  showScreen('levels');
}

/**
 * Starts (or restarts) a specific level.
 * @param {number} level
 */
function startLevel(level) {
  gameState.currentLevel = level;
  gameState.currentQuestionIndex = 0;
  gameState.levelScore = 0;
  gameState.buffUsed = false;
  gameState.shieldActive = false;

  // Apply pending buff from gacha (received after previous level)
  if (gameState.pendingBuff) {
    gameState.currentBuff = gameState.pendingBuff;
    gameState.pendingBuff = null;
  } else {
    gameState.currentBuff = null;
  }

  // Set lives based on buff
  if (gameState.currentBuff && gameState.currentBuff.id === 'extra_life') {
    gameState.lives = 4;
  } else {
    gameState.lives = 3;
  }

  showScreen('game');
  loadQuestion();
}

// ─── QUESTION LOADER ─────────────────────────────────────────
/**
 * Renders the current question onto the screen.
 * Handles boss fight visuals when it's question 10.
 */
function loadQuestion() {
  const levelQuestions = QUESTION_BANK.filter(q => q.level === gameState.currentLevel);
  const q = levelQuestions[gameState.currentQuestionIndex];

  const card = document.getElementById('question-card');
  const bossArena = document.getElementById('boss-arena');

  // Update HUD
  updateHUD();

  // Progress bar
  const pct = ((gameState.currentQuestionIndex + 1) / 10) * 100;
  document.getElementById('progress-bar').style.width = `${pct}%`;
  document.getElementById('hud-qnum').textContent = gameState.currentQuestionIndex + 1;

  // Boss fight handling
  if (q.isBoss) {
    triggerBossWarning(q.bossName || 'BOSS.EXE');
    bossArena.classList.remove('hidden');
    document.getElementById('boss-name').textContent = q.bossName || 'BOSS.EXE';
    document.getElementById('boss-hp-bar').style.width = '100%';
    document.getElementById('boss-hp-text').textContent = '100%';
    card.querySelector('.question-text')?.classList.add('boss-question');
  } else {
    bossArena.classList.add('hidden');
  }

  // Category tag
  document.getElementById('question-category').textContent = q.category;
  document.getElementById('question-tag').textContent = `Q${gameState.currentQuestionIndex + 1}`;

  // Question text
  const qText = document.getElementById('question-text');
  qText.textContent = q.question;
  qText.className = 'question-text' + (q.isBoss ? ' boss-question' : '');

  // Buff banner
  renderBuffBanner();

  // Render options
  renderOptions(q);
}

/**
 * Renders option buttons for the current question.
 * @param {object} q - question object
 */
function renderOptions(q) {
  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';

  const labels = ['A', 'B', 'C', 'D'];

  q.options.forEach((optText, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn' + (q.isBoss ? ' boss' : '');
    btn.innerHTML = `<span class="option-label">${labels[idx]}</span>${optText}`;
    btn.addEventListener('click', () => checkAnswer(idx, q));
    grid.appendChild(btn);
  });

  // If 50:50 buff is active and not yet used, apply it automatically once
  if (
    gameState.currentBuff &&
    gameState.currentBuff.id === 'fifty_fifty' &&
    !gameState.buffUsed
  ) {
    applyFiftyFifty(q, grid);
    gameState.buffUsed = true;
  }
}

// ─── ANSWER CHECKING ─────────────────────────────────────────
/**
 * Core answer evaluation logic.
 * Handles correct/wrong flows, boss HP, floating points, and state mutations.
 * @param {number} selectedIdx - which option was clicked
 * @param {object} q - current question
 */
function checkAnswer(selectedIdx, q) {
  // Disable all options to prevent double-clicks
  const buttons = document.querySelectorAll('.option-btn');
  buttons.forEach(b => b.disabled = true);

  const isCorrect = selectedIdx === q.answer;
  const card = document.getElementById('question-card');

  if (isCorrect) {
    // Correct answer visual feedback
    buttons[selectedIdx].classList.add('correct');
    card.classList.add('glow-correct');
    setTimeout(() => card.classList.remove('glow-correct'), 500);

    // Points (double if buff active)
    const pts = (gameState.currentBuff && gameState.currentBuff.id === 'double_points') ? 200 : 100;
    gameState.score += pts;
    gameState.levelScore += pts;

    // Floating score pop
    spawnFloatingPoints(`+${pts}`);
    animateScorePop();

    // Boss: deplete HP bar dramatically
    if (q.isBoss) {
      document.getElementById('boss-hp-bar').style.width = '0%';
      document.getElementById('boss-hp-text').textContent = '0%';
      setTimeout(() => advanceOrComplete(), 900);
    } else {
      setTimeout(() => advanceOrComplete(), 600);
    }

  } else {
    // Wrong answer visual feedback
    buttons[selectedIdx].classList.add('wrong');
    // Reveal correct answer
    buttons[q.answer].classList.add('correct');

    // Check shield buff
    if (gameState.currentBuff && gameState.currentBuff.id === 'shield' && !gameState.shieldActive) {
      gameState.shieldActive = true;
      showShieldBlock();
    } else {
      // Lose a life
      gameState.lives--;
      card.classList.add('shake');
      setTimeout(() => card.classList.remove('shake'), 500);
      updateHUD();

      // Boss: attack animation
      if (q.isBoss) {
        document.getElementById('boss-sprite').style.animation = 'bossAttack 0.4s ease';
      }

      if (gameState.lives <= 0) {
        setTimeout(() => triggerGameOver(), 800);
        return;
      }
    }

    // On a wrong boss answer, player survives but stays on boss question
    if (q.isBoss) {
      setTimeout(() => retryBossQuestion(q), 900);
    } else {
      setTimeout(() => advanceOrComplete(), 700);
    }
  }
}

/**
 * After a wrong boss answer (lives remain), re-enable buttons to try again.
 * @param {object} q
 */
function retryBossQuestion(q) {
  const buttons = document.querySelectorAll('.option-btn');
  buttons.forEach(b => {
    b.disabled = false;
    b.classList.remove('wrong', 'correct');
  });
}

/**
 * Moves to next question or triggers level complete.
 */
function advanceOrComplete() {
  gameState.currentQuestionIndex++;

  if (gameState.currentQuestionIndex >= 10) {
    // Level complete!
    triggerLevelComplete();
  } else {
    loadQuestion();
  }
}

// ─── BOSS WARNING ───────────────────────────────────────────
/**
 * Flashes a full-screen boss warning overlay.
 * @param {string} bossName
 */
function triggerBossWarning(bossName) {
  const overlay = document.getElementById('boss-warning');
  const txt = overlay.querySelector('.boss-warning-text');
  txt.textContent = `⚠ ${bossName} ⚠`;
  overlay.classList.remove('hidden');
  setTimeout(() => overlay.classList.add('hidden'), 1800);
}

// ─── GAME OVER ───────────────────────────────────────────────
function triggerGameOver() {
  document.getElementById('go-level').textContent = gameState.currentLevel;
  document.getElementById('go-score').textContent = gameState.score;
  showScreen('gameover');
}

// ─── LEVEL COMPLETE / GACHA ──────────────────────────────────
/**
 * Called when all 10 questions (including boss) are answered correctly.
 * Marks level as completed and shows the gacha screen.
 */
function triggerLevelComplete() {
  gameState.completedLevels.add(gameState.currentLevel);

  // If level 10 is complete, go to victory
  if (gameState.currentLevel === 10) {
    spawnConfetti();
    document.getElementById('victory-score').textContent = gameState.score;
    setTimeout(() => showScreen('victory'), 800);
    return;
  }

  // Show gacha
  document.getElementById('gacha-level-score').textContent = gameState.levelScore;

  // Reset capsule state
  const capsule = document.getElementById('gacha-capsule');
  const result  = document.getElementById('gacha-result');
  const hint    = capsule.parentElement.querySelector('.gacha-hint');

  capsule.style.display = 'flex';
  capsule.style.flexDirection = 'column';
  hint.classList.remove('hidden');
  result.classList.add('hidden');

  showScreen('gacha');
}

// ─── GACHA MECHANIC ─────────────────────────────────────────
/**
 * Called when the player clicks the gacha capsule.
 * Randomly selects a buff, displays it, and stores it in pendingBuff.
 *
 * The gacha uses uniform probability (25% each) — easily tweakable
 * by adjusting the BUFFS array weights.
 */
function openGachaCapsule() {
  const randomBuff = BUFFS[Math.floor(Math.random() * BUFFS.length)];

  // Store for application at next level start
  gameState.pendingBuff = randomBuff;

  // Animate capsule explosion
  const capsule = document.getElementById('gacha-capsule');
  const hint    = capsule.parentElement.querySelector('.gacha-hint');
  capsule.style.animation = 'none';
  capsule.style.transform = 'scale(1.3)';
  capsule.style.opacity = '0';
  capsule.style.transition = 'all 0.3s ease';
  hint.classList.add('hidden');

  // Show result
  setTimeout(() => {
    capsule.style.display = 'none';

    document.getElementById('gacha-buff-icon').textContent = randomBuff.icon;
    document.getElementById('gacha-buff-name').textContent = randomBuff.name;
    document.getElementById('gacha-buff-name').style.color = randomBuff.color;
    document.getElementById('gacha-buff-desc').textContent = randomBuff.desc;

    document.getElementById('gacha-result').classList.remove('hidden');
  }, 350);
}

/**
 * Applies buff effects at the start of the relevant question.
 * This function is a dispatcher — actual effects are implemented inline.
 *
 * buff.id === 'shield'        → shieldActive flag checked in checkAnswer()
 * buff.id === 'double_points' → pts multiplier applied in checkAnswer()
 * buff.id === 'extra_life'    → lives set to 4 in startLevel()
 * buff.id === 'fifty_fifty'   → applyFiftyFifty() called in renderOptions()
 */
function applyBuff() {
  // All buff application is handled in-context above.
  // This function serves as documentation and future hook point.
}

/**
 * Eliminates 2 wrong option buttons for the 50:50 buff.
 * @param {object} q - question object
 * @param {HTMLElement} grid - options container
 */
function applyFiftyFifty(q, grid) {
  const buttons = Array.from(grid.querySelectorAll('.option-btn'));
  const wrongIndices = buttons
    .map((_, i) => i)
    .filter(i => i !== q.answer);

  // Pick 2 random wrong options to eliminate
  const toEliminate = wrongIndices
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);

  toEliminate.forEach(i => {
    buttons[i].classList.add('eliminated');
    buttons[i].disabled = true;
  });
}

// ─── HUD UPDATES ────────────────────────────────────────────
function updateHUD() {
  document.getElementById('hud-level').textContent = `LVL ${gameState.currentLevel}`;
  document.getElementById('hud-score').textContent = gameState.score;
  document.getElementById('header-score').textContent = gameState.score;

  // Lives (hearts)
  const hearts = '❤️'.repeat(Math.max(0, gameState.lives));
  const empties = '🖤'.repeat(Math.max(0, 4 - gameState.lives));
  document.getElementById('hud-lives').textContent = hearts + empties;

  // Buff slot icon
  const buffSlot = document.getElementById('buff-slot');
  if (gameState.currentBuff) {
    buffSlot.textContent = gameState.currentBuff.icon;
    buffSlot.title = gameState.currentBuff.name;
  } else {
    buffSlot.textContent = '';
  }
}

function updateHeaderScore() {
  document.getElementById('header-score').textContent = gameState.score;
}

/**
 * Shows or hides the active buff banner at the bottom of game screen.
 */
function renderBuffBanner() {
  const banner = document.getElementById('buff-banner');
  if (gameState.currentBuff) {
    banner.textContent = `${gameState.currentBuff.icon} BUFF ACTIVE: ${gameState.currentBuff.name} — ${gameState.currentBuff.desc}`;
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
  }
}

// ─── VISUAL EFFECTS ─────────────────────────────────────────
/**
 * Spawns a floating "+pts" animation on the question card.
 * @param {string} text
 */
function spawnFloatingPoints(text) {
  const card = document.getElementById('question-card');
  const el = document.createElement('div');
  el.className = 'float-points';
  el.textContent = text;
  card.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}

/**
 * Pops the score number for emphasis.
 */
function animateScorePop() {
  const el = document.getElementById('hud-score');
  el.textContent = gameState.score;
  el.classList.remove('pop');
  void el.offsetWidth; // force reflow to restart animation
  el.classList.add('pop');
}

/**
 * Brief shield-blocked visual notification.
 */
function showShieldBlock() {
  const banner = document.getElementById('buff-banner');
  const original = banner.textContent;
  banner.textContent = '🛡️ SHIELD ACTIVATED — Wrong answer blocked!';
  banner.style.color = '#00F5FF';
  banner.classList.remove('hidden');
  setTimeout(() => {
    banner.textContent = original;
    banner.style.color = '';
    renderBuffBanner();
  }, 1800);
}

/**
 * Spawns confetti particles on victory.
 */
function spawnConfetti() {
  const colors = ['#00F5FF','#BF5FFF','#00FF94','#FFD60A','#FF2D55'];
  for (let i = 0; i < 60; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'confetti';
      el.style.cssText = `
        left: ${Math.random() * 100}vw;
        top: 0;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        animation-duration: ${1.5 + Math.random() * 2}s;
        animation-delay: ${Math.random() * 0.5}s;
        transform: rotate(${Math.random() * 360}deg);
      `;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3500);
    }, i * 40);
  }
}

// ─── BEST SCORE (localStorage) ──────────────────────────────
function saveBestScore() {
  const best = parseInt(localStorage.getItem('techbreach_best') || '0');
  if (gameState.score > best) {
    localStorage.setItem('techbreach_best', gameState.score);
  }
}

function renderBestScore() {
  const best = localStorage.getItem('techbreach_best');
  const el = document.getElementById('best-score-display');
  if (best && parseInt(best) > 0) {
    el.textContent = `🏆 BEST: ${best} PTS`;
  }
}

// ─── EVENT BINDINGS ─────────────────────────────────────────
function bindEvents() {
  // Main Menu
  document.getElementById('btn-start-game').addEventListener('click', () => {
    initGame();
  });
  document.getElementById('btn-how-to').addEventListener('click', () => {
    showScreen('howto');
  });

  // How To Play
  document.getElementById('btn-back-from-howto').addEventListener('click', () => {
    showScreen('menu');
  });

  // Level Selector
  document.getElementById('btn-back-to-menu').addEventListener('click', () => {
    saveBestScore();
    renderBestScore();
    showScreen('menu');
  });

  // Gacha
  document.getElementById('gacha-capsule').addEventListener('click', openGachaCapsule);
  document.getElementById('btn-next-level').addEventListener('click', () => {
    renderLevelGrid();
    updateHeaderScore();
    showScreen('levels');
  });

  // Game Over
  document.getElementById('btn-retry-level').addEventListener('click', () => {
    // Retry same level, keeping total score but resetting life/buff for this level
    startLevel(gameState.currentLevel);
  });
  document.getElementById('btn-back-menu-go').addEventListener('click', () => {
    saveBestScore();
    renderBestScore();
    showScreen('menu');
  });

  // Victory
  document.getElementById('btn-play-again').addEventListener('click', () => {
    gameState.score = 0;
    gameState.completedLevels = new Set();
    gameState.currentBuff = null;
    gameState.pendingBuff = null;
    saveBestScore();
    renderBestScore();
    showScreen('menu');
  });
}

// ─── BOOT ───────────────────────────────────────────────────
/**
 * Entry point. Initializes screens, binds events, shows main menu.
 */
function boot() {
  initScreens();
  bindEvents();
  renderBestScore();
  showScreen('menu');
  console.log('%cTECHBREACH — Loaded ✓', 'color:#00F5FF; font-family:monospace; font-size:14px;');
  console.log(`%c${QUESTION_BANK.length} questions loaded across 10 levels.`, 'color:#00FF94; font-family:monospace;');
}

document.addEventListener('DOMContentLoaded', boot);
