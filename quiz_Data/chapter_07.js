// Data structure for the quiz: 25 questions focused on Chapter 7: Design a Task Management System
const chapter_07_quiz_data = [
    // --- CHAPTER 7: DESIGN A TASK MANAGEMENT SYSTEM (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Design Pattern (Status Flow)
    {
        q: "Which design pattern is most effective for managing the lifecycle of a `Task` (e.g., transitions from Open, to In Progress, to Review, to Completed)?",
        options: ["Factory Pattern", "Strategy Pattern", "State Pattern", "Observer Pattern"],
        answerIndex: 2,
        chapter: "7: Design a Task Management System",
        difficulty: "Easy"
    },

    // Q2: Class Responsibility (SRP)
    {
        q: "To adhere to SRP, which class should be solely responsible for applying user permissions and access control before any operation (e.g., editing a task) is executed?",
        options: ["Task", "AuthorizationService", "NotificationService", "DataAccessObject"],
        answerIndex: 1,
        chapter: "7: Design a Task Management System",
        difficulty: "Medium"
    },

    // Q3: Modeling Priorities
    {
        q: "What is the best way to model and handle the priorities of a task (e.g., Low, Medium, High, Critical) in an LLD?",
        options: ["Using string values directly in the database.", "Using an Enum with associated weight/ordering values.", "As a nullable integer field.", "As a separate `PriorityManager` Singleton."],
        answerIndex: 1,
        chapter: "7: Design a Task Management System",
        difficulty: "Easy"
    },

    // Q4: Extensibility (OCP)
    {
        q: "To allow the system to implement new filtering criteria (e.g., filter by 'Tasks due next week') without changing the core `TaskRepository`, the filtering logic should be designed using the:",
        options: ["Decorator Pattern", "Chain of Responsibility Pattern", "Specification Pattern (OCP)", "Builder Pattern"],
        answerIndex: 2,
        chapter: "7: Design a Task Management System",
        difficulty: "Hard"
    },

    // Q5: Design Pattern for Notifications
    {
        q: "When a `Task` is assigned to a `User`, the system needs to notify the user via email and in-app message. Which pattern should the `NotificationService` use?",
        options: ["Adapter Pattern", "Observer Pattern", "Strategy Pattern", "Memento Pattern"],
        answerIndex: 1,
        chapter: "7: Design a Task Management System",
        difficulty: "Medium"
    },

    // Q6: Class Relationships (Assignment)
    {
        q: "The relationship between a `Task` and its `Assignee` (a User) is typically modeled as a:",
        options: ["One-to-Many Association (Task to many Users)", "One-to-One Association (Task to one User)", "Many-to-Many Association", "Inheritance"],
        answerIndex: 1,
        chapter: "7: Design a Task Management System",
        difficulty: "Easy"
    },

    // Q7: Design Pattern for History/Revert
    {
        q: "To allow users to view and revert previous versions of a task's description, which behavioral pattern is specifically designed to externalize and restore an object's internal state?",
        options: ["Command Pattern", "Iterator Pattern", "Memento Pattern", "Visitor Pattern"],
        answerIndex: 2,
        chapter: "7: Design a Task Management System",
        difficulty: "Medium"
    },

    // Q8: Decoupling Persistence (DIP)
    {
        q: "The `TaskService` performs business logic and should interact with the database persistence layer through a high-level interface like `ITaskRepository` to adhere to:",
        options: ["Liskov Substitution Principle (LSP)", "Dependency Inversion Principle (DIP)", "Single Responsibility Principle (SRP)", "Interface Segregation Principle (ISP)"],
        answerIndex: 1,
        chapter: "7: Design a Task Management System",
        difficulty: "Medium"
    },

    // Q9: Data Modeling (Attachments)
    {
        q: "A `Task` can have multiple file attachments. How is this relationship best modeled in the `Task` class?",
        options: ["By storing the entire file content within the `Task` object.", "By storing a simple string field for one attachment.", "By storing a collection of `Attachment` objects (containing ID, URL, size).", "By inheriting from the `Attachment` class."],
        answerIndex: 2,
        chapter: "7: Design a Task Management System",
        difficulty: "Easy"
    },

    // Q10: Data Structure for Task Lookup
    {
        q: "To quickly retrieve all tasks belonging to a specific project, the underlying data structure should support efficient searching based on the:",
        options: ["Task description string.", "Project ID (as the primary search key/index).", "Task creation date.", "User ID."],
        answerIndex: 1,
        chapter: "7: Design a Task Management System",
        difficulty: "Easy"
    },

    // Q11: State Transition Logic
    {
        q: "In the State Pattern, which component is responsible for defining the specific conditions (pre-conditions) under which a task can move from one state (e.g., 'Open') to the next (e.g., 'In Progress')?",
        options: ["The `Task` object itself.", "The `TaskTransitionContext` class.", "The concrete `TaskState` subclasses (e.g., `OpenState`).", "The `NotificationService`."],
        answerIndex: 2,
        chapter: "7: Design a Task Management System",
        difficulty: "Medium"
    },

    // Q12: Transaction Atomicity
    {
        q: "When a user deletes a `Project`, all associated `Tasks` and `Comments` must also be deleted. This simultaneous operation must be enforced by:",
        options: ["A series of independent, non-related database queries.", "A single, atomic database transaction with cascading deletes.", "A manual process run by an administrator.", "An asynchronous queue with eventual consistency."],
        answerIndex: 1,
        chapter: "7: Design a Task Management System",
        difficulty: "Medium"
    },

    // Q13: Interface Segregation Principle (ISP)
    {
        q: "If the `IUser` interface contains methods like `manageProject()` which only Project Managers need, and `updateOwnTask()` which all users need, this violates:",
        options: ["Open-Closed Principle (OCP)", "Interface Segregation Principle (ISP)", "Liskov Substitution Principle (LSP)", "Single Responsibility Principle (SRP)"],
        answerIndex: 1,
        chapter: "7: Design a Task Management System",
        difficulty: "Hard"
    },

    // Q14: Design Pattern for Authorization Checks
    {
        q: "To dynamically define and check rules like 'Only the assignee can move the task to Review', the access check logic can be separated using the:",
        options: ["Strategy Pattern (for permission checking algorithms).", "Proxy Pattern.", "Builder Pattern.", "Adapter Pattern."],
        answerIndex: 0,
        chapter: "7: Design a Task Management System",
        difficulty: "Medium"
    },

    // Q15: Modeling Collaboration (Comments)
    {
        q: "A `Comment` object should minimally be linked back to its parent `Task` via:",
        options: ["A globally unique ID.", "A foreign key (`TaskID`).", "The `UserID` of the commenter.", "A boolean flag."],
        answerIndex: 1,
        chapter: "7: Design a Task Management System",
        difficulty: "Easy"
    },

    // Q16: Liskov Substitution Principle (LSP)
    {
        q: "If the system defines an abstract `ICollaborativeEntity` and both `Task` and `Project` inherit from it, LSP ensures that a function expecting `ICollaborativeEntity` can correctly process:",
        options: ["Only the `Task` type.", "Only the `Project` type.", "Both `Task` and `Project` objects interchangeably.", "Only objects that are identical in structure."],
        answerIndex: 2,
        chapter: "7: Design a Task Management System",
        difficulty: "Medium"
    },

    // Q17: Data Structure for Timeline
    {
        q: "To store the history of changes made to a task (e.g., status changes, description edits) in chronological order for a timeline view, the most suitable structure is a(n):",
        options: ["Hash Set.", "Array or List of immutable `ActivityLog` objects, ordered by timestamp.", "A single compressed binary file.", "A stack."],
        answerIndex: 1,
        chapter: "7: Design a Task Management System",
        difficulty: "Medium"
    },

    // Q18: Service Layer Justification
    {
        q: "The primary purpose of having a dedicated `TaskService` separate from the `Task` entity class is to enforce and manage:",
        options: ["Database connection pools.", "User interface presentation logic.", "Cross-cutting business rules (e.g., 'Check if user is a member of the project before assigning').", "Simple data storage."],
        answerIndex: 2,
        chapter: "7: Design a Task Management System",
        difficulty: "Easy"
    },

    // Q19: Design Pattern for Bulk Actions
    {
        q: "To implement actions like 'Bulk Change Status to Completed' or 'Bulk Assign to User X', which pattern should encapsulate each request, allowing parameters to be passed to different receivers?",
        options: ["Facade Pattern", "Command Pattern", "Iterator Pattern", "Template Method Pattern"],
        answerIndex: 1,
        chapter: "7: Design a Task Management System",
        difficulty: "Hard"
    },

    // Q20: Error Handling (Invalid Transition)
    {
        q: "If a user tries to move a task directly from 'Open' to 'Completed' without passing through 'In Progress', the system should handle this via:",
        options: ["Ignoring the request silently.", "Transitioning the task through all intermediate states automatically.", "Throwing a `InvalidTaskTransitionException` within the State object's logic.", "Deleting the task."],
        answerIndex: 2,
        chapter: "7: Design a Task Management System",
        difficulty: "Medium"
    },

    // Q21: Immutable Data
    {
        q: "Which property of a `Task` should ideally be immutable after creation to maintain audit history integrity?",
        options: ["Description.", "Priority.", "Due Date.", "Creation Timestamp."],
        answerIndex: 3,
        chapter: "7: Design a Task Management System",
        difficulty: "Easy"
    },

    // Q22: Decoupling External Search
    {
        q: "To ensure the LLD is decoupled from the specific search engine (e.g., Elasticsearch or database LIKE queries), the `SearchService` should depend on a(n):",
        options: ["Concrete Search Engine API Client.", "Direct connection to the database driver.", "Abstract `ISearchProvider` interface.", "Global static search utility."],
        answerIndex: 2,
        chapter: "7: Design a Task Management System",
        difficulty: "Medium"
    },

    // Q23: Concurrency (Simultaneous Edits)
    {
        q: "Two users simultaneously try to update the same task's description. What mechanism is required to prevent data loss or inconsistency?",
        options: ["Storing the task on both users' local computers.", "Using optimistic locking (checking a version number before commit) or pessimistic locking.", "Creating a new task for the second user.", "Allowing the system to randomly pick which update wins."],
        answerIndex: 1,
        chapter: "7: Design a Task Management System",
        difficulty: "Hard"
    },

    // Q24: Design Pattern for UI Generation
    {
        q: "If the task display needs to vary significantly based on its current status (e.g., a 'Completed' task shows a celebratory icon, a 'Review' task shows an 'Approve' button), which pattern helps structure the UI generation logic based on the internal state?",
        options: ["Builder Pattern", "Strategy Pattern", "Visitor Pattern", "Adapter Pattern"],
        answerIndex: 2,
        chapter: "7: Design a Task Management System",
        difficulty: "Hard"
    },

    // Q25: Factory Method Use Case
    {
        q: "A `TaskFactory` should be used when creating a new task to ensure that the task is:",
        options: ["Always marked as 'Completed'.", "Always assigned to the Project Manager.", "Properly initialized with default values (e.g., creation date, initial 'Open' status) and validated.", "Stored in two separate databases."],
        answerIndex: 2,
        chapter: "7: Design a Task Management System",
        difficulty: "Easy"
    }
];

export { chapter_07_quiz_data };