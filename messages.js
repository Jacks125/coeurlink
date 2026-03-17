// messages.js

// CoeurLink messaging functionality

class Messaging {
    constructor() {
        this.messages = [];
    }

    sendMessage(sender, recipient, content) {
        const message = {
            sender: sender,
            recipient: recipient,
            content: content,
            timestamp: new Date().toISOString()
        };
        this.messages.push(message);
        return message;
    }

    getMessages() {
        return this.messages;
    }

    getMessagesForUser(user) {
        return this.messages.filter(msg => msg.recipient === user);
    }
}

module.exports = Messaging;
