// Data structure for the quiz: 25 questions focused on Chapter 5: Design Traffic Signal Control System
const chapter_05_quiz_data = [
    // --- CHAPTER 5: DESIGN TRAFFIC SIGNAL CONTROL SYSTEM (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Design Pattern
    {
        q: "Which design pattern is essential for managing the sequential changes of a single traffic light (Red, Yellow, Green) and defining behavior specific to each state?",
        options: ["Observer Pattern", "Strategy Pattern", "State Pattern", "Decorator Pattern"],
        answerIndex: 2,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Easy"
    },

    // Q2: Class Responsibility (SRP)
    {
        q: "Applying the Single Responsibility Principle (SRP), which class should be solely responsible for retrieving data from physical sensors (e.g., vehicle presence detectors)?",
        options: ["TrafficSignal", "IntersectionController", "SensorDataCollector", "TimingService"],
        answerIndex: 2,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Easy"
    },

    // Q3: Abstraction (DIP)
    {
        q: "To follow the Dependency Inversion Principle (DIP), the high-level `IntersectionController` should interact with the physical light bulb mechanism through:",
        options: ["Direct manipulation of hardware registers.", "A concrete `LEDLight` class.", "An interface or abstraction like `ISignalHead`.", "A global static control utility."],
        answerIndex: 2,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Medium"
    },

    // Q4: Extensibility (OCP)
    {
        q: "If you need to introduce a new signal phase timing schedule (e.g., a 'Holiday Schedule') without modifying the core `IntersectionController` class, which principle are you adhering to?",
        options: ["Liskov Substitution Principle (LSP)", "Open-Closed Principle (OCP)", "Interface Segregation Principle (ISP)", "The Law of Demeter"],
        answerIndex: 1,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Medium"
    },

    // Q5: Design Pattern for Timing
    {
        q: "To allow for interchangeable timing logic (e.g., 'Fixed Time Schedule' vs. 'Demand-Responsive Schedule'), which design pattern should define the core phase duration calculation?",
        options: ["Factory Pattern", "Strategy Pattern", "Builder Pattern", "Memento Pattern"],
        answerIndex: 1,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Medium"
    },

    // Q6: Modeling Signal Phase
    {
        q: "A `SignalPhase` object should minimally contain:",
        options: ["The current time and date.", "A reference to every sensor in the intersection.", "The list of signal heads that are Green, and their maximum duration.", "The entire historical log of signal changes."],
        answerIndex: 2,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Easy"
    },

    // Q7: Concurrency & Priority
    {
        q: "When a high-priority event (like an emergency vehicle override) occurs, what LLD mechanism is needed to safely interrupt the normal signal cycle and transition to the emergency state?",
        options: ["A static global variable flag.", "A dedicated, synchronized queue or event handler that checks priority.", "A simple `if/else` block in the state transition logic.", "A database lookup of priority levels."],
        answerIndex: 1,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Hard"
    },

    // Q8: Singleton Justification
    {
        q: "If a central `TrafficManagementService` handles the configuration and synchronization for thousands of intersections, why might it be modeled as a Singleton?",
        options: ["To ensure only one global configuration and entry point exists for the entire city's traffic system.", "To speed up the color transition of traffic lights.", "To make the system multi-threaded.", "To enforce immutability of sensor data."],
        answerIndex: 0,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Medium"
    },

    // Q9: Data Structure for Intersection Mapping
    {
        q: "To manage all signals and their corresponding directions (e.g., North-bound, East-bound) within an `Intersection` object, which data structure is most appropriate?",
        options: ["A linked list.", "An array of all signal heads.", "A map/dictionary where the key is the direction/lane ID and the value is the `TrafficSignal` object.", "A stack."],
        answerIndex: 2,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Easy"
    },

    // Q10: Decoupling I/O (Pedestrian Button)
    {
        q: "When a pedestrian pushes a button, the system must react. To decouple the physical input mechanism from the core control logic, the button press should generate a(n):",
        options: ["Immediate signal change.", "Error message.", "Atomic transaction.", "Event or Message that the controller listens for."],
        answerIndex: 3,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Medium"
    },

    // Q11: Interface Segregation Principle (ISP)
    {
        q: "To adhere to ISP, the main control interface should be separated into specific, smaller interfaces, such as `ISignalTiming` (for setting duration) and `ISignalDisplay` (for color change). Why?",
        options: ["To reduce the total number of classes.", "To ensure clients only depend on the methods relevant to them.", "To prevent concurrency issues.", "To allow for better inheritance between Red and Green states."],
        answerIndex: 1,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Hard"
    },

    // Q12: State Pattern Context (The Controller)
    {
        q: "In the State Pattern, what is the primary role of the `IntersectionController` (the Context class)?",
        options: ["To implement the logic for every single signal color change directly.", "To store the current `SignalState` object and delegate all state-specific behavior calls to it.", "To manage the database connection for logs.", "To calculate the system's runtime CPU load."],
        answerIndex: 1,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Easy"
    },

    // Q13: Data Modeling for Configuration
    {
        q: "Configuration data, such as minimum yellow light duration and maximum phase time, should be stored as:",
        options: ["Mutable global variables.", "Immutable configuration objects accessible via a dedicated configuration service.", "Hardcoded constants within the state logic.", "User input strings."],
        answerIndex: 1,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Medium"
    },

    // Q14: Handling Malfunction (Exception)
    {
        q: "If a sensor fails or an internal timer runs past its expected limit, the LLD should define a custom exception and transition the system to the:",
        options: ["Normal Green state.", "Emergency Signal Override state.", "Flashing Red or Malfunction state.", "Idle state."],
        answerIndex: 2,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Medium"
    },

    // Q15: Polymorphism in Signal Heads
    {
        q: "If the system uses different physical signal heads (e.g., LED vs. Incandescent), how does LSP ensure the `IntersectionController` can use them interchangeably?",
        options: ["By ensuring all physical signals inherit from a common `ISignalHead` interface and implement a `changeColor(color)` method.", "By forcing all signal heads to use the same color sequence.", "By having a dedicated factory for each signal head type.", "By using a massive switch statement to determine the correct driver."],
        answerIndex: 0,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Medium"
    },

    // Q16: Component for Time Management
    {
        q: "To follow SRP, which dedicated service should be responsible for tracking the duration of the current signal phase and triggering the transition event when the time limit is reached?",
        options: ["SignalHead class.", "TimerService or ClockComponent.", "SensorDataCollector.", "LogManager."],
        answerIndex: 1,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Easy"
    },

    // Q17: Decoupling Intersection Types
    {
        q: "To add support for a complex intersection (e.g., one with dedicated left-turn arrows) without changing the main traffic signal logic, the `IntersectionController` should be abstracted using the:",
        options: ["Template Method Pattern", "Factory Method Pattern", "Command Pattern", "Adapter Pattern"],
        answerIndex: 0,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Hard"
    },

    // Q18: Error Handling (Sensor Read)
    {
        q: "When a sensor read fails due to noise or a hardware issue, the LLD should recommend that the system:",
        options: ["Immediately throws a fatal exception.", "Uses the last known good reading or a default value, and logs a warning.", "Stops all signal processing until the sensor is fixed.", "Switches all lights to red immediately."],
        answerIndex: 1,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Medium"
    },

    // Q19: Design for Logging and Audit
    {
        q: "Every signal change (e.g., North-bound Green to Yellow) is a critical event. This should be handled by a separate `AuditLogService` that receives these events via:",
        options: ["Direct function calls from the `IntersectionController`.", "An internal event bus or Observer pattern subscription.", "A scheduled batch job every hour.", "A polling mechanism."],
        answerIndex: 1,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Medium"
    },

    // Q20: Modeling the Yellow State
    {
        q: "The `YellowSignalState` object's primary behavior, distinct from Green or Red, is to:",
        options: ["Immediately switch to Green.", "Execute a fixed, short timer and then transition to Red.", "Calculate the shortest path for vehicles.", "Ignore all sensor input."],
        answerIndex: 1,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Easy"
    },

    // Q21: LLD for Remote Updates
    {
        q: "To allow remote updates of the timing strategy (e.g., switching from Fixed to Demand-Responsive), the system should primarily rely on:",
        options: ["A physical reset button.", "The Strategy Pattern implementation, where a configuration service swaps the concrete `ITimingStrategy` object.", "A hardcoded switch in the boot sequence.", "A manual file transfer via USB."],
        answerIndex: 1,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Hard"
    },

    // Q22: Relationship Type
    {
        q: "The relationship where the `IntersectionController` manages and contains the various `SignalState` objects is a form of:",
        options: ["Inheritance", "Realization", "Composition (or Aggregation)", "Dependency Inversion"],
        answerIndex: 2,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Easy"
    },

    // Q23: Importance of Immutability
    {
        q: "Why should data objects like `SignalPhaseConfiguration` (containing phase duration) be designed as immutable?",
        options: ["To reduce memory usage.", "To prevent different parts of the system or concurrent threads from accidentally altering the critical timing parameters during a cycle.", "To allow for easy inheritance.", "To improve network transmission speed."],
        answerIndex: 1,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Medium"
    },

    // Q24: Data Structures for Demands
    {
        q: "To efficiently process multiple simultaneous pedestrian button presses or vehicle demands, the `IntersectionController` should hold these requests in a:",
        options: ["Last-In, First-Out (LIFO) Stack.", "First-In, First-Out (FIFO) Queue or Priority Queue.", "A single boolean flag.", "A random access list."],
        answerIndex: 1,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Medium"
    },

    // Q25: LLD Goal
    {
        q: "In the LLD for a safety-critical system like a traffic signal, which is the most paramount design goal?",
        options: ["Achieving maximum code reuse.", "Ensuring the system is reliable, testable, and robust against unexpected inputs or failures.", "Minimizing the number of classes used.", "Using the newest programming language features."],
        answerIndex: 1,
        chapter: "5: Design Traffic Signal Control System",
        difficulty: "Easy"
    }
];

export { chapter_05_quiz_data };