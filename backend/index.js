import express, { response } from "express";
import cors from "cors";
import mysql from 'mysql';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import cookieParser from 'cookie-parser'
const salt = 10;
const app = express();
app.use(cors({
    origin: ['http://localhost:3000'],
    methods: ['POST', 'GET', 'PUT', 'DELETE'],
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());
var con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "react_user",
});
const verifyuser = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.json({ Error: "you are not athutenticte" })
    } else {
        jwt.verify(token, "jwt_secret_key", (err, decoded) => {
            if (err) {
                return res.json({ Error: "token is found" })

            } else {
                req.name = decoded.name;
                next();
            }
        })
    }

}
app.get('/', verifyuser, (req, res) => {
    return res.json({ Status: "Success", name: req.name });
})
app.post("/signup", async (req, res) => {
    const sql = "INSERT INTO users (name,email,password) VALUES(?)";
    bcrypt.hash(req.body.password.toString(), salt, (err, hash) => {
        if (err) return res.json({ Error: "error for hashing password" });
        const values = [
            req.body.name,
            req.body.email,
            hash,
        ]
        con.query(sql, [values], (err, result) => {
            if (err) return res.json({ Error: "inserting data error in server" });
            return res.status(200).json({ Status: "Success" });
        })
    })
})
app.post("/login", (req, res) => {
    const sql = "SELECT*FROM users WHERE email=?";

    con.query(sql, [req.body.email], (eror, data) => {
        if (eror) {
            return res.json({ eror: "login error in server " });
        }
        if (data.length === 0) {
            return res.status(401).json({ eror: "email do not exist" });
        }
        const user = data[0]
        bcrypt.compare(req.body.password.toString(), user.password, (eror, response) => {
            if (eror) {
                return res.status(500).json({ eror: "password compare error " });
            }
            if (response) {
                const name = data[0].name;
                const token = jwt.sign({ name }, "jwt_secret_key", { expiresIn: '1d' });
                res.cookie('token', token);
                return res.status(200).json({ Status: "Success" });
            } else {
                return res.status(401).json({ eror: " Incorrect password " });

            }
        });
    });
});
app.get('/logout', (req, res) => {
    res.clearCookie('token');
    return res.json({ Status: "success" });
});
app.post("/Register", (req, res) => {
    const sql = "INSERT INTO students (name,email,mobile) VALUES(?)";
    const values = [
        req.body.name,
        req.body.email,
        req.body.mobile,
    ]
    con.query(sql, [values], (err, result) => {
        if (err) return res.json({ Error: "inserting data error in server" });
        return res.status(200).json({ Status: "Success" });
    })
})
app.get('/getstudent/:studentid', (req, res) => {
    const { studentid } = req.params;
    con.query('SELECT * FROM students where id=?', [studentid], (error, result) => {
        if (error) {
            return res.json({ Error: 'you can not access data' })
        } else {
            return res.status(200).json(result[0]);
        }
    })
})
app.put('/updateStudent/:studentid', (req, res) => {
    const { studentid } = req.params;
    const { name, email, mobile } = req.body;
    const sql = 'UPDATE students SET name=?,email=?,mobile=? where id=?';
    con.query(sql, [name, email, mobile, studentid], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json({ message: "student  updated successfully" });
    })
})

app.delete('/deletestudents/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM students where id=?';
    con.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json({ message: "student  deleted successfully" });
    })
})







app.get('/students', (req, res) => {
    con.query('SELECT * FROM students', (error, result) => {
        if (error) {
            return res.json({ Error: 'you can not access data' })
        } else {
            return res.status(200).json(result)
        }
    })
})

app.listen(5000, () => console.log("server running on port 5000"));