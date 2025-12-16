// Data structure for the quiz: 25 questions focused on Chapter 3: Design a Vending Machine
const chapter_03_quiz_data = [
    // --- CHAPTER 3: DESIGN A VENDING MACHINE (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Design Pattern
    {
        q: "Which design pattern is most fundamental to modeling the Vending Machine's behavior (e.g., waiting for selection, dispensing item, returning change)?",
        options: ["Factory Pattern", "Singleton Pattern", "State Pattern", "Observer Pattern"],
        answerIndex: 2,
        chapter: "3: Design a Vending Machine",
        difficulty: "Easy"
    },

    // Q2: Class Responsibility (Inventory)
    {
        q: "Which class should be solely responsible for managing the count and price of all stored products (e.g., adding stock, checking availability)?",
        options: ["VendingMachine", "ItemDispenser", "InventoryManager", "CoinHandler"],
        answerIndex: 2,
        chapter: "3: Design a Vending Machine",
        difficulty: "Easy"
    },

    // Q3: Modeling Currency
    {
        q: "What is the best way to model the various coin and note denominations accepted by the machine (e.g., 5c, 10c, $1)?",
        options: ["As a map of coin names to integer values.", "As separate classes inheriting from an abstract `Currency` class.", "Using an Enum for `Denomination` types with associated fixed values.", "As string literals in the main controller."],
        answerIndex: 2,
        chapter: "3: Design a Vending Machine",
        difficulty: "Easy"
    },

    // Q4: State Pattern Transition
    {
        q: "In the State Pattern implementation, what event typically triggers the transition from the `SelectionMadeState` to the `DispenseItemState`?",
        options: ["The machine running out of stock.", "The user inserting the first coin.", "Successful validation that the inserted money is sufficient for the selected item.", "The power button being pressed."],
        answerIndex: 2,
        chapter: "3: Design a Vending Machine",
        difficulty: "Medium"
    },

    // Q5: Handling Change Return (Strategy)
    {
        q: "If the Vending Machine needs to support multiple algorithms for minimizing the number of coins returned as change, which design pattern should be used?",
        options: ["Builder Pattern", "Decorator Pattern", "Strategy Pattern", "Iterator Pattern"],
        answerIndex: 2,
        chapter: "3: Design a Vending Machine",
        difficulty: "Medium"
    },

    // Q6: Exception Handling
    {
        q: "If a user attempts to select an item when the machine is in the `IdleState`, the LLD should dictate that the system should:",
        options: ["Ignore the input.", "Move directly to the `DispenseItemState`.", "Throw a specific exception like `InvalidStateException`.", "Switch to the `PaymentPendingState`."],
        answerIndex: 2,
        chapter: "3: Design a Vending Machine",
        difficulty: "Medium"
    },

    // Q7: Single Responsibility Principle (SRP)
    {
        q: "To adhere to SRP, the logic for actually dropping the item into the collection tray should reside in a dedicated class, separate from the main `VendingMachine` controller, typically named:",
        options: ["InventoryManager", "ChangeReturnMechanism", "ItemDispenser", "VendingMachineState"],
        answerIndex: 2,
        chapter: "3: Design a Vending Machine",
        difficulty: "Medium"
    },

    // Q8: State Modeling
    {
        q: "In a robust LLD, the different possible statuses of the Vending Machine (e.g., IDLE, HAS_MONEY, OUT_OF_STOCK) should be centrally defined using:",
        options: ["An integer status code.", "A global array of strings.", "A `VendingMachineState` Enum.", "A boolean flag collection."],
        answerIndex: 2,
        chapter: "3: Design a Vending Machine",
        difficulty: "Easy"
    },

    // Q9: Class Relationships
    {
        q: "The relationship between the `VendingMachine` class and the `CoinInventory` class (which manages coins available for change) is a form of:",
        options: ["Inheritance", "Realization", "Composition (or Aggregation)", "Dependency Inversion"],
        answerIndex: 2,
        chapter: "3: Design a Vending Machine",
        difficulty: "Easy"
    },

    // Q10: Object Creation (Factory)
    {
        q: "If the machine accepts different types of input (Coin, Note, CardSwipe), and each needs to be handled differently, a `PaymentFactory` should be used to create the appropriate:",
        options: ["Vending Machine State objects.", "Change Return Strategy objects.", "PaymentMethod objects (based on input type).", "Dispensing Mechanism objects."],
        answerIndex: 2,
        chapter: "3: Design a Vending Machine",
        difficulty: "Medium"
    },

    // Q11: Extensibility (New Payment Method)
    {
        q: "If you need to add support for a new payment type (e.g., QR Code payment) without altering the existing payment handling classes, which design pattern should be used in conjunction with the OCP?",
        options: ["Adapter Pattern", "Memento Pattern", "Singleton Pattern", "Flyweight Pattern"],
        answerIndex: 0,
        chapter: "3: Design a Vending Machine",
        difficulty: "Hard"
    },

    // Q12: Class Structure (Item)
    {
        q: "The `Item` class should minimally contain which set of immutable fields?",
        options: ["Name, Price, Location in machine, Stock count", "Location in machine, Stock count, Purchase history", "Name, Price, Item ID", "Price, Stock count, Time of last restock"],
        answerIndex: 2,
        chapter: "3: Design a Vending Machine",
        difficulty: "Easy"
    },

    // Q13: Data Structure (Inventory Storage)
    {
        q: "To quickly retrieve an item by its selection code (e.g., 'A1', 'B5'), the `InventoryManager` should use what primary data structure to store the items?",
        options: ["A simple List/Array, requiring linear search.", "A Stack for LIFO access.", "A HashMap/Dictionary mapping the selection code (String) to the Item object.", "A Binary Search Tree based on the Item price."],
        answerIndex: 2,
        chapter: "3: Design a Vending Machine",
        difficulty: "Medium"
    },

    // Q14: State Pattern Benefits
    {
        q: "The primary benefit of using the State Pattern in the Vending Machine LLD is that it:",
        options: ["Reduces the total number of classes.", "Centralizes all decision-making in one giant switch statement.", "Encapsulates behavior for each state into separate classes, making transitions explicit and the design cleaner.", "Allows for easy saving and restoration of the machine's history."],
        answerIndex: 2,
        chapter: "3: Design a Vending Machine",
        difficulty: "Medium"
    },

    // Q15: Liskov Substitution Principle (LSP)
    {
        q: "If you define an abstract `VendingSlot` class, and then create concrete classes like `SnackSlot` and `DrinkSlot`, LSP ensures that:",
        options: ["All slots must dispense the same type of item.", "The `VendingMachine` can interact with any concrete slot object through the `VendingSlot` interface without knowing the specific type.", "All slots have the same exact physical dimensions.", "Only one type of slot can exist in the machine."],
        answerIndex: 1,
        chapter: "3: Design a Vending Machine",
        difficulty: "Hard"
    },

    // Q16: Decoupling External Systems
    {
        q: "To hide the internal complexity of the Vending Machine's multiple subsystems (Inventory, Payment, Dispenser) from an external monitoring system, which structural pattern should be employed?",
        options: ["Proxy Pattern", "Bridge Pattern", "Flyweight Pattern", "Facade Pattern"],
        answerIndex: 3,
        chapter: "3: Design a Vending Machine",
        difficulty: "Hard"
    },

    // Q17: Error Handling (Insufficient Money)
    {
        q: "If the user selects an item but `currentBalance < itemPrice`, the machine should transition to a state that:",
        options: ["Immediately dispenses the item.", "Throws a fatal system error.", "Returns all inserted coins immediately.", "Prompts the user for more money (e.g., `PaymentPendingState`)."],
        answerIndex: 3,
        chapter: "3: Design a Vending Machine",
        difficulty: "Easy"
    },

    // Q18: Abstract Class for Slots
    {
        q: "What methods should an abstract `ItemSlot` class enforce for all concrete slot implementations (e.g., `SlotA1`)?",
        options: ["`getManufacturerDetails()`, `getAuditLog()`", "`getItem()`, `getCost()`, `decrementStock()`", "`initializeDatabaseConnection()`, `shutdown()`", "`calculateChange()`, `returnCoins()`"],
        answerIndex: 1,
        chapter: "3: Design a Vending Machine",
        difficulty: "Medium"
    },

    // Q19: Interface Segregation Principle (ISP)
    {
        q: "If the `VendingMachine` interface is split into `IAdminOperations` (e.g., `restock()`) and `ICustomerOperations` (e.g., `selectItem()`), this adheres to:",
        options: ["Open-Closed Principle (OCP)", "Interface Segregation Principle (ISP)", "Single Responsibility Principle (SRP)", "Dependency Inversion Principle (DIP)"],
        answerIndex: 1,
        chapter: "3: Design a Vending Machine",
        difficulty: "Hard"
    },

    // Q20: Dependency Inversion Principle (DIP)
    {
        q: "To follow DIP, the high-level `VendingMachine` controller should depend on:",
        options: ["The concrete `InventoryManager` class.", "A concrete `ChangeReturnAlgorithm` class.", "Abstractions (Interfaces/Abstract Classes) for `IInventoryManager` and `IChangeCalculator`.", "The physical hardware components."],
        answerIndex: 2,
        chapter: "3: Design a Vending Machine",
        difficulty: "Medium"
    },

    // Q21: Transaction Logic (Atomicity)
    {
        q: "The critical transaction—decrementing inventory, dispensing the item, and calculating/returning change—must be atomic. In an LLD, this usually means these steps are handled within a single:",
        options: ["Asynchronous thread.", "Database commit or transaction block.", "Global static method.", "Recursive function call."],
        answerIndex: 1,
        chapter: "3: Design a Vending Machine",
        difficulty: "Medium"
    },

    // Q22: Role of VendingMachineController
    {
        q: "The `VendingMachineController` (the context in the State Pattern) should primarily be responsible for:",
        options: ["Implementing the logic for every single state's behavior.", "Holding the current `VendingMachineState` object and delegating requests to it.", "Calculating the minimum number of coins for change.", "Managing the database persistence layer."],
        answerIndex: 1,
        chapter: "3: Design a Vending Machine",
        difficulty: "Easy"
    },

    // Q23: Modeling Coin Inventory
    {
        q: "How should the `CoinInventory` class efficiently track the number of available coins for each denomination to ensure accurate change return?",
        options: ["Using a list of all coins inserted since startup.", "Using a HashMap/Dictionary where the key is the coin denomination (Enum) and the value is the quantity (Integer).", "A single integer representing the total cash value.", "Separate boolean flags for each coin type."],
        answerIndex: 1,
        chapter: "3: Design a Vending Machine",
        difficulty: "Easy"
    },

    // Q24: Concurrency
    {
        q: "If multiple users interact with the machine simultaneously (e.g., one inserts money while another selects an item), what is the primary concurrency concern?",
        options: ["Ensuring the machine's external temperature remains constant.", "Preventing race conditions when updating shared resources like `currentBalance` and `inventoryCount`.", "Locking the display screen for all users.", "Synchronizing the sound effects."],
        answerIndex: 1,
        chapter: "3: Design a Vending Machine",
        difficulty: "Hard"
    },

    // Q25: Design for Audit/Logging
    {
        q: "Which LLD component should be primarily responsible for logging every critical event (selection, coin insertion, dispense, error) to a persistent store?",
        options: ["A centralized `AuditLoggerService` or `EventBus`.", "The `Item` class itself.", "Only the `ErrorState` class.", "The user interface display."],
        answerIndex: 0,
        chapter: "3: Design a Vending Machine",
        difficulty: "Medium"
    }
];

export { chapter_03_quiz_data };