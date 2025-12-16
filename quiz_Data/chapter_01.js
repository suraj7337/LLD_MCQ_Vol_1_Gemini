// Data structure for the quiz: 25 questions focused on Chapter 1: Design Parking Lot
const chapter_01_quiz_data = [
    // --- CHAPTER 1: DESIGN PARKING LOT (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Class Structure & Inheritance
    {
        q: "In an Object-Oriented Design for the Parking Lot, which class should typically be an abstract class or interface to support different types like Car, Bike, and Truck?",
        options: ["ParkingLot", "ParkingTicket", "ParkingGate", "Vehicle"],
        answerIndex: 3,
        chapter: "1: Design Parking Lot",
        difficulty: "Easy"
    },

    // Q2: Enums and Constants
    {
        q: "What is the best way to model the various sizes of parking spots (e.g., Small, Medium, Large) to ensure type safety and avoid magic strings?",
        options: ["Define them as string literals in the ParkingSpot class.", "Use a global static constant class.", "Define them using an Enum or constant enumeration.", "Store them in a configuration file."],
        answerIndex: 2,
        chapter: "1: Design Parking Lot",
        difficulty: "Easy"
    },

    // Q3: Data Structures for Availability
    {
        q: "To efficiently find an available parking spot of a specific type (e.g., only 'Large' spots for a Truck), what data structure is most appropriate to manage the free spots?",
        options: ["A single List/Array of all ParkingSpots.", "A HashMap/Dictionary where the key is the SpotType and the value is a Queue/List of available spots.", "A Binary Search Tree based on the Spot ID.", "A simple Set of all currently occupied spot IDs."],
        answerIndex: 1,
        chapter: "1: Design Parking Lot",
        difficulty: "Medium"
    },

    // Q4: Single Responsibility Principle (SRP)
    {
        q: "Applying the SRP, which class should be responsible for calculating the total parking fee based on the ticket and current time?",
        options: ["The ParkingTicket class.", "The EntryGate class.", "The FeeCalculator or PricingStrategy class.", "The main ParkingLot class."],
        answerIndex: 2,
        chapter: "1: Design Parking Lot",
        difficulty: "Medium"
    },

    // Q5: Design Pattern for Spot Assignment
    {
        q: "If the system needs to support multiple ways to find a parking spot (e.g., 'Nearest to entrance', 'Farthest from entrance', 'Cheapest available'), which design pattern is best suited for decoupling the spot selection logic?",
        options: ["Builder Pattern", "Strategy Pattern", "Observer Pattern", "Factory Pattern"],
        answerIndex: 1,
        chapter: "1: Design Parking Lot",
        difficulty: "Hard"
    },

    // Q6: Class Responsibilities (Gate)
    {
        q: "What is the primary responsibility of the `ExitGate` component in the LLD?",
        options: ["To manage all parking spots.", "To generate a new ParkingTicket.", "To process payment and unpark the vehicle.", "To calculate the parking duration."],
        answerIndex: 2,
        chapter: "1: Design Parking Lot",
        difficulty: "Easy"
    },

    // Q7: Concurrency and Thread Safety
    {
        q: "When a vehicle occupies a spot, what must be done to the shared collection of available parking spots to prevent a race condition where two vehicles are assigned the same spot?",
        options: ["Use optimistic locking (versioning) on the ParkingSpot object.", "Lock or synchronize access to the available spots collection.", "Use a non-blocking queue for spot selection.", "Ensure each spot has its own thread."],
        answerIndex: 1,
        chapter: "1: Design Parking Lot",
        difficulty: "Hard"
    },

    // Q8: Modeling the Ticket
    {
        q: "Which piece of information is LEAST essential to store directly within the `ParkingTicket` object at the time of entry?",
        options: ["Vehicle license plate number.", "Entry timestamp.", "The ID of the assigned ParkingSpot.", "The total amount paid (since payment occurs at exit)."],
        answerIndex: 3,
        chapter: "1: Design Parking Lot",
        difficulty: "Easy"
    },

    // Q9: Relationship Type
    {
        q: "The relationship between the `ParkingLot` class and the collection of `ParkingSpot` objects it manages is best described as:",
        options: ["Inheritance", "Association (Aggregation/Composition)", "Dependency", "Realization"],
        answerIndex: 1,
        chapter: "1: Design Parking Lot",
        difficulty: "Medium"
    },

    // Q10: Extensibility (Adding New Type)
    {
        q: "If a new vehicle type, 'Van', is introduced that requires a spot larger than a 'Car' but smaller than a 'Truck', which OOP principle ensures minimum code change in the spot assignment logic?",
        options: ["Liskov Substitution Principle (LSP)", "Dependency Inversion Principle (DIP)", "Open-Closed Principle (OCP)", "Interface Segregation Principle (ISP)"],
        answerIndex: 2,
        chapter: "1: Design Parking Lot",
        difficulty: "Medium"
    },

    // Q11: Decoupling Payment
    {
        q: "To easily integrate with multiple external payment systems (e.g., PayPal, Stripe, local card reader) without modifying the main `ExitGate` class, you should use the:",
        options: ["Decorator Pattern", "Adapter Pattern", "Iterator Pattern", "Template Method Pattern"],
        answerIndex: 1,
        chapter: "1: Design Parking Lot",
        difficulty: "Hard"
    },

    // Q12: Class Responsibility (Manager)
    {
        q: "The class responsible for maintaining the overall state (occupied/available) of all parking spots and centralizing the logic for assigning and freeing spots should be named:",
        options: ["ParkingSpot", "ParkingTicket", "ParkingGate", "ParkingManager or ParkingLot"],
        answerIndex: 3,
        chapter: "1: Design Parking Lot",
        difficulty: "Easy"
    },

    // Q13: Database Interaction Abstraction
    {
        q: "To follow the Dependency Inversion Principle (DIP), the `ParkingLot` class should interact with the database persistence layer through:",
        options: ["Direct SQL queries or ORM calls.", "A global static database utility class.", "A well-defined Interface/Abstract Repository class.", "A messaging queue (Kafka/RabbitMQ)."],
        answerIndex: 2,
        chapter: "1: Design Parking Lot",
        difficulty: "Medium"
    },

    // Q14: Spot Status
    {
        q: "The `ParkingSpot` class should have a state that tracks its current occupancy. Which type best represents the relationship to the vehicle currently parked there?",
        options: ["A boolean `isOccupied` flag.", "A reference/pointer to the `Vehicle` object, or null if free.", "An integer count of vehicles (should always be 0 or 1).", "A string holding the vehicle's type."],
        answerIndex: 1,
        chapter: "1: Design Parking Lot",
        difficulty: "Medium"
    },

    // Q15: Error Handling
    {
        q: "If an incoming vehicle requests a spot, but the `ParkingLot` system cannot find an available spot matching the size, the best LLD practice is to:",
        options: ["Return null from the assignment method.", "Throw a custom, descriptive exception (e.g., `NoSpotAvailableException`).", "Recursively try finding a smaller spot.", "Log a warning and automatically try a different spot type."],
        answerIndex: 1,
        chapter: "1: Design Parking Lot",
        difficulty: "Medium"
    },

    // Q16: Pricing Structure
    {
        q: "If parking rates change based on the hour (e.g., $5/hr for the first 2 hours, then $3/hr), the LLD should define a separate `HourlyRate` class that contains:",
        options: ["Only the total amount paid.", "A list of time slices and their corresponding fees.", "The entry and exit time.", "The vehicle's license plate."],
        answerIndex: 1,
        chapter: "1: Design Parking Lot",
        difficulty: "Medium"
    },

    // Q17: Decoupling I/O (Input/Output)
    {
        q: "To decouple the core parking logic from the physical I/O (like printing a ticket or showing a display message at the gate), the system should use the:",
        options: ["Decorator Pattern", "Command Pattern", "Factory Method Pattern", "Observer Pattern (or event listeners)"],
        answerIndex: 3,
        chapter: "1: Design Parking Lot",
        difficulty: "Hard"
    },

    // Q18: Abstract Gate
    {
        q: "Both `EntryGate` and `ExitGate` share common functionality (e.g., reading a barcode, user authentication). To avoid code duplication, they should ideally inherit from/implement a common:",
        options: ["GateManager class.", "Gate utility function.", "AbstractGate or Gate Interface.", "ParkingLot singleton."],
        answerIndex: 2,
        chapter: "1: Design Parking Lot",
        difficulty: "Easy"
    },

    // Q19: Design Pattern for Object Creation
    {
        q: "To centralize and abstract the creation of different vehicle objects (Car, Bike, Truck) based on user input, which creational design pattern is most suitable?",
        options: ["Singleton Pattern", "Factory Method Pattern", "Prototype Pattern", "Builder Pattern"],
        answerIndex: 1,
        chapter: "1: Design Parking Lot",
        difficulty: "Medium"
    },

    // Q20: Information Flow at Exit
    {
        q: "Upon a successful payment at the `ExitGate`, which crucial step must be taken to maintain system integrity?",
        options: ["The ExitGate must generate a new ticket.", "The ParkingManager must be notified to mark the corresponding spot as available.", "The ExitGate must immediately shut down the system.", "The entry time on the ticket must be updated."],
        answerIndex: 1,
        chapter: "1: Design Parking Lot",
        difficulty: "Easy"
    },

    // Q21: Class Field Type
    {
        q: "In the `Vehicle` class, the `licensePlate` field should be defined as:",
        options: ["A private mutable string.", "A private final/readonly string.", "A public mutable integer.", "A static array."],
        answerIndex: 1,
        chapter: "1: Design Parking Lot",
        difficulty: "Easy"
    },

    // Q22: Violating SRP Example
    {
        q: "Which scenario is a clear violation of the Single Responsibility Principle (SRP) in the Parking Lot LLD?",
        options: ["The `ParkingLot` class manages all spots.", "The `FeeCalculator` class calculates the fee.", "The `EntryGate` class both prints the ticket AND validates vehicle credentials.", "The `Vehicle` class stores its size and license plate."],
        answerIndex: 2,
        chapter: "1: Design Parking Lot",
        difficulty: "Medium"
    },

    // Q23: Calculating Revenue
    {
        q: "For generating a daily revenue report, the LLD suggests using a separate `ReportingService` that aggregates data from:",
        options: ["The total count of all parking spots.", "A persistence layer (e.g., a database table) where completed tickets/transactions are logged.", "The entry gate's uptime logs.", "The currently occupied spots only."],
        answerIndex: 1,
        chapter: "1: Design Parking Lot",
        difficulty: "Medium"
    },

    // Q24: Spot Sizing Logic
    {
        q: "A `Bike` should be able to park in a 'Small', 'Medium', or 'Large' spot. This mapping logic should primarily reside in:",
        options: ["A complex conditional block inside the `Vehicle` class.", "A standalone `SpotMatchingService` or method within the `ParkingManager`.", "The `ParkingTicket` class's constructor.", "A public static method in the `ParkingSpot` class."],
        answerIndex: 1,
        chapter: "1: Design Parking Lot",
        difficulty: "Hard"
    },

    // Q25: Gate Location Data
    {
        q: "Why is it important for the `Gate` class to store its own unique ID and location information (e.g., a `gateNumber` field)?",
        options: ["To prevent concurrent access to the central system.", "To support scalability by distributing load to specific gate servers.", "To log transactions tied to a physical location for auditing and debugging.", "To calculate the parking fee accurately."],
        answerIndex: 2,
        chapter: "1: Design Parking Lot",
        difficulty: "Medium"
    }
];

export {chapter_01_quiz_data};