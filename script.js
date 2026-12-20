
function analyzeMessage() {
    const message = document.getElementById("messageInput").value.trim();
    const result = document.getElementById("result");

    result.innerHTML = "";

    if (!message) {
        result.textContent = "Please paste a message first.";
        return;
    }

    const text = message.toLowerCase();
    const warnings = [];

    const checks = [
        {
            words: ["urgent", "immediately", "act now", "expires today", "limited time"],
            title: "Pressure to act quickly",
            explanation: "The sender may be trying to stop you from thinking carefully."
        },
        {
            words: ["password", "otp", "one-time password", "pin", "bank details"],
            title: "Sensitive information",
            explanation: "Unexpected requests involving passwords, OTPs or banking details deserve caution."
        },
        {
            words: ["won", "winner", "prize", "reward", "claim your gift"],
            title: "Unexpected reward",
            explanation: "Unexpected rewards can encourage unsafe clicks or information sharing."
        },
        {
            words: ["click here", "verify your account", "confirm your account", "suspended"],
            title: "Account-related pressure",
            explanation: "The message may be encouraging you to interact with an account link."
        },
        {
            words: ["send money", "transfer money", "payment required", "pay now"],
            title: "Payment request",
            explanation: "Verify unexpected payment requests independently."
        },
        {
            words: ["account hasn't been updated", "account has not been updated", "account details"],
            title: "Vague account concern",
            explanation: "The sender refers to an account issue without clearly explaining what happened."
        },
        {
            words: ["access issues", "temporary access", "unusual activity", "security issue"],
            title: "Unclear security warning",
            explanation: "Vague warnings can create concern without giving verifiable details."
        },
        {
            words: ["reviewing your account", "review your account", "usual verification page", "verify your details"],
            title: "Indirect verification suggestion",
            explanation: "The message indirectly encourages you to review or verify account information. Use the official website or app instead."
        }
    ];

    checks.forEach(check => {
        if (check.words.some(word => text.includes(word))) {
            warnings.push(check);
        }
    });

    if (/https?:\/\/|www\./i.test(message)) {
        warnings.push({
            title: "Contains a web link",
            explanation: "Check the domain carefully. UNMASK does not open or verify links."
        });
    }

    const heading = document.createElement("h3");
    heading.textContent = warnings.length
        ? "Possible warning signs found"
        : "No obvious warning signs detected";

    result.appendChild(heading);

    if (warnings.length) {
        warnings.forEach(warning => {
            const item = document.createElement("div");
            item.className = "warning-item";

            const title = document.createElement("strong");
            title.textContent = warning.title;

            const explanation = document.createElement("p");
            explanation.textContent = warning.explanation;

            item.append(title, explanation);
            result.appendChild(item);
        });
    } else {
        const messageText = document.createElement("p");
        messageText.textContent = "Our basic checks did not identify common warning signs. This does not mean the message is safe.";
        result.appendChild(messageText);
    }

    const note = document.createElement("p");
    note.className = "disclaimer";
    note.textContent = "Educational analysis only. These indicators are not proof of fraud. Verify unexpected requests independently.";
    result.appendChild(note);
}
