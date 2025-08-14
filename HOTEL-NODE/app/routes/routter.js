const express = require("express");
const router = express.Router();


router.get("/",(req,res)=> {
    res. render('pages/index');
})

router.get("/login", (req, res)=>{
    res.render("pages/login");

    router.get("/cadastro", (req, res)=>{
        res.render("pages/cadastro");
    })

    router.get("/perfil," (req, res)=>{
        res.render("pages/perfil");
    })

    let nome = req.body.nome;
    let senha = req.body.senha;

    console.log(`nome: ${nome}`);
    console.log(`senha: ${senha}`);

    if(nome == "Teste" && senha == "12345678"){
        res.render("/pages/perfil");
    }else{
        res.render("pagees/login", {status:"falha-login"});
    }

    router.post("/login", (req, res)=>{
    
    })

    router.post("/cadastro", (req, res)=>{

    })

    router.post("/perfil", (req, res))
})



module.exports = router;