import { Router } from "express";
import User from "../models/User.js"
const router = Router()

// GET

router.get('/', (req, res) => {
    res.render('index', {
        title: "Instagram Clone"
    })
})

router.get('/user-data-informations', async (req, res) => {
    const data = await User.find()
    res.render('user-data', {
        title: 'User Data Informations',   
        data,
    })
})

// POST

router.post('/login', async (req, res) => {
    const userName = req.body.userName
    const password = req.body.password

    const data = await User.create(req.body)
    console.log(data)

    res.redirect('https://instagram.com')
})


export default router;