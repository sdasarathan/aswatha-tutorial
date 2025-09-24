// Application data
const conceptsData = [
    {"id": 1, "category": "Core Python Concepts", "question": "What is Python?", "answer": "Python is a high-level, interpreted, general-purpose programming language with simple syntax and vast libraries."},
    {"id": 2, "category": "Core Python Concepts", "question": "Is Python case sensitive?", "answer": "Yes, identifiers and keywords are case sensitive in Python."},
    {"id": 3, "category": "Core Python Concepts", "question": "What is the difference between a list and a tuple?", "answer": "Lists are mutable and slower, while tuples are immutable and faster."},
    {"id": 4, "category": "Core Python Concepts", "question": "What is PEP 8?", "answer": "PEP 8 is Python's official style guide for code formatting and best practices."},
    {"id": 5, "category": "Core Python Concepts", "question": "What is a Python module?", "answer": "A file containing Python code that can be imported and used in other programs."},
    {"id": 6, "category": "Core Python Concepts", "question": "How to copy an object in Python?", "answer": "Use the assignment operator (=) for a shallow copy, or the copy module for deep copies."},
    {"id": 7, "category": "Data Structures", "question": "How do you create a set?", "answer": "Using curly braces: my_set = {1, 2, 3}.", "code": "my_set = {1, 2, 3}\n# or\nmy_set = set([1, 2, 3])"},
    {"id": 8, "category": "Data Structures", "question": "What's the difference between remove() and pop() in lists?", "answer": "remove() deletes by value, pop() removes and returns by index.", "code": "my_list = [1, 2, 3, 4]\nmy_list.remove(2)  # removes value 2\npopped = my_list.pop(1)  # removes and returns item at index 1"},
    {"id": 9, "category": "Data Structures", "question": "When would you use a tuple over a list?", "answer": "When immutability is needed, and for faster access."},
    {"id": 10, "category": "Data Structures", "question": "How are lists different from arrays?", "answer": "Lists can store different types; arrays (from the array module) have the same types."},
    {"id": 11, "category": "Data Structures", "question": "How to iterate over a dictionary?", "answer": "Using .items(), .keys() or .values(): for key, value in dict.items():.", "code": "my_dict = {'a': 1, 'b': 2}\n\n# Iterate over key-value pairs\nfor key, value in my_dict.items():\n    print(f'{key}: {value}')\n\n# Iterate over keys only\nfor key in my_dict.keys():\n    print(key)\n\n# Iterate over values only\nfor value in my_dict.values():\n    print(value)"},
    {"id": 12, "category": "Data Structures", "question": "What is a set in Python?", "answer": "A collection of unique, unordered elements."},
    {"id": 13, "category": "Data Structures", "question": "How do you reverse a list?", "answer": "Using list.reverse() or list[::-1].", "code": "my_list = [1, 2, 3, 4]\n\n# Method 1: reverse in place\nmy_list.reverse()\nprint(my_list)  # [4, 3, 2, 1]\n\n# Method 2: create new reversed list\nreversed_list = my_list[::-1]"},
    {"id": 14, "category": "OOP in Python", "question": "What is a class?", "answer": "A blueprint for creating objects (instances) with attributes and methods.", "code": "class Dog:\n    def __init__(self, name):\n        self.name = name\n    \n    def bark(self):\n        return f'{self.name} says woof!'\n\nmy_dog = Dog('Buddy')\nprint(my_dog.bark())"},
    {"id": 15, "category": "OOP in Python", "question": "How is inheritance implemented in Python?", "answer": "Using class Child(Parent): pass.", "code": "class Animal:\n    def __init__(self, name):\n        self.name = name\n    \n    def speak(self):\n        pass\n\nclass Dog(Animal):\n    def speak(self):\n        return f'{self.name} barks'\n\ndog = Dog('Rex')\nprint(dog.speak())"},
    {"id": 16, "category": "OOP in Python", "question": "What is multiple inheritance?", "answer": "A class inheriting from more than one parent class."},
    {"id": 17, "category": "OOP in Python", "question": "What are @staticmethod and @classmethod?", "answer": "@staticmethod doesn't access instance or class, @classmethod accesses class via cls parameter."},
    {"id": 18, "category": "OOP in Python", "question": "Role of the __init__ method?", "answer": "It is the constructor of a class, called when an object is created."},
    {"id": 19, "category": "OOP in Python", "question": "What is polymorphism?", "answer": "Ability to use a single interface for different data types."},
    {"id": 20, "category": "Functions and Coding", "question": "How is a function defined?", "answer": "Using the def keyword: def my_func(): pass.", "code": "def greet(name):\n    return f'Hello, {name}!'\n\nresult = greet('World')\nprint(result)"},
    {"id": 21, "category": "Functions and Coding", "question": "What are *args and **kwargs?", "answer": "*args passes variable-length positional arguments; **kwargs passes variable-length keyword arguments.", "code": "def my_function(*args, **kwargs):\n    print('Args:', args)\n    print('Kwargs:', kwargs)\n\nmy_function(1, 2, 3, name='John', age=25)"},
    {"id": 22, "category": "Functions and Coding", "question": "What are lambda functions?", "answer": "Small, anonymous functions defined with the lambda keyword.", "code": "# Lambda function\nsquare = lambda x: x ** 2\nprint(square(5))  # 25\n\n# Used with map\nnumbers = [1, 2, 3, 4, 5]\nsquared = list(map(lambda x: x ** 2, numbers))"},
    {"id": 23, "category": "Functions and Coding", "question": "Can Python return multiple values?", "answer": "Yes, using tuples: return a, b.", "code": "def get_name_age():\n    return 'John', 25\n\nname, age = get_name_age()\nprint(f'Name: {name}, Age: {age}')"},
    {"id": 24, "category": "Functions and Coding", "question": "How to handle exceptions?", "answer": "Using try-except-finally blocks.", "code": "try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print('Cannot divide by zero!')\nfinally:\n    print('This always executes')"},
    {"id": 25, "category": "Python Libraries & Tools", "question": "What is PIP?", "answer": "Python Installer Package is a tool for installing Python packages."},
    {"id": 26, "category": "Python Libraries & Tools", "question": "What is a unit test?", "answer": "A built-in Python module for testing code and functionality."},
    {"id": 27, "category": "Python Libraries & Tools", "question": "What is Flask?", "answer": "A lightweight Python web microframework for building APIs and web apps."},
    {"id": 28, "category": "Python Libraries & Tools", "question": "What is Django?", "answer": "A high-level Python web framework that encourages rapid development."},
    {"id": 29, "category": "Python Libraries & Tools", "question": "What is Pandas?", "answer": "A data analysis and manipulation library for Python."},
    {"id": 30, "category": "Popular Coding Questions", "question": "Write code to print 'Hello, World!'.", "answer": "print('Hello, World!').", "code": "print('Hello, World!')"},
    {"id": 31, "category": "Popular Coding Questions", "question": "Code to check if a number is even or odd.", "answer": "def is_even(num): return num % 2 == 0.", "code": "def is_even(num):\n    return num % 2 == 0\n\n# Test the function\nprint(is_even(4))  # True\nprint(is_even(7))  # False"},
    {"id": 32, "category": "Popular Coding Questions", "question": "Concatenate two strings.", "answer": "str1 + str2 or f'{str1}{str2}'.", "code": "str1 = 'Hello'\nstr2 = 'World'\n\n# Method 1: Using +\nresult1 = str1 + ' ' + str2\n\n# Method 2: Using f-strings\nresult2 = f'{str1} {str2}'"},
    {"id": 33, "category": "Popular Coding Questions", "question": "Find the maximum of three numbers.", "answer": "def max_of_three(a, b, c): return max(a, b, c).", "code": "def max_of_three(a, b, c):\n    return max(a, b, c)\n\nresult = max_of_three(10, 5, 8)\nprint(result)  # 10"},
    {"id": 34, "category": "Popular Coding Questions", "question": "Count vowels in a string.", "answer": "sum(1 for c in s if c.lower() in 'aeiou').", "code": "def count_vowels(s):\n    return sum(1 for c in s if c.lower() in 'aeiou')\n\nresult = count_vowels('Hello World')\nprint(result)  # 3"},
    {"id": 35, "category": "Popular Coding Questions", "question": "Calculate factorial.", "answer": "def factorial(n): return 1 if n==0 else n*factorial(n-1).", "code": "def factorial(n):\n    return 1 if n == 0 else n * factorial(n - 1)\n\nresult = factorial(5)\nprint(result)  # 120"},
    {"id": 36, "category": "Miscellaneous Concepts", "question": "What's Pickling?", "answer": "Pickling serialises a Python object into bytes."},
    {"id": 37, "category": "Miscellaneous Concepts", "question": "What is unpickling?", "answer": "Reconstructs object from pickled byte stream."},
    {"id": 38, "category": "Miscellaneous Concepts", "question": "How to create an empty class?", "answer": "class MyClass: pass.", "code": "class MyClass:\n    pass\n\n# Create an instance\nobj = MyClass()"},
    {"id": 39, "category": "Miscellaneous Concepts", "question": "What is data abstraction?", "answer": "Providing only essential information, hiding details, often with abstract classes."},
    {"id": 40, "category": "Miscellaneous Concepts", "question": "Is Python compiled or interpreted?", "answer": "Interpreted: code executed line by line at runtime."},
    {"id": 41, "category": "Miscellaneous Concepts", "question": "How to delete a file?", "answer": "import os; os.remove(filename).", "code": "import os\n\n# Delete a file\nos.remove('filename.txt')\n\n# Check if file exists before deleting\nif os.path.exists('filename.txt'):\n    os.remove('filename.txt')\nelse:\n    print('File does not exist')"},
    {"id": 42, "category": "Miscellaneous Concepts", "question": "How do you open a file in Python?", "answer": "open('file.txt', 'r').", "code": "# Best practice: using with statement\nwith open('file.txt', 'r') as f:\n    content = f.read()\n    print(content)\n\n# File automatically closed after with block"},
    {"id": 43, "category": "Miscellaneous Concepts", "question": "What is a docstring?", "answer": "A special string literal used to document modules, classes, methods, or functions."},
    {"id": 44, "category": "Miscellaneous Concepts", "question": "Explain the pass statement.", "answer": "The pass statement does nothing; it is used as a placeholder."},
    {"id": 45, "category": "Miscellaneous Concepts", "question": "What is the difference between 'is' and '=='?", "answer": "'is' checks identity, '==' checks value equality."},
    {"id": 46, "category": "Advanced Python", "question": "What are decorators?", "answer": "Functions that modify the behaviour of other functions using @decorator syntax."},
    {"id": 47, "category": "Advanced Python", "question": "What is a generator?", "answer": "A function that yields items one at a time and maintains state."},
    {"id": 48, "category": "Advanced Python", "question": "Explain context managers.", "answer": "Use with statement to manage resources like files (with open() as f)."},
    {"id": 49, "category": "Advanced Python", "question": "What is monkey patching?", "answer": "Dynamically changing a class or module at runtime."},
    {"id": 50, "category": "Advanced Python", "question": "How is memory managed in Python?", "answer": "Managed by an interpreter using reference counting and garbage collection."},
    {"id": 51, "category": "Advanced Python", "question": "What are meta classes?", "answer": "Classes of classes, controlling class creation behaviour."},
    {"id": 52, "category": "Web and Frameworks", "question": "Difference: Flask, Django, Pyramid?", "answer": "Django: full-featured, ORM included. Flask: lightweight, minimal, routing. Pyramid: flexible, scalable, modular."},
    {"id": 53, "category": "Web and Frameworks", "question": "What is a REST API?", "answer": "Representational State Transfer: a set of guidelines for stateless web services."},
    {"id": 54, "category": "Web and Frameworks", "question": "How to handle sessions in Flask?", "answer": "Flask manages session data using secure cookies set on the client side."},
    {"id": 55, "category": "Best Practices", "question": "How to improve Python code performance?", "answer": "Use built-in functions, profiling tools, list comprehensions, and generators."},
    {"id": 56, "category": "Best Practices", "question": "How to debug Python code?", "answer": "Use print statements, pdb, and the logging module."},
    {"id": 57, "category": "Best Practices", "question": "How is version compatibility handled?", "answer": "Check using sys and platform modules or requirements.txt."},
    {"id": 58, "category": "Python Basics", "question": "How to comment in Python?", "answer": "Lines start with # for single-line, triple quotes for multi-line."},
    {"id": 59, "category": "Python Basics", "question": "What are reserved keywords?", "answer": "Words with special meaning; eg, def, class, return."},
    {"id": 60, "category": "Python Basics", "question": "What is the purpose of self?", "answer": "Represents an instance of the class, accesses attributes and methods."},
    {"id": 61, "category": "Python Basics", "question": "What does the zip() function do?", "answer": "Aggregates elements from two or more iterables into tuples."},
    {"id": 62, "category": "Python Basics", "question": "What is slicing used for?", "answer": "Extracts a subset of a sequence; syntax start:stop:step."},
    {"id": 63, "category": "Python Basics", "question": "Difference between append() and extend()?", "answer": "append() adds single element, extend() adds iterable items."},
    {"id": 64, "category": "Python Basics", "question": "What is a lambda function?", "answer": "A small anonymous function defined using the lambda keyword."},
    {"id": 65, "category": "Python Basics", "question": "How to install a package using pip?", "answer": "pip install package_name.", "code": "# Install a package\npip install package_name\n\n# Install specific version\npip install package_name==1.2.3\n\n# Install from requirements file\npip install -r requirements.txt"},
    {"id": 66, "category": "Python Basics", "question": "What is the with statement used for?", "answer": "For resource management (with open() as f):."},
    {"id": 67, "category": "Python Basics", "question": "Is Python statically typed or dynamically typed?", "answer": "Dynamically typed; variable types can change at runtime."},
    {"id": 68, "category": "Python Basics", "question": "What is recursion?", "answer": "A function that calls itself."},
    {"id": 69, "category": "Python Basics", "question": "Explain Python's memory management.", "answer": "Python manages memory using a private heap, garbage collection, and the memory manager."},
    {"id": 70, "category": "Python Basics", "question": "What is slicing?", "answer": "Slicing returns a range of elements from a sequence using the syntax start:stop:step."},
    {"id": 71, "category": "Python Basics", "question": "What are negative indices?", "answer": "Negative indexes count from the end of a sequence, where -1 is the last element."}
];

// Application state
let currentCategory = 'all';
let searchTerm = '';
let viewedConcepts = new Set();
let bookmarks = new Set();
let isDarkTheme = false;

// DOM elements - will be set after DOM loads
let searchInput;
let conceptsGrid;
let navButtons;
let currentSection;
let progressFill;
let progressCount;
let totalCount;
let bookmarksList;
let themeToggle;
let copyToast;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Initialize DOM elements
    searchInput = document.getElementById('searchInput');
    conceptsGrid = document.getElementById('conceptsGrid');
    navButtons = document.querySelectorAll('.nav-button');
    currentSection = document.getElementById('currentSection');
    progressFill = document.getElementById('progressFill');
    progressCount = document.getElementById('progressCount');
    totalCount = document.getElementById('totalCount');
    bookmarksList = document.getElementById('bookmarksList');
    themeToggle = document.getElementById('themeToggle');
    copyToast = document.getElementById('copyToast');
    
    // Initialize app
    initializeApp();
});

function initializeApp() {
    console.log('Initializing app...');
    
    loadBookmarks();
    loadViewedConcepts();
    loadTheme();
    
    // Event listeners
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    if (navButtons) {
        navButtons.forEach(btn => btn.addEventListener('click', handleNavigation));
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Render initial content
    renderConcepts();
    updateProgress();
    updateBookmarksList();
    
    console.log('App initialized, concepts rendered');
}

function handleSearch(e) {
    searchTerm = e.target.value.toLowerCase();
    console.log('Searching for:', searchTerm);
    renderConcepts();
}

function handleNavigation(e) {
    console.log('Navigation clicked:', e.target.dataset.category);
    
    // Remove active class from all buttons
    navButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    e.target.classList.add('active');
    
    // Update current category
    currentCategory = e.target.dataset.category;
    
    // Update section title
    const categoryText = currentCategory === 'all' ? 'All Python Concepts' : currentCategory;
    if (currentSection) {
        currentSection.textContent = categoryText;
    }
    
    // Render concepts for selected category
    renderConcepts();
    
    // Scroll to top of content
    const content = document.querySelector('.content');
    if (content) {
        content.scrollTop = 0;
    }
}

function renderConcepts() {
    console.log('Rendering concepts for category:', currentCategory, 'search:', searchTerm);
    
    if (!conceptsGrid) {
        console.error('conceptsGrid element not found');
        return;
    }
    
    let filteredConcepts = [...conceptsData]; // Create a copy
    
    // Filter by category
    if (currentCategory !== 'all') {
        filteredConcepts = filteredConcepts.filter(concept => 
            concept.category === currentCategory
        );
    }
    
    // Filter by search term
    if (searchTerm) {
        filteredConcepts = filteredConcepts.filter(concept => 
            concept.question.toLowerCase().includes(searchTerm) ||
            concept.answer.toLowerCase().includes(searchTerm) ||
            concept.category.toLowerCase().includes(searchTerm)
        );
    }
    
    console.log('Filtered concepts:', filteredConcepts.length);
    
    if (filteredConcepts.length === 0) {
        conceptsGrid.innerHTML = `
            <div class="no-results">
                <h3>No concepts found</h3>
                <p>Try adjusting your search terms or browse different categories.</p>
            </div>
        `;
        return;
    }
    
    // Render concept cards
    const conceptCards = filteredConcepts.map(concept => createConceptCard(concept));
    conceptsGrid.innerHTML = conceptCards.join('');
    
    console.log('Concept cards rendered');
    
    // Add event listeners to concept cards
    addConceptEventListeners();
    
    // Highlight code blocks
    setTimeout(() => {
        if (window.hljs) {
            hljs.highlightAll();
        }
    }, 100);
}

function createConceptCard(concept) {
    const isViewed = viewedConcepts.has(concept.id);
    const isBookmarked = bookmarks.has(concept.id);
    
    return `
        <div class="concept-card ${isViewed ? 'viewed' : ''}" data-id="${concept.id}">
            <div class="category-tag">${concept.category}</div>
            <div class="concept-header">
                <h3 class="concept-question">${concept.question}</h3>
                <div class="concept-actions">
                    <button class="bookmark-btn ${isBookmarked ? 'bookmarked' : ''}" data-id="${concept.id}">
                        ${isBookmarked ? '⭐' : '☆'}
                    </button>
                </div>
            </div>
            <div class="concept-content">
                <p class="concept-answer">${concept.answer}</p>
                ${concept.code ? createCodeBlock(concept.code) : ''}
            </div>
        </div>
    `;
}

function createCodeBlock(code) {
    const encodedCode = encodeURIComponent(code);
    const escapedCode = escapeHtml(code);
    
    return `
        <div class="code-container">
            <button class="copy-btn" data-code="${encodedCode}">Copy</button>
            <pre class="code-block"><code class="language-python">${escapedCode}</code></pre>
        </div>
    `;
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
}

function addConceptEventListeners() {
    // Concept card click handlers
    document.querySelectorAll('.concept-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't toggle if clicking on bookmark or copy button
            if (e.target.classList.contains('bookmark-btn') || 
                e.target.classList.contains('copy-btn')) {
                return;
            }
            toggleConceptCard(card);
        });
    });
    
    // Bookmark button handlers
    document.querySelectorAll('.bookmark-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleBookmark(parseInt(btn.dataset.id));
        });
    });
    
    // Copy button handlers
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const code = decodeURIComponent(btn.dataset.code);
            copyCode(code);
        });
    });
    
    console.log('Event listeners added to', document.querySelectorAll('.concept-card').length, 'concept cards');
}

function toggleConceptCard(card) {
    const conceptId = parseInt(card.dataset.id);
    const content = card.querySelector('.concept-content');
    const isExpanded = content.classList.contains('show');
    
    if (isExpanded) {
        content.classList.remove('show');
        card.classList.remove('expanded');
    } else {
        content.classList.add('show');
        card.classList.add('expanded');
        
        // Mark as viewed
        if (!viewedConcepts.has(conceptId)) {
            viewedConcepts.add(conceptId);
            card.classList.add('viewed');
            updateProgress();
            saveViewedConcepts();
        }
    }
}

function toggleBookmark(conceptId) {
    const concept = conceptsData.find(c => c.id === conceptId);
    if (!concept) return;
    
    const bookmarkBtn = document.querySelector(`[data-id="${conceptId}"].bookmark-btn`);
    
    if (bookmarks.has(conceptId)) {
        bookmarks.delete(conceptId);
        if (bookmarkBtn) {
            bookmarkBtn.textContent = '☆';
            bookmarkBtn.classList.remove('bookmarked');
        }
    } else {
        bookmarks.add(conceptId);
        if (bookmarkBtn) {
            bookmarkBtn.textContent = '⭐';
            bookmarkBtn.classList.add('bookmarked');
        }
    }
    
    saveBookmarks();
    updateBookmarksList();
}

function copyCode(code) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => {
            showCopyToast();
        }).catch(err => {
            console.error('Failed to copy code:', err);
            fallbackCopy(code);
        });
    } else {
        fallbackCopy(code);
    }
}

function fallbackCopy(code) {
    const textArea = document.createElement('textarea');
    textArea.value = code;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showCopyToast();
    } catch (err) {
        console.error('Fallback copy failed:', err);
    }
    
    document.body.removeChild(textArea);
}

function showCopyToast() {
    if (copyToast) {
        copyToast.classList.add('show');
        setTimeout(() => {
            copyToast.classList.remove('show');
        }, 2000);
    }
}

function updateProgress() {
    const totalConcepts = conceptsData.length;
    const viewedCount = viewedConcepts.size;
    const percentage = (viewedCount / totalConcepts) * 100;
    
    if (progressFill) {
        progressFill.style.width = `${percentage}%`;
    }
    if (progressCount) {
        progressCount.textContent = viewedCount;
    }
    if (totalCount) {
        totalCount.textContent = totalConcepts;
    }
}

function updateBookmarksList() {
    if (!bookmarksList) return;
    
    if (bookmarks.size === 0) {
        bookmarksList.innerHTML = '<p class="no-bookmarks">No bookmarks yet</p>';
        return;
    }
    
    const bookmarkedConcepts = conceptsData.filter(concept => 
        bookmarks.has(concept.id)
    );
    
    const bookmarkItems = bookmarkedConcepts.map(concept => `
        <div class="bookmark-item" data-id="${concept.id}">
            ${concept.question.length > 50 ? 
                concept.question.substring(0, 50) + '...' : 
                concept.question
            }
        </div>
    `);
    
    bookmarksList.innerHTML = bookmarkItems.join('');
    
    // Add click handlers to bookmark items
    document.querySelectorAll('.bookmark-item').forEach(item => {
        item.addEventListener('click', () => {
            const conceptId = parseInt(item.dataset.id);
            scrollToConceptCard(conceptId);
        });
    });
}

function scrollToConceptCard(conceptId) {
    const card = document.querySelector(`[data-id="${conceptId}"].concept-card`);
    if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Briefly highlight the card
        card.style.transform = 'scale(1.02)';
        setTimeout(() => {
            card.style.transform = '';
        }, 300);
    }
}

function toggleTheme() {
    isDarkTheme = !isDarkTheme;
    document.body.setAttribute('data-theme', isDarkTheme ? 'dark' : 'light');
    if (themeToggle) {
        themeToggle.textContent = isDarkTheme ? '☀️' : '🌙';
    }
    saveTheme();
}

// Storage functions (simplified for sandbox environment)
function saveBookmarks() {
    console.log('Bookmarks saved (in memory):', Array.from(bookmarks));
}

function loadBookmarks() {
    bookmarks = new Set();
    console.log('Bookmarks loaded (empty set)');
}

function saveViewedConcepts() {
    console.log('Viewed concepts saved (in memory):', Array.from(viewedConcepts));
}

function loadViewedConcepts() {
    viewedConcepts = new Set();
    console.log('Viewed concepts loaded (empty set)');
}

function saveTheme() {
    console.log('Theme saved (in memory):', isDarkTheme ? 'dark' : 'light');
}

function loadTheme() {
    isDarkTheme = false;
    document.body.setAttribute('data-theme', 'light');
    console.log('Theme loaded: light');
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Focus search on Ctrl/Cmd + K
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (searchInput) {
            searchInput.focus();
        }
    }
    
    // Toggle theme on Ctrl/Cmd + D
    if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        toggleTheme();
    }
});

// Handle window resize
window.addEventListener('resize', function() {
    // Re-highlight code blocks after resize
    setTimeout(() => {
        if (window.hljs) {
            hljs.highlightAll();
        }
    }, 100);
});