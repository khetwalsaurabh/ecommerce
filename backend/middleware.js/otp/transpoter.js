const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport(
    {
        service: "gmail",
        auth: {
            user: "ssourabh.1712@gmail.com",
            pass: "tduxnhvwbsnlmbja"
        }
    }
)

module.exports = transporter;