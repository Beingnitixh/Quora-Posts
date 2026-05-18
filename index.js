const express = require("express");
const app = express();
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");
const port = 8080;

app.use(methodOverride('_method'));
app.use(express.urlencoded({extended:true}));
app.set("view engine","ejs");
const path = require("path");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));

app.listen(port,()=>{
   console.log("Server is live"); 
})

let posts = [
    {
        id: uuidv4(),
        username: "beingnitixh",
        content: "i am a hustler and current working on my new EP"
    },
    {
        id: uuidv4(),
        username: "sallubhai",
        content: "I just killled people on footpath"
    },
    {
        id: uuidv4(),
        username: "badassravikumar",
        content: "My movies are fire!! i dont give a shit about others"
    },
];
app.get("/posts",(req,res)=>{
   res.render("index.ejs",{posts});
});

app.post("/posts",(req,res)=>{
    let{username,content} = req.body;
    let id = uuidv4();
    posts.push({id,username,content});
    res.redirect("/posts");
    res.send("post request working");
});

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});

app.get("/posts/:id",(req,res)=>{
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    console.log(post);
    res.render("show.ejs",{post});
});

app.get("/posts/:id/edit",(req,res)=>{
   let{id} = req.params;
   let post = posts.find((p) => id === p.id);
   res.render("edit.ejs",{post});
});

app.patch("/posts/:id",(req,res)=>{
    let{id}= req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id ===p.id);
    post.content = newContent;
    res.redirect("/posts");
})
app.patch("/posts/:id",(req,res)=>{
    let{id}= req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id ===p.id);
    post.content = newContent;
    res.redirect("/posts");
})
app.delete("/posts/:id",(req,res)=>{
    let{id}= req.params;
     posts = posts.filter((p) => id !==p.id);
     res.redirect("/posts");
})
