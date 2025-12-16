// Data structure for the quiz: 25 questions focused on Chapter 2: Design Stack Overflow
const chapter_02_quiz_data = [
    // --- CHAPTER 2: DESIGN STACK OVERFLOW (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Class Hierarchy & Abstraction
    {
        q: "Which abstract class or interface should be the parent for both `Question` and `Answer` to support common LLD features like voting and commenting?",
        options: ["User", "Post", "Tag", "Notification"],
        answerIndex: 1,
        chapter: "2: Design Stack Overflow",
        difficulty: "Easy"
    },

    // Q2: Single Responsibility Principle (SRP)
    {
        q: "Applying SRP, which separate class should manage the core business logic for calculating and updating a user's reputation score?",
        options: ["User", "ReputationService", "BadgeSystem", "Vote"],
        answerIndex: 1,
        chapter: "2: Design Stack Overflow",
        difficulty: "Easy"
    },

    // Q3: Design Pattern for Notifications
    {
        q: "To easily support new types of notifications (email, mobile push, in-app) when an answer is posted, which design pattern should the `NotificationService` employ?",
        options: ["Strategy Pattern", "Singleton Pattern", "Observer Pattern", "Decorator Pattern"],
        answerIndex: 2,
        chapter: "2: Design Stack Overflow",
        difficulty: "Medium"
    },

    // Q4: Object Relationships (Tags)
    {
        q: "How should the relationship between a `Question` and its collection of `Tags` be modeled?",
        options: ["Inheritance (Tag inherits from Question)", "Dependency (Question uses Tag)", "One-to-One Association", "Many-to-Many Association"],
        answerIndex: 3,
        chapter: "2: Design Stack Overflow",
        difficulty: "Easy"
    },

    // Q5: Design Pattern for Creation
    {
        q: "To ensure a newly created `Answer` object is properly associated with its parent `Question`, where should the factory method for creating `Answer` objects ideally reside?",
        options: ["In the main `StackOverflow` class", "In a dedicated `PostFactory` or `AnswerFactory`", "In the `Question` class", "In the `User` class"],
        answerIndex: 1,
        chapter: "2: Design Stack Overflow",
        difficulty: "Medium"
    },

    // Q6: Design Pattern for Actions
    {
        q: "For implementing a transactional action like 'Mark as Favorite' or 'Accept Answer,' which pattern should be used to encapsulate the request and allow for potential logging or undo functionality?",
        options: ["Memento Pattern", "Command Pattern", "Chain of Responsibility Pattern", "Iterator Pattern"],
        answerIndex: 1,
        chapter: "2: Design Stack Overflow",
        difficulty: "Hard"
    },

    // Q7: Data Structures for Vote Uniqueness
    {
        q: "Which data structure is most efficient for quickly checking if a user has already voted on a specific `Post` to enforce the single-vote constraint in memory?",
        options: ["An Array of all vote IDs", "A Hash Set of composite keys (e.g., `UserID:PostID`)", "A Queue of recent votes", "A Binary Search Tree by `PostID`"],
        answerIndex: 1,
        chapter: "2: Design Stack Overflow",
        difficulty: "Medium"
    },

    // Q8: Extensibility (Search Strategy)
    {
        q: "To implement different search ranking algorithms (e.g., 'Relevance', 'Newest', 'Votes') without modifying the main `SearchService`, which principle is best applied?",
        options: ["Open-Closed Principle (OCP)", "Liskov Substitution Principle (LSP)", "Interface Segregation Principle (ISP)", "Dependency Inversion Principle (DIP)"],
        answerIndex: 0,
        chapter: "2: Design Stack Overflow",
        difficulty: "Medium"
    },

    // Q9: Vote Modeling
    {
        q: "Which three fields are minimally required to model the `Vote` object, representing the core relationship and state?",
        options: ["`VoteID`, `UserID`, `PostID`", "`VoteID`, `Timestamp`, `VoteType`", "`UserID`, `PostID`, `VoteType`", "`PostID`, `VoteType`, `ReputationImpact`"],
        answerIndex: 2,
        chapter: "2: Design Stack Overflow",
        difficulty: "Easy"
    },

    // Q10: Abstraction for User Roles
    {
        q: "The primary purpose of an abstract `User` interface/class in Stack Overflow LLD is to force all concrete user types (e.g., `Moderator`, `Guest`) to implement common behavior like:",
        options: ["Posting/Commenting/Voting methods", "Database connection logic", "Search index management", "Replying to emails"],
        answerIndex: 0,
        chapter: "2: Design Stack Overflow",
        difficulty: "Easy"
    },

    // Q11: Data Access Layer
    {
        q: "Which component should be responsible for managing the connection pool and the specific CRUD operations for the persistence layer (database)?",
        options: ["Question", "UserService", "A dedicated Repository or DAO (Data Access Object) layer", "ReputationService"],
        answerIndex: 2,
        chapter: "2: Design Stack Overflow",
        difficulty: "Medium"
    },

    // Q12: Concurrency & Atomicity
    {
        q: "In a highly concurrent system, how should the operation of incrementing the vote count and updating the user's reputation be handled to ensure atomicity?",
        options: ["Use separate threads for each operation.", "Lock all related objects (Post, User) during the transaction.", "Use an asynchronous queue and eventually consistent updates.", "Perform a direct, single database transaction."],
        answerIndex: 3,
        chapter: "2: Design Stack Overflow",
        difficulty: "Medium"
    },

    // Q13: Database Interaction Abstraction
    {
        q: "To follow the Dependency Inversion Principle (DIP), the `UserService` should interact with the database persistence layer through:",
        options: ["Direct calls to the database driver.", "A global static database utility class.", "A well-defined Interface/Abstract User Repository.", "A client-side caching layer."],
        answerIndex: 2,
        chapter: "2: Design Stack Overflow",
        difficulty: "Medium"
    },

    // Q14: Asynchronous Indexing
    {
        q: "When a `Question` or `Answer` is created, it must be added to the search index. This interaction is best handled by:",
        options: ["A synchronous method call that blocks the user.", "A direct, blocking call to the Search Engine API.", "An asynchronous event/message from the PostingService to the SearchService.", "A dedicated thread running on the client machine."],
        answerIndex: 2,
        chapter: "2: Design Stack Overflow",
        difficulty: "Hard"
    },

    // Q15: Decoupling External Utilities
    {
        q: "To isolate the application's business logic from an external library (e.g., a markdown parser for post content), which principle dictates that the high-level module should depend on an abstraction, not the concrete library?",
        options: ["Interface Segregation Principle (ISP)", "Dependency Inversion Principle (DIP)", "Single Responsibility Principle (SRP)", "Liskov Substitution Principle (LSP)"],
        answerIndex: 1,
        chapter: "2: Design Stack Overflow",
        difficulty: "Medium"
    },

    // Q16: Data Modeling for Comment Parent
    {
        q: "A `Comment` object can be attached to either a `Question` or an `Answer`. How is this polymorphic relationship best handled in the `Comment` class model?",
        options: ["By making `Comment` inherit from both `Question` and `Answer`.", "By storing two nullable foreign keys (`parentQuestionID`, `parentAnswerID`).", "By having a single `parentPostID` and a `parentPostType` identifier.", "By storing the entire parent object as a complex field."],
        answerIndex: 2,
        chapter: "2: Design Stack Overflow",
        difficulty: "Medium"
    },

    // Q17: Justification for Service Separation
    {
        q: "What is the primary reason for using a dedicated `TaggingService` instead of having `Question` manage its own tags?",
        options: ["To reduce database writes.", "To centralize tag creation, standardization, and auto-completion logic (SRP).", "To make the `Question` class abstract.", "To improve the user interface load time."],
        answerIndex: 1,
        chapter: "2: Design Stack Overflow",
        difficulty: "Easy"
    },

    // Q18: Design Pattern for Moderation
    {
        q: "For moderating content, the system needs to process a sequence of checks (Spam check, Profanity check, Length check). Which design pattern structures this sequential process logically and extensibly?",
        options: ["Bridge Pattern", "Factory Method Pattern", "Chain of Responsibility Pattern", "Visitor Pattern"],
        answerIndex: 2,
        chapter: "2: Design Stack Overflow",
        difficulty: "Hard"
    },

    // Q19: Design Pattern for History/Revert
    {
        q: "When a user edits a `Question` or `Answer`, the system should save a history of changes to allow reverting. Which pattern is specifically designed for saving and restoring an object's previous state without violating encapsulation?",
        options: ["Iterator Pattern", "Memento Pattern", "State Pattern", "Proxy Pattern"],
        answerIndex: 1,
        chapter: "2: Design Stack Overflow",
        difficulty: "Medium"
    },

    // Q20: Object Immutability
    {
        q: "Why should the `Badge` class primarily contain immutable data (like `name`, `criteria`, `iconURL`)?",
        options: ["To ensure the badge object is always consistent and prevents accidental modification of its static properties.", "To allow the badge to be easily serialized.", "To prevent concurrent access issues (though data is static).", "To facilitate quick database lookups."],
        answerIndex: 0,
        chapter: "2: Design Stack Overflow",
        difficulty: "Easy"
    },

    // Q21: Design Pattern for Rendering
    {
        q: "A post's content can be rendered in different formats (e.g., simple text, rich HTML, truncated summary). Which pattern is suitable for decoupling the rendering algorithm from the `Post` object?",
        options: ["Adapter Pattern", "State Pattern", "Strategy Pattern", "Facade Pattern"],
        answerIndex: 2,
        chapter: "2: Design Stack Overflow",
        difficulty: "Medium"
    },

    // Q22: Abstraction for Activity Feed
    {
        q: "If the system needs to retrieve the ten most recent *activities* (Questions, Answers, Comments) for a feed, which common LLD practice is used to treat these different types of posts uniformly?",
        options: ["Inheritance from a common `Activity` interface/class", "Using a complex database join operation across all tables", "Storing all activities in separate database tables", "Using a Singleton pattern for activity retrieval"],
        answerIndex: 0,
        chapter: "2: Design Stack Overflow",
        difficulty: "Easy"
    },

    // Q23: Business Logic Validation
    {
        q: "The `PostingService` must ensure that a user has sufficient reputation to perform a privileged action like commenting or voting. This check is an example of which LLD concept?",
        options: ["Data Encapsulation", "Business Logic Validation", "Dependency Inversion", "Liskov Substitution"],
        answerIndex: 1,
        chapter: "2: Design Stack Overflow",
        difficulty: "Easy"
    },

    // Q24: Interface Segregation Principle (ISP)
    {
        q: "If the `User` interface had a single method `manageSite()`, but regular members only need `postQuestion()`, this would violate:",
        options: ["Liskov Substitution Principle (LSP)", "Interface Segregation Principle (ISP)", "Single Responsibility Principle (SRP)", "Open-Closed Principle (OCP)"],
        answerIndex: 1,
        chapter: "2: Design Stack Overflow",
        difficulty: "Hard"
    },

    // Q25: Component Communication
    {
        q: "When the `ReputationService` needs to notify the `BadgeService` that a user has met a new badge criteria, the best communication model is:",
        options: ["A direct, synchronous call from `ReputationService` to `BadgeService`.", "A unidirectional dependency where `BadgeService` queries `ReputationService`.", "An event-driven architecture using a message queue or event bus.", "Making both services Singleton and having them share a database table."],
        answerIndex: 2,
        chapter: "2: Design Stack Overflow",
        difficulty: "Hard"
    }
];

export { chapter_02_quiz_data };