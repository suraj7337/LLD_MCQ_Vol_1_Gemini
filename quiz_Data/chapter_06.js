// Data structure for the quiz: 25 questions focused on Chapter 6: Design Coffee Vending Machine
const chapter_06_quiz_data = [
    // --- CHAPTER 6: DESIGN COFFEE VENDING MACHINE (25 QUESTIONS - LOW-LEVEL DESIGN) ---

    // Q1: Core Design Pattern (Object Construction)
    {
        q: "Which creational design pattern is most suitable for constructing complex beverages (e.g., Espresso with 2 sugars and extra foam) from a defined set of steps and optional ingredients?",
        options: ["Factory Method Pattern", "Prototype Pattern", "Builder Pattern", "Singleton Pattern"],
        answerIndex: 2,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Medium"
    },

    // Q2: Class Responsibility (SRP)
    {
        q: "To adhere to the Single Responsibility Principle (SRP), which class should be solely responsible for determining the ingredients and steps required for a specific drink (e.g., Latte)?",
        options: ["VendingMachineController", "Recipe", "InventoryService", "PaymentProcessor"],
        answerIndex: 1,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Easy"
    },

    // Q3: Core Design Pattern (State)
    {
        q: "Similar to a regular Vending Machine, which pattern is essential for modeling the operational status of the Coffee Vending Machine (e.g., Idle, Collecting Money, Preparing Drink)?",
        options: ["Strategy Pattern", "State Pattern", "Command Pattern", "Adapter Pattern"],
        answerIndex: 1,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Easy"
    },

    // Q4: Extensibility (OCP)
    {
        q: "If a new drink, 'Mocha Swirl', is added, the system should allow its addition without modifying the existing `RecipeManager`. This is achieved by adhering to the:",
        options: ["Liskov Substitution Principle (LSP)", "Open-Closed Principle (OCP)", "Interface Segregation Principle (ISP)", "Dependency Inversion Principle (DIP)"],
        answerIndex: 1,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Medium"
    },

    // Q5: Class Responsibility (Mixing)
    {
        q: "The complex logic involving precise timing and sequencing of adding ingredients (water heating, stirring, dispensing powder) should be encapsulated in a dedicated class, such as:",
        options: ["Recipe", "DispensingUnit or Mixer", "Ingredient", "UserInterface"],
        answerIndex: 1,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Medium"
    },

    // Q6: Exception Handling
    {
        q: "If a user selects a drink but the `InventoryService` reports insufficient milk powder, the machine should transition to a specific state or throw a custom exception like:",
        options: ["OutOfMoneyException", "IngredientNotAvailableException", "InvalidSelectionException", "PowerFailureException"],
        answerIndex: 1,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Easy"
    },

    // Q7: Design Pattern for Payment
    {
        q: "To support various payment methods (Card, Cash, Mobile App) and integrate them seamlessly into the machine, the core payment logic should be decoupled using the:",
        options: ["Singleton Pattern", "Factory Method Pattern", "Strategy Pattern", "Decorator Pattern"],
        answerIndex: 2,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Medium"
    },

    // Q8: Modeling Ingredients
    {
        q: "The `Ingredient` class should minimally contain:",
        options: ["Location in machine, Stock Count, Daily Consumption.", "Name, Unit Cost, Available Quantity.", "Recipe steps, Mixing time, Max temperature.", "User ID, Transaction ID, Payment status."],
        answerIndex: 1,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Easy"
    },

    // Q9: Concurrency (Mixing and Inventory)
    {
        q: "During the concurrent preparation of two separate drinks, what is the primary risk concerning the `InventoryService`?",
        options: ["One drink is poured into the wrong cup.", "A race condition leading to inaccurate inventory counts, potentially allowing a third customer to order a drink that cannot be fulfilled.", "The water temperature fluctuating.", "The user interface freezing."],
        answerIndex: 1,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Hard"
    },

    // Q10: Data Structure for Recipes
    {
        q: "To allow the machine to quickly look up the recipe and cost based on the user's drink selection name (e.g., 'Cappuccino'), the `RecipeManager` should store recipes in a:",
        options: ["Linked List.", "HashMap/Dictionary where the key is the beverage name.", "Priority Queue.", "Stack."],
        answerIndex: 1,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Easy"
    },

    // Q11: Decoupling Hardware (DIP)
    {
        q: "To follow DIP, the `MixingUnit` should depend on an abstraction for temperature control, such as:",
        options: ["The concrete `HeaterRelay` class.", "The `TemperatureSensor` object.", "An `ITemperatureController` interface.", "A simple `boolean` flag."],
        answerIndex: 2,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Medium"
    },

    // Q12: Class Relationships
    {
        q: "The relationship between a `Beverage` (the product) and the various `Ingredient` objects required is typically modeled as:",
        options: ["Inheritance", "Association (Composition/Aggregation)", "Dependency Inversion", "Realization"],
        answerIndex: 1,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Easy"
    },

    // Q13: Interface Segregation Principle (ISP)
    {
        q: "The main `IMachine` interface should be split into `IAdminMaintenance` (e.g., `restock()`, `audit()`) and `ICustomerOperation` (e.g., `selectDrink()`, `insertMoney()`). This adheres to:",
        options: ["Open-Closed Principle (OCP)", "Interface Segregation Principle (ISP)", "Liskov Substitution Principle (LSP)", "Single Responsibility Principle (SRP)"],
        answerIndex: 1,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Hard"
    },

    // Q14: Design Pattern for User Interface Updates
    {
        q: "When the machine transitions state (e.g., from 'Preparing Drink' to 'Dispensing'), the User Interface needs to be updated. Which pattern best handles this one-to-many communication?",
        options: ["Factory Pattern", "Observer Pattern", "Command Pattern", "Adapter Pattern"],
        answerIndex: 1,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Medium"
    },

    // Q15: Modeling Recipe Steps (Template Method)
    {
        q: "If all drinks follow a fixed high-level sequence (1. Heat Water, 2. Add Powder, 3. Mix, 4. Dispense), but the details of steps 2 and 3 vary, this structure is best modeled using the:",
        options: ["Template Method Pattern", "Chain of Responsibility Pattern", "Decorator Pattern", "Proxy Pattern"],
        answerIndex: 0,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Hard"
    },

    // Q16: Data Validation
    {
        q: "Before initiating the `DispensingUnit`, the LLD must ensure two critical validations have passed: sufficient payment and sufficient:",
        options: ["Electricity supply.", "User patience.", "Ingredient inventory.", "Network connection."],
        answerIndex: 2,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Easy"
    },

    // Q17: Transaction Atomicity
    {
        q: "The critical transaction of deducting ingredients from inventory AND completing the payment must be atomic. How is this typically enforced in LLD?",
        options: ["By setting a global boolean flag.", "By locking the entire machine during the process.", "By performing both operations within a single, consistent database transaction or synchronized block.", "By using an asynchronous message queue."],
        answerIndex: 2,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Medium"
    },

    // Q18: Configuration Abstraction
    {
        q: "To allow the machine to easily adjust parameters like 'default milk quantity' or 'max sugar scoops' without code changes, these should be stored in:",
        options: ["Hardcoded constants in the `MixingUnit`.", "A dynamic, immutable `ConfigurationObject` retrieved by a dedicated service.", "Public static variables.", "The drink's serving cup."],
        answerIndex: 1,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Medium"
    },

    // Q19: Liskov Substitution Principle (LSP)
    {
        q: "If `ICoffeeIngredient` is implemented by `MilkPowder` and `CocoaPowder`, LSP ensures that a `DispensingUnit` expecting `ICoffeeIngredient` can handle instances of either concrete type without issue, provided they correctly implement common methods like:",
        options: ["`checkExpiryDate()`.", "`getManufacturingPlant()`.", "`dispenseQuantity(amount)`.", "`setNewPrice(price)`."],
        answerIndex: 2,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Medium"
    },

    // Q20: Handling User Cancellation
    {
        q: "If the user cancels the transaction while in the `PaymentPendingState`, the machine must transition to the `RefundState`, where the primary responsibility is to:",
        options: ["Start preparing the drink anyway.", "Return the exact amount of money inserted to the user.", "Switch to the Admin Maintenance mode.", "Ask the user to select another drink immediately."],
        answerIndex: 1,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Easy"
    },

    // Q21: Decoupling Error Logging
    {
        q: "When a hardware failure occurs (e.g., heater element fails), the `MixingUnit` should generate an event that is consumed by a separate `AuditLogService`. This demonstrates the principle of:",
        options: ["High coupling.", "Tight integration.", "Decoupling via events (SRP).", "Direct dependence."],
        answerIndex: 2,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Easy"
    },

    // Q22: Modeling Temperature
    {
        q: "A `TemperatureSensor` object should be designed to hold the current temperature reading and provide a method to check if the temperature is within the required range. This is an example of:",
        options: ["Encapsulation", "Polymorphism", "Abstraction violation", "The Builder Pattern"],
        answerIndex: 0,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Easy"
    },

    // Q23: Strategy Pattern for Change
    {
        q: "The `ChangeReturnStrategy` is responsible for calculating the change. What is a typical concrete implementation of this strategy?",
        options: ["RandomCoinReturnStrategy.", "MaximizeCoinCountStrategy.", "MinimizeCoinCountStrategy (Greedy Algorithm).", "AlwaysReturnZeroChangeStrategy."],
        answerIndex: 2,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Medium"
    },

    // Q24: Abstraction for Hardware Interaction
    {
        q: "If the system uses a low-level device driver to communicate with the physical solenoids, the LLD should wrap this driver in a higher-level interface or class to prevent the business logic from depending on:",
        options: ["High-level concepts.", "The specific details of the hardware interface (DIP).", "The Recipe object.", "The payment amount."],
        answerIndex: 1,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Medium"
    },

    // Q25: System Health Monitoring
    {
        q: "A separate `HealthCheckService` periodically checks the status of ingredients and payments. If it finds a critical issue, it should trigger the machine to enter the:",
        options: ["Dispensing State.", "Error State or OutOfService State.", "PaymentPending State.", "Refund State."],
        answerIndex: 1,
        chapter: "6: Design Coffee Vending Machine",
        difficulty: "Easy"
    }
];

export { chapter_06_quiz_data };