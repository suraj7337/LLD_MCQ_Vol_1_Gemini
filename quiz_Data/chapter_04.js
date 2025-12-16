// Data structure for the quiz: 25 questions focused on Chapter 4: Design Logging Framework
const chapter_04_quiz_data = [
    // --- CHAPTER 4: DESIGN LOGGING FRAMEWORK (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Design Pattern (Filtering/Processing)
    {
        q: "Which design pattern is most appropriate for processing a log message sequentially through various handlers (e.g., filtering, checking level, and passing to the next handler)?",
        options: ["Observer Pattern", "Strategy Pattern", "Chain of Responsibility Pattern", "Decorator Pattern"],
        answerIndex: 2,
        chapter: "4: Design Logging Framework",
        difficulty: "Easy"
    },

    // Q2: Modeling Log Levels
    {
        q: "What is the most robust way to model and manage the severity levels of log messages (e.g., DEBUG, INFO, ERROR)?",
        options: ["As a series of static string constants.", "Using an Enum or constant class with associated integer values.", "As public mutable strings in the Logger class.", "By using boolean flags."],
        answerIndex: 1,
        chapter: "4: Design Logging Framework",
        difficulty: "Easy"
    },

    // Q3: Class Responsibility (Persistence)
    {
        q: "In a Logging LLD, which component should be solely responsible for the actual operation of writing the formatted log message to the physical output stream (file, console, network)?",
        options: ["Logger", "LogMessage", "Appender or Handler", "LogManager"],
        answerIndex: 2,
        chapter: "4: Design Logging Framework",
        difficulty: "Medium"
    },

    // Q4: Single Responsibility Principle (SRP)
    {
        q: "Which of the following would be considered a violation of SRP within a logging framework?",
        options: ["The `Logger` class decides which Appender to use.", "The `Appender` class handles both filtering the message AND writing it to disk.", "The `LogMessage` class holds immutable data.", "The `LogManager` handles configuration loading."],
        answerIndex: 1,
        chapter: "4: Design Logging Framework",
        difficulty: "Medium"
    },

    // Q5: Design Pattern for Formatting
    {
        q: "To allow for interchangeable output formats (e.g., Plain Text, JSON, XML) without modifying the `Appender` class, which design pattern should be applied to the formatting logic?",
        options: ["Factory Pattern", "Template Method Pattern", "Strategy Pattern", "Builder Pattern"],
        answerIndex: 2,
        chapter: "4: Design Logging Framework",
        difficulty: "Medium"
    },

    // Q6: Decoupling Persistence (DIP)
    {
        q: "To follow the Dependency Inversion Principle (DIP), the high-level `Logger` should interact with its destinations via:",
        options: ["Direct calls to concrete classes like `FileAppender`.", "A well-defined interface, such as `ILogDestination`.", "A global static Appender object.", "Asynchronous message queue."],
        answerIndex: 1,
        chapter: "4: Design Logging Framework",
        difficulty: "Medium"
    },

    // Q7: Concurrency and Thread Safety
    {
        q: "When logging is synchronous, what mechanism must be employed within the `FileAppender` to ensure that multiple application threads writing simultaneously do not corrupt the log file?",
        options: ["Asynchronous queues.", "Use of an immutable file object.", "Locking or synchronization mechanisms (e.g., Mutex, Semaphore).", "Splitting the file into separate chunks per thread."],
        answerIndex: 2,
        chapter: "4: Design Logging Framework",
        difficulty: "Hard"
    },

    // Q8: Filtering Logic
    {
        q: "To allow administrators to dynamically block messages based on their source (e.g., only log from package 'com.api.*'), the LLD should include a separate component called a:",
        options: ["Log Reader.", "Log Filter or Threshold.", "Log Processor.", "Log Compressor."],
        answerIndex: 1,
        chapter: "4: Design Logging Framework",
        difficulty: "Easy"
    },

    // Q9: Extensibility (OCP)
    {
        q: "If the framework needs to support writing logs to a new destination (e.g., a cloud storage bucket), which principle dictates that the Appender abstraction should be extended, not modified?",
        options: ["Liskov Substitution Principle (LSP)", "Open-Closed Principle (OCP)", "Interface Segregation Principle (ISP)", "Principle of Least Astonishment"],
        answerIndex: 1,
        chapter: "4: Design Logging Framework",
        difficulty: "Medium"
    },

    // Q10: Log Message Immutability
    {
        q: "The `LogMessage` (or `LogEvent`) object, once created by the application, should ideally be immutable. Why?",
        options: ["To prevent memory leaks.", "To allow it to be safely processed by multiple handlers or background threads without risk of external modification.", "To reduce the file size on disk.", "To enforce strict adherence to the Singleton pattern."],
        answerIndex: 1,
        chapter: "4: Design Logging Framework",
        difficulty: "Medium"
    },

    // Q11: Decoupling Capture from Processing
    {
        q: "If the application thread calls `logger.info()`, but the actual writing to disk happens later on a background thread, this is a form of decoupling best implemented using the:",
        options: ["Memento Pattern.", "Producer-Consumer pattern with an internal Queue.", "Builder Pattern.", "Proxy Pattern."],
        answerIndex: 1,
        chapter: "4: Design Logging Framework",
        difficulty: "Hard"
    },

    // Q12: Creational Pattern
    {
        q: "To allow the application to easily retrieve the correct, pre-configured `Logger` instance based on a name (e.g., `Logger.getLogger('UserService')`), the `LogManager` should use the:",
        options: ["Abstract Factory Pattern.", "Template Method Pattern.", "Observer Pattern.", "Flyweight Pattern."],
        answerIndex: 0,
        chapter: "4: Design Logging Framework",
        difficulty: "Medium"
    },

    // Q13: Chain of Responsibility Termination
    {
        q: "In the Chain of Responsibility used for log levels, what is the rule for a handler (e.g., `InfoLogger`) deciding whether to pass the message to the next handler (`ErrorLogger`)?",
        options: ["It always passes the message, regardless of its own level.", "It only passes the message if the message's level is *lower* than its own processing level.", "It only passes the message if the message's level is *equal to or higher* than its own processing level.", "It never passes the message; only the last handler processes it."],
        answerIndex: 2,
        chapter: "4: Design Logging Framework",
        difficulty: "Medium"
    },

    // Q14: Singleton Justification
    {
        q: "The `LogManager` or `LogConfiguration` class is often implemented as a Singleton. The primary LLD reason for this is:",
        options: ["To speed up log file writes.", "To ensure that all components of the application share a single, consistent logging configuration.", "To allow the class to be easily inherited.", "To strictly enforce asynchronous logging."],
        answerIndex: 1,
        chapter: "4: Design Logging Framework",
        difficulty: "Easy"
    },

    // Q15: Interface Segregation Principle (ISP)
    {
        q: "To adhere to ISP, the persistence interface should be divided such that the `DatabaseAppender` is not forced to implement a method required only by the `FileAppender`, such as:",
        options: ["`write(message)`.", "`getLogLevel()`.", "`flushBuffer()`.", "`setFormatter(formatter)`."],
        answerIndex: 2,
        chapter: "4: Design Logging Framework",
        difficulty: "Hard"
    },

    // Q16: LLD Role of an Internal Queue
    {
        q: "In asynchronous logging, what is the main purpose of the internal queue that stores log messages?",
        options: ["To ensure all messages are delivered immediately to the disk.", "To act as a buffer, decoupling the fast producer (application threads) from the slower consumer (disk I/O).", "To filter out duplicate log entries.", "To calculate the system's runtime memory usage."],
        answerIndex: 1,
        chapter: "4: Design Logging Framework",
        difficulty: "Medium"
    },

    // Q17: Configuration Loading
    {
        q: "The LLD component responsible for reading and parsing the logging settings (e.g., appender definitions, log levels) from a configuration file (like JSON or XML) should be a dedicated:",
        options: ["Formatter.", "Logger.", "Configuration Loader/Service.", "Appender."],
        answerIndex: 2,
        chapter: "4: Design Logging Framework",
        difficulty: "Easy"
    },

    // Q18: Metadata Tracking
    {
        q: "When a log message is captured, essential metadata like the thread ID, filename, and line number are added. Where should this metadata be stored and passed through the logging pipeline?",
        options: ["In the application's global memory.", "As part of the immutable `LogMessage` object.", "In a volatile cache that is regularly cleared.", "As separate database entries."],
        answerIndex: 1,
        chapter: "4: Design Logging Framework",
        difficulty: "Easy"
    },

    // Q19: Contextual Data
    {
        q: "What component is used to store and attach contextual information (like a 'request ID' or 'user session') to all log messages generated within a specific execution scope/thread?",
        options: ["An immutable `LogFilter`.", "A static `Mapped Diagnostic Context` (MDC) or similar thread-local context object.", "The application's global configuration file.", "The `LogFormatter` itself."],
        answerIndex: 1,
        chapter: "4: Design Logging Framework",
        difficulty: "Hard"
    },

    // Q20: File Management
    {
        q: "To prevent a single log file from growing infinitely, the logic for managing file size limits, archiving, and rotation should be isolated in a separate service or class, adhering to:",
        options: ["The Law of Demeter.", "The Single Responsibility Principle (SRP).", "The Builder Pattern.", "The Liskov Substitution Principle (LSP)."],
        answerIndex: 1,
        chapter: "4: Design Logging Framework",
        difficulty: "Medium"
    },

    // Q21: Application Dependency
    {
        q: "In an LLD, the application code that uses the framework should depend only on the high-level `ILogger` interface, not concrete implementations. This directly supports:",
        options: ["Reduced memory footprint.", "Faster compilation times.", "Decoupling the application from the logging backend, allowing it to be swapped easily (DIP).", "Guaranteed log delivery."],
        answerIndex: 2,
        chapter: "4: Design Logging Framework",
        difficulty: "Easy"
    },

    // Q22: Bridge Pattern
    {
        q: "If you need to decouple the abstraction (e.g., `ILogger` interface) from its implementation (e.g., `FileAppender`, `DatabaseAppender`) so both can vary independently, which structural pattern should be used?",
        options: ["Adapter Pattern.", "Facade Pattern.", "Bridge Pattern.", "Composite Pattern."],
        answerIndex: 2,
        chapter: "4: Design Logging Framework",
        difficulty: "Hard"
    },

    // Q23: Performance Concern
    {
        q: "What is the main performance risk associated with implementing logging synchronously (where the application thread blocks until the log is written)?",
        options: ["Increased network latency.", "CPU throttling due to intense computation.", "The application's critical path being blocked by slow disk I/O.", "Memory heap overflow."],
        answerIndex: 2,
        chapter: "4: Design Logging Framework",
        difficulty: "Easy"
    },

    // Q24: Log Filtering Responsibility
    {
        q: "At which point should the log message be filtered based on its severity level to minimize processing overhead?",
        options: ["Immediately after the message is formatted by the `Formatter`.", "As the very first step when the `Logger` receives the log request.", "Just before the Appender writes to the disk.", "Only after the log has been archived."],
        answerIndex: 1,
        chapter: "4: Design Logging Framework",
        difficulty: "Medium"
    },

    // Q25: Logger Instance Retrieval
    {
        q: "Why should the `Logger` instance retrieved by `LogManager.getLogger(name)` be the same instance every time for a given name?",
        options: ["To ensure faster memory allocation.", "To guarantee thread immutability.", "To allow the configuration settings (Appenders, Level) associated with that specific Logger instance to be consistently maintained and applied.", "To enable lazy loading."],
        answerIndex: 2,
        chapter: "4: Design Logging Framework",
        difficulty: "Medium"
    }
];

export { chapter_04_quiz_data };