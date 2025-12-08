# Mermaid Diagram Examples

This file contains comprehensive examples of different Mermaid diagram types that you can use with the Google Docs Mermaid Converter.

## Table of Contents

1. [Flowcharts](#flowcharts)
2. [Sequence Diagrams](#sequence-diagrams)
3. [Class Diagrams](#class-diagrams)
4. [State Diagrams](#state-diagrams)
5. [Entity Relationship Diagrams](#entity-relationship-diagrams)
6. [Gantt Charts](#gantt-charts)
7. [Pie Charts](#pie-charts)
8. [Git Graphs](#git-graphs)
9. [User Journey Diagrams](#user-journey-diagrams)
10. [Quadrant Charts](#quadrant-charts)

---

## Flowcharts

### Basic Flowchart

```
<<<mermaid
graph TD
    A[Start] --> B{Is it working?}
    B -->|Yes| C[Great!]
    B -->|No| D[Debug]
    D --> B
    C --> E[End]
mermaid>>>
```

### Left-to-Right Flowchart

```
<<<mermaid
graph LR
    A[Hard edge] -->|Link text| B(Round edge)
    B --> C{Decision}
    C -->|One| D[Result one]
    C -->|Two| E[Result two]
mermaid>>>
```

### Complex Flowchart

```
<<<mermaid
graph TB
    Start([Start Process]) --> Input[/User Input/]
    Input --> Validate{Valid?}
    Validate -->|No| Error[Display Error]
    Error --> Input
    Validate -->|Yes| Process[Process Data]
    Process --> Save[(Save to Database)]
    Save --> Success[/Success Message/]
    Success --> End([End])
mermaid>>>
```

---

## Sequence Diagrams

### Basic Sequence

```
<<<mermaid
sequenceDiagram
    participant Alice
    participant Bob
    Alice->>John: Hello John, how are you?
    loop Healthcheck
        John->>John: Fight against hypochondria
    end
    Note right of John: Rational thoughts prevail!
    John-->>Alice: Great!
    John->>Bob: How about you?
    Bob-->>John: Jolly good!
mermaid>>>
```

### API Request Flow

```
<<<mermaid
sequenceDiagram
    participant Client
    participant API
    participant Database

    Client->>+API: POST /login
    API->>+Database: Query user
    Database-->>-API: User data
    API->>API: Validate password
    API-->>-Client: Auth token

    Client->>+API: GET /profile
    Note over API: Validate token
    API->>+Database: Fetch profile
    Database-->>-API: Profile data
    API-->>-Client: Return profile
mermaid>>>
```

---

## Class Diagrams

### Basic Class Diagram

```
<<<mermaid
classDiagram
    class Animal {
        +String name
        +int age
        +makeSound()
        +eat()
    }

    class Dog {
        +String breed
        +bark()
    }

    class Cat {
        +String color
        +meow()
    }

    Animal <|-- Dog
    Animal <|-- Cat
mermaid>>>
```

### E-commerce System

```
<<<mermaid
classDiagram
    class User {
        +String username
        +String email
        +String password
        +login()
        +logout()
    }

    class Product {
        +String name
        +float price
        +int stock
        +updateStock()
    }

    class Order {
        +int orderId
        +Date orderDate
        +String status
        +calculateTotal()
    }

    class ShoppingCart {
        +addItem()
        +removeItem()
        +checkout()
    }

    User "1" --> "*" Order
    Order "*" --> "*" Product
    User "1" --> "1" ShoppingCart
    ShoppingCart "*" --> "*" Product
mermaid>>>
```

---

## State Diagrams

### Basic State Diagram

```
<<<mermaid
stateDiagram-v2
    [*] --> Still
    Still --> [*]

    Still --> Moving
    Moving --> Still
    Moving --> Crash
    Crash --> [*]
mermaid>>>
```

### Order Processing States

```
<<<mermaid
stateDiagram-v2
    [*] --> Pending

    Pending --> Processing: Payment Confirmed
    Pending --> Cancelled: Cancel Order

    Processing --> Shipped: Items Ready
    Processing --> Cancelled: Out of Stock

    Shipped --> Delivered: Received
    Shipped --> Returned: Return Request

    Delivered --> [*]
    Returned --> Refunded
    Refunded --> [*]
    Cancelled --> [*]
mermaid>>>
```

---

## Entity Relationship Diagrams

### Blog Database Schema

```
<<<mermaid
erDiagram
    USER ||--o{ POST : creates
    USER ||--o{ COMMENT : writes
    POST ||--o{ COMMENT : has
    POST }o--|| CATEGORY : belongs_to
    POST }o--o{ TAG : tagged_with

    USER {
        int id PK
        string username
        string email
        datetime created_at
    }

    POST {
        int id PK
        string title
        text content
        int user_id FK
        int category_id FK
        datetime published_at
    }

    COMMENT {
        int id PK
        text content
        int user_id FK
        int post_id FK
        datetime created_at
    }

    CATEGORY {
        int id PK
        string name
    }

    TAG {
        int id PK
        string name
    }
mermaid>>>
```

---

## Gantt Charts

### Project Timeline

```
<<<mermaid
gantt
    title Project Development Timeline
    dateFormat YYYY-MM-DD
    section Planning
    Requirements gathering    :done, req, 2025-01-01, 2025-01-15
    Design phase             :done, design, 2025-01-16, 2025-02-01

    section Development
    Backend development      :active, backend, 2025-02-01, 2025-03-15
    Frontend development     :frontend, 2025-02-15, 2025-03-30
    Database setup          :crit, db, 2025-02-01, 2025-02-10

    section Testing
    Unit testing            :test1, 2025-03-15, 2025-03-25
    Integration testing     :test2, 2025-03-25, 2025-04-05
    User acceptance testing :crit, uat, 2025-04-05, 2025-04-15

    section Deployment
    Production deployment   :milestone, deploy, 2025-04-20, 1d
mermaid>>>
```

### Sprint Planning

```
<<<mermaid
gantt
    title Sprint 1 - Two Weeks
    dateFormat YYYY-MM-DD

    section Backend
    User authentication API   :a1, 2025-01-08, 3d
    Profile API              :a2, after a1, 2d
    Order management API     :a3, after a2, 3d

    section Frontend
    Login page              :b1, 2025-01-08, 2d
    Dashboard               :b2, after b1, 3d
    Order page              :b3, after b2, 3d

    section Testing
    Unit tests              :c1, 2025-01-15, 2d
    Integration tests       :c2, after c1, 2d

    section Review
    Sprint review           :milestone, m1, 2025-01-19, 1d
mermaid>>>
```

---

## Pie Charts

### Market Share

```
<<<mermaid
pie title Market Share 2025
    "Company A" : 45
    "Company B" : 25
    "Company C" : 15
    "Others" : 15
mermaid>>>
```

### Budget Allocation

```
<<<mermaid
pie title Project Budget Allocation
    "Development" : 40
    "Design" : 20
    "Testing" : 15
    "Marketing" : 15
    "Operations" : 10
mermaid>>>
```

---

## Git Graphs

### Feature Branch Workflow

```
<<<mermaid
gitGraph
    commit id: "Initial commit"
    commit id: "Add README"
    branch develop
    checkout develop
    commit id: "Setup project"
    branch feature/login
    checkout feature/login
    commit id: "Add login form"
    commit id: "Add validation"
    checkout develop
    merge feature/login
    branch feature/dashboard
    checkout feature/dashboard
    commit id: "Create dashboard"
    checkout develop
    merge feature/dashboard
    checkout main
    merge develop tag: "v1.0.0"
mermaid>>>
```

---

## User Journey Diagrams

### Customer Purchase Journey

```
<<<mermaid
journey
    title Customer Purchase Journey
    section Discover
      Browse products: 5: Customer
      View details: 4: Customer
      Read reviews: 3: Customer
    section Decide
      Compare prices: 4: Customer
      Add to cart: 5: Customer
    section Purchase
      Checkout: 3: Customer
      Enter payment: 2: Customer, System
      Confirm order: 5: Customer, System
    section Post-Purchase
      Receive confirmation: 5: System
      Track shipment: 4: Customer, System
      Receive product: 5: Customer
mermaid>>>
```

---

## Quadrant Charts

### Priority Matrix

```
<<<mermaid
quadrantChart
    title Priority Matrix - Task Management
    x-axis Low Effort --> High Effort
    y-axis Low Impact --> High Impact
    quadrant-1 Do First
    quadrant-2 Schedule
    quadrant-3 Delegate
    quadrant-4 Eliminate
    Fix critical bug: [0.9, 0.9]
    Add new feature: [0.7, 0.6]
    Update documentation: [0.3, 0.4]
    Refactor code: [0.6, 0.5]
    Team meeting: [0.2, 0.3]
    Performance optimization: [0.8, 0.8]
mermaid>>>
```

---

## Tips for Best Results

1. **Keep it Simple**: Start with basic diagrams and add complexity as needed
2. **Test First**: Use [Mermaid Live Editor](https://mermaid.live) to test your syntax
3. **Use Proper Markers**: Always wrap your code with `<<<mermaid` and `mermaid>>>`
4. **Check Syntax**: Mermaid is whitespace-sensitive, ensure proper indentation
5. **Background Color**: Default is white, but you can change it in Code.gs

## Common Syntax Issues

### ❌ Wrong
```
<<<mermaid
graph TD
A->B
mermaid>>>
```

### ✅ Correct
```
<<<mermaid
graph TD
    A --> B
mermaid>>>
```

---

## More Resources

- [Official Mermaid Documentation](https://mermaid.js.org)
- [Mermaid Live Editor](https://mermaid.live)
- [Mermaid Cheat Sheet](https://jojozhuang.github.io/tutorial/mermaid-cheat-sheet/)

Happy Diagramming! 🎨
