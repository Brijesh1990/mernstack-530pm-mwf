const http=require("http")
// create a server 
const server=http.createServer((req,res)=>{

    res.writeHead(200,{
        "content-type":"text/html"
    })
    res.end("<h1 align='center'>Hi i am Twinkle</h1>")

});

// start server
// server.listen(3000,()=>{
//     console.log("server is running on http://localhost:3000")
// });


server.listen(8000,()=>{
    console.log("server is running on http://localhost:8000")
});


// const http=require("http")
// require() is an method to import a module into your javascript file 
// http provides functionality to create an http server
// createServer() is an inbuilt method to create a http web server 
// //  res.writeHead(200,{
//         "content-type":"text/html"
//     })

// res.writeHead() send the http status code and response headers 

// 200 Request successfully 
// Content-type : specify the type of content load in broswers
// text/html : load html content

// res.end() : is an inbuilt method to send the response and complete it 

// start server :

// server.listen(3000,()=>{
//     console.log("server is running on http://localhost:3000")
// });
