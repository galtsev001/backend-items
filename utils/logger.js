const fs = require('fs');
const path = require('path');

class LoggerWriter {
  constructor() {
    this.PATH = path.join(__dirname, '../logs/app.log');
    this.ensureLogDirectory();
  }

  ensureLogDirectory() {
    const dir = path.dirname(this.PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  write(message) {
    try {
      // Добавляем перенос строки для каждого сообщения
      fs.appendFileSync(this.PATH, message + '\n', 'utf8');
    } catch (err) {
      console.error("Error writing to log file:", err);
    }
  }
}

class Logger {
  static logFile = new LoggerWriter();

  static info(message, data = null) {
    const msg = `[INFO] ${new Date().toISOString()}: ${message}`;
    console.log(msg, data || "");
    this.logFile.write(msg);
  }

  static error(message, error = null) {
    const msg = `[ERROR] ${new Date().toISOString()}: ${message}`;
    console.error(msg, error || "");
    this.logFile.write(msg);
  }

  static warn(message, data = null) {
    const msg = `[WARN] ${new Date().toISOString()}: ${message}`;
    console.warn(msg, data || "");
    this.logFile.write(msg);
  }
}

module.exports = Logger;