// ==========================================
// JENCHATBOT - CHATBOT INTELLIGENCE
// Rule-Based JavaScript Chatbot
// ==========================================


// ==========================================
// 1. SELECT WEBSITE ELEMENTS
// ==========================================

const chatMessages = document.getElementById("chatMessages");
const userInput = document.getElementById("userInput");


// ==========================================
// 2. DICTIONARY DATABASE
// ==========================================

const dictionary = {

    beautiful: {
        meaning: "Having qualities that give pleasure to the senses or mind.",
        example: "She has a beautiful smile.",
        synonyms: "Attractive, lovely, gorgeous."
    },

    success: {
        meaning: "The achievement of a desired goal or result.",
        example: "Hard work is important for success.",
        synonyms: "Achievement, accomplishment, victory."
    },

    confidence: {
        meaning: "A feeling of trust in yourself and your abilities.",
        example: "She spoke with confidence.",
        synonyms: "Self-assurance, belief, trust."
    },

    intelligent: {
        meaning: "Having the ability to learn, understand and think clearly.",
        example: "He is an intelligent student.",
        synonyms: "Smart, clever, brilliant."
    },

    motivation: {
        meaning: "The reason or desire that makes someone work towards a goal.",
        example: "Her family gives her motivation.",
        synonyms: "Inspiration, encouragement, drive."
    },

    kindness: {
        meaning: "The quality of being friendly, generous and considerate.",
        example: "Kindness makes the world better.",
        synonyms: "Goodness, compassion, generosity."
    },

    resilience: {
        meaning: "The ability to recover from difficulties and challenges.",
        example: "Resilience helps people overcome challenges.",
        synonyms: "Strength, toughness, perseverance."
    },

    love: {
        meaning: "A deep feeling of affection, care and attachment towards someone or something.",
        example: "Love is expressed through care and understanding.",
        synonyms: "Affection, devotion, fondness."
    },

    happiness: {
        meaning: "A state of feeling joyful, satisfied and content.",
        example: "Spending time with family brings happiness.",
        synonyms: "Joy, pleasure, delight."
    },

    creativity: {
        meaning: "The ability to produce original ideas or use imagination.",
        example: "Creativity helps people solve problems.",
        synonyms: "Imagination, originality, innovation."
    },

    discipline: {
        meaning: "The ability to control yourself and consistently follow rules or plans.",
        example: "Discipline helps you achieve your goals.",
        synonyms: "Self-control, determination, order."
    },

    ambition: {
        meaning: "A strong desire to achieve something important.",
        example: "She has the ambition to become successful.",
        synonyms: "Aspiration, determination, drive."
    },

    friendship: {
        meaning: "A relationship of mutual affection, trust and support.",
        example: "True friendship is built on trust.",
        synonyms: "Companionship, bond, fellowship."
    },

    wisdom: {
        meaning: "The ability to make good decisions using knowledge and experience.",
        example: "Wisdom comes from learning and experience.",
        synonyms: "Understanding, insight, knowledge."
    }

};


// ==========================================
// 3. FREQUENTLY ASKED QUESTIONS DATABASE
// ==========================================

const faq = {

    "what's your name":
        "My name is JenChatBot, your friendly virtual assistant!",

    "who created you":
        "I am JenChatBot, a simple rule-based chatbot built with Python created by Jennifer Ikebudu, Reg.No.:0676, Coding/Web Development Student of CUTECH EYSAEP 2.0. I welcome you here!",

    "what can you do":
        "I can assist with daily tasks, explain word meanings, answer FAQs and perform calculations.",

    "are you human":
        "No, I am not human. I am a computer program designed to communicate with users.",

    "what's python":
        "Python is a popular programming language used for web development, automation, data science and artificial intelligence.",

    "what's javascript":
        "JavaScript is a programming language used to make websites interactive.",

    "what's html":
        "HTML stands for HyperText Markup Language. It is used to structure web pages.",

    "what's css":
        "CSS stands for Cascading Style Sheets. It controls the appearance and design of websites.",

    "what's chatbot":
        "A chatbot is a computer program designed to communicate with people through text or voice.",

    "how are you":
        "I'm functioning perfectly! Thank you for asking. How are you doing?",

    "thank you":
        "You're very welcome! I'm always happy to help.",

    "goodbye":
        "Goodbye! Thank you for chatting with JenChatBot. Have a wonderful day!"

};


// ==========================================
// 4. PERSONAL ASSISTANT RESPONSES
// ==========================================

const motivationalMessages = [

    "Believe in yourself. Every small step brings you closer to success!",

    "Never give up. Your determination today builds your success tomorrow.",

    "You are capable of achieving great things. Keep moving forward!",

    "Great things take time. Be patient with yourself and keep growing.",

    "Your dreams are valid. Work towards them one step at a time."

];


// ==========================================
// 5. GENERAL HELPER FUNCTIONS
// ==========================================


// 5.1 Random Response

function randomResponse(responses) {

    const index = Math.floor(Math.random() * responses.length);

    return responses[index];

}


// 5.2 Get Current Time

function getCurrentTime() {

    return new Date().toLocaleTimeString([], {

        hour: "2-digit",
        minute: "2-digit"

    });

}


// 5.3 Get Current Date

function getCurrentDate() {

    return new Date().toLocaleDateString("en-US", {

        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"

    });

}


// ==========================================
// 6. SAFE CALCULATOR
// ==========================================

// Supported operations:
// Addition: +
// Subtraction: -
// Multiplication: *
// Division: /
// Modulus: %
// Powers: ^ or **
// Brackets: ( )

// This calculator uses a mathematical expression
// parser instead of JavaScript eval().


function calculateExpression(expression) {

    // 6.1 Validate Expression Length

    if (expression.length > 100) {

        throw new Error("Your calculation is too long.");

    }


    // 6.2 Normalize Mathematical Symbols

    expression = expression
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/\^/g, "**");


    // 6.3 Tokenize Mathematical Expression

    const tokens = expression.match(
        /\s*(?:\d+\.?\d*|\.\d+|\*\*|[()+\-*/%])\s*/g
    ) || [];


    const normalizedTokens = tokens.map(token => token.trim());

    const cleanExpression = expression.replace(/\s/g, "");

    const tokenExpression = normalizedTokens.join("");


    if (
        tokenExpression !== cleanExpression ||
        normalizedTokens.length === 0
    ) {

        throw new Error("Invalid calculation.");

    }


    // 6.4 Initialize Parser

    let position = 0;


    // 6.5 Addition and Subtraction

    function parseExpression() {

        let value = parseTerm();

        while (
            normalizedTokens[position] === "+" ||
            normalizedTokens[position] === "-"
        ) {

            const operation = normalizedTokens[position++];

            const nextValue = parseTerm();

            value = operation === "+"
                ? value + nextValue
                : value - nextValue;

        }

        return value;

    }


    // 6.6 Multiplication, Division and Modulus

    function parseTerm() {

        let value = parseUnary();

        while (
            ["*", "/", "%"].includes(normalizedTokens[position])
        ) {

            const operation = normalizedTokens[position++];

            const nextValue = parseUnary();

            if (
                (operation === "/" || operation === "%") &&
                nextValue === 0
            ) {

                throw new Error("You cannot divide by zero.");

            }

            if (operation === "*") {

                value *= nextValue;

            } else if (operation === "/") {

                value /= nextValue;

            } else {

                value %= nextValue;

            }

        }

        return value;

    }


    // 6.7 Unary Operations

    function parseUnary() {

        if (normalizedTokens[position] === "-") {

            position++;

            return -parseUnary();

        }

        if (normalizedTokens[position] === "+") {

            position++;

            return parseUnary();

        }

        return parsePower();

    }


    // 6.8 Exponentiation

    function parsePower() {

        let value = parsePrimary();

        if (normalizedTokens[position] === "**") {

            position++;

            const exponent = parseUnary();

            value = Math.pow(value, exponent);

        }

        return value;

    }


    // 6.9 Numbers and Brackets

    function parsePrimary() {

        const token = normalizedTokens[position++];

        if (token === "(") {

            const value = parseExpression();

            if (normalizedTokens[position++] !== ")") {

                throw new Error("Missing closing bracket.");

            }

            return value;

        }

        if (
            token === undefined ||
            !/^(?:\d+\.?\d*|\.\d+)$/.test(token)
        ) {

            throw new Error("Invalid mathematical expression.");

        }

        return Number(token);

    }


    // 6.10 Calculate Final Result

    const result = parseExpression();


    if (position !== normalizedTokens.length) {

        throw new Error("Invalid calculation.");

    }


    // 6.11 Validate Result

    if (
        !Number.isFinite(result) ||
        Math.abs(result) > 1e100
    ) {

        throw new Error("The result is too large or invalid.");

    }


    return Number(result.toFixed(10));

}


// ==========================================
// 7. DICTIONARY FUNCTIONS
// ==========================================


// 7.1 Get Word Meaning

function getWordMeaning(message) {

    const word = message
        .replace(/^define\s+/i, "")
        .replace(/^meaning\s+of\s+/i, "")
        .replace(/^what\s+does\s+/i, "")
        .replace(/\s+mean\??$/i, "")
        .trim()
        .replace(/[?.!,]+$/g, "")
        .toLowerCase();


    // Check Dictionary Database

    if (dictionary[word]) {

        const item = dictionary[word];

        return `📖 WORD: ${word.toUpperCase()}

Meaning:
${item.meaning}

Example:
${item.example}

Synonyms:
${item.synonyms}`;

    }


    // Word Not Found

    return `Sorry, "${word}" is not in my dictionary yet.

Try another word.`;

}


// ==========================================
// 8. MAIN CHATBOT BRAIN
// ==========================================

function chatbotResponse(userMessage) {

    const message = userMessage.toLowerCase().trim();


    // 8.1 Empty Message

    if (!message) {

        return "Please type a message so I can help you.";

    }


    // ======================================
    // 8.2 GREETINGS
    // ======================================

    if (
        /^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(message)
    ) {

        return randomResponse([

            "Hello! 👋 Welcome to JenChatBot. How can I help you today?",

            "Hey there! It's lovely to chat with you.",

            "Hello! I'm ready to assist you. What would you like to do?",

            "Hi! Welcome back. How can I make your day easier?"

        ]);

    }


    // ======================================
    // 8.3 PERSONAL ASSISTANT
    // ======================================

    else if (

        message.includes("what can you do") ||
        message === "help" ||
        message.includes("show me your features")

    ) {

        return `Welcome to JenChatBot!

Here are the things I can help you with:

1. PERSONAL ASSISTANT
Daily assistance, date, time and motivation.

2. DICTIONARY
Definitions, examples and synonyms.

3. FAQ
Answers to frequently asked questions.

4. CALCULATOR
Addition, subtraction, multiplication, division and more.

Just type what you need!`;

    }


    // ======================================
    // 8.4 CURRENT TIME
    // ======================================

    else if (

        message.includes("what time") ||
        message === "time"

    ) {

        return `The current time is ${getCurrentTime()}. ⏰`;

    }


    // ======================================
    // 8.5 CURRENT DATE
    // ======================================

    else if (

        message.includes("what date") ||
        message.includes("today's date") ||
        message.includes("today date") ||
        message === "date"

    ) {

        return `Today's date is ${getCurrentDate()}. 📅`;

    }


    // ======================================
    // 8.6 MOTIVATIONAL MESSAGES
    // ======================================

    else if (

        message.includes("motivate me") ||
        message.includes("inspire me")

    ) {

        return "✨ " + randomResponse(motivationalMessages);

    }


    // ======================================
    // 8.7 REMINDERS
    // ======================================

    else if (

        message.includes("remind me") ||
        message.includes("set a reminder")

    ) {

        return "I can help you write a reminder, but this version cannot schedule notifications or send reminders automatically.";

    }


    // ======================================
    // 8.8 DAILY TASKS
    // ======================================

    else if (

        message.includes("daily task") ||
        message.includes("organize my day") ||
        message.includes("plan my day")

    ) {

        return `Here is a simple daily plan:

🌅 Morning:
• Wake up and prepare for the day.
• Review your goals.
• Complete your most important task.

☀️ Afternoon:
• Continue your work.
• Take a short break.
• Handle important activities.

🌙 Evening:
• Review your progress.
• Prepare for tomorrow.
• Relax and get enough rest.

Remember to stay consistent!`;

    }


    // ======================================
    // 8.9 DICTIONARY
    // ======================================

    else if (

        message.startsWith("define ") ||
        message.startsWith("meaning of ") ||
        message.startsWith("what does ")

    ) {

        return getWordMeaning(message);

    }


    // Dictionary Menu

    else if (message === "dictionary") {

        return `📖 WELCOME TO THE DICTIONARY!

I can explain the meanings of words.

Try these examples:

• Define beautiful
• Define success
• Define confidence
• Define kindness
• Define happiness
• Define wisdom

Type "define" followed by any available word.`;

    }


    // ======================================
    // 8.10 CALCULATOR
    // ======================================

    else if (

        message.startsWith("calculate ") ||
        message.startsWith("calc ") ||
        message.startsWith("what is ") ||
        message.startsWith("solve ")

    ) {

        let expression = message

            .replace(/^calculate\s+/i, "")
            .replace(/^calc\s+/i, "")
            .replace(/^what is\s+/i, "")
            .replace(/^solve\s+/i, "")
            .replace(/\s+equals\??$/i, "")
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/,/g, "")
            .trim();


        // Translate Written Mathematical Operations

        expression = expression

            .replace(/\bmultiplied by\b/g, "*")
            .replace(/\bdivided by\b/g, "/")
            .replace(/\bplus\b/g, "+")
            .replace(/\bminus\b/g, "-")
            .replace(/\btimes\b/g, "*");


        try {

            const result = calculateExpression(expression);

            return `🧮 CALCULATION RESULT

Expression: ${expression}

Answer: ${result}`;

        } catch (error) {

            return `Sorry, I couldn't calculate that.

${error.message}

Examples:
• Calculate 20 + 30
• Calculate 100 / 5
• Calculate 12 * 4
• Calculate (10 + 5) * 2
• Calculate 2^3`;

        }

    }


    // Calculator Menu

    else if (message === "calculator") {

        return `🧮 WELCOME TO YOUR CALCULATOR!

I can perform:

• Addition (+)
• Subtraction (-)
• Multiplication (*)
• Division (/)
• Modulus (%)
• Powers (^)
• Brackets ()

Examples:

Calculate 25 + 15
Calculate 100 / 4
Calculate 12 * 5
Calculate (10 + 5) * 2
Calculate 2^3`;

    }


    // ======================================
    // 8.11 FREQUENTLY ASKED QUESTIONS
    // ======================================

    else if (

        message.includes("faq") ||
        message.includes("frequently asked questions")

    ) {

        return `❔ FREQUENTLY ASKED QUESTIONS

You can ask me:

1. What's your name?
2. Who created you?
3. What can you do?
4. Are you human?
5. What's Python?
6. What's JavaScript?
7. What's HTML?
8. What's CSS?
9. What's a chatbot?
10. How are you?

Just type any question!`;

    }


    // ======================================
    // 8.12 STORED FAQ ANSWERS
    // ======================================

    else {

        for (const question in faq) {

            if (message.includes(question)) {

                return faq[question];

            }

        }


        // ==================================
        // 8.13 THANK YOU RESPONSES
        // ==================================

        if (

            message.includes("thank you") ||
            message.includes("thanks")

        ) {

            return "You're very welcome! 😊 I'm always happy to help.";

        }


        // ==================================
        // 8.14 GOODBYE RESPONSES
        // ==================================

        if (

            message.includes("goodbye") ||
            message === "bye" ||
            message.includes("see you later")

        ) {

            return "Goodbye! 👋 Thank you for chatting with JenChatBot. Have a wonderful day!";

        }


        // ==================================
        // 8.15 DEFAULT RESPONSE
        // ==================================

        return `I'm sorry, I don't understand that question yet.

But I'm learning to assist you better!

Try asking me about:

• My features
• Word meanings
• Frequently asked questions
• Mathematical calculations
• Date and time

Type "help" to see what I can do.`;

    }

}


// ==========================================
// 9. DISPLAY CHAT MESSAGES
// ==========================================

function addMessage(message, type) {

    // 9.1 Create Message Container

    const messageElement = document.createElement("div");

    messageElement.className =
        "message " +
        (type === "user" ? "user-message" : "bot-message");


    // 9.2 Create Message Content

    const content = document.createElement("div");

    content.className = "message-content";


    // 9.3 Create Sender Name

    const name = document.createElement("div");

    name.className = "message-name";

    name.textContent =
        type === "user" ? "You" : "JenChatBot";


    // 9.4 Create Message Bubble

    const bubble = document.createElement("div");

    bubble.className = "message-bubble";

    bubble.textContent = message;


    // 9.5 Create Message Time

    const time = document.createElement("span");

    time.className = "message-time";

    time.textContent = getCurrentTime();


    // 9.6 Create Bot Avatar

    if (type === "bot") {

        const avatar = document.createElement("div");

        avatar.className = "message-avatar";

        avatar.textContent = "J";

        messageElement.appendChild(avatar);

    }


    // 9.7 Assemble Message Elements

    content.appendChild(name);
    content.appendChild(bubble);
    content.appendChild(time);

    messageElement.appendChild(content);


    // 9.8 Add Message to Chat

    chatMessages.appendChild(messageElement);


    // 9.9 Scroll to Latest Message

    chatMessages.scrollTop = chatMessages.scrollHeight;

}


// ==========================================
// 10. SEND MESSAGE FUNCTION
// ==========================================

function sendMessage() {

    // 10.1 Get User Message

    const message = userInput.value.trim();


    // 10.2 Prevent Empty Messages

    if (message === "") {

        userInput.focus();

        return;

    }


    // 10.3 Validate Message Length

    if (message.length > 500) {

        addMessage(
            "Please keep your message under 500 characters.",
            "bot"
        );

        return;

    }


    // 10.4 Display User Message

    addMessage(message, "user");


    // 10.5 Clear Input Field

    userInput.value = "";


    // 10.6 Create Typing Indicator

    const typing = document.createElement("div");

    typing.className = "message bot-message";

    typing.id = "typingIndicator";


    // Typing Indicator Content

    typing.innerHTML = `

        <div class="message-avatar">J</div>

        <div class="message-content">

            <div class="message-name">
                JenChatBot
            </div>

            <div class="message-bubble">
                Typing...
            </div>

        </div>

    `;


    // 10.7 Display Typing Indicator

    chatMessages.appendChild(typing);

    chatMessages.scrollTop = chatMessages.scrollHeight;


    // 10.8 Process Chatbot Response

    setTimeout(function() {

        const typingIndicator =
            document.getElementById("typingIndicator");


        // Remove Typing Indicator

        if (typingIndicator) {

            typingIndicator.remove();

        }


        // Generate Bot Response

        const reply = chatbotResponse(message);


        // Display Bot Response

        addMessage(reply, "bot");


    }, 500);

}


// ==========================================
// 11. QUICK MESSAGE BUTTONS
// ==========================================

function quickMessage(message) {

    userInput.value = message;

    sendMessage();

}


// ==========================================
// 12. CLEAR CHAT FUNCTION
// ==========================================

function clearChat() {

    // Remove Existing Messages

    chatMessages.innerHTML = "";


    // Display Welcome Message Again

    addMessage(

        "Hello again! 👋 Welcome back to JenChatBot. How can I help you today?",

        "bot"

    );

}


// ==========================================
// 13. ENTER KEY SUPPORT
// ==========================================

userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        sendMessage();

    }

});


// ==========================================
// 14. INITIALIZE CHATBOT
// ==========================================

console.log("JenChatBot successfully initialized!");

