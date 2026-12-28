# what is node js ? 
## Definition  
1. node js is a **run time environment** of javascript 
2. node js is execute javascript outside a web broswers
3. node js create its own web server for creating dynamic web application | Rest api etc
4. node js is create a real-time applications and connect with database with mySQL | mongo database 

## def

```
node js an open source, cross plateform javascript runtime environment built on chrome v8 javascript engine 

```

## advantages of node js 

1. javascript normally runs inside a broswers
2. node js is allow javascript to run on your computer server 
3. node js is commonly used for backend development 
4. it can be communicate with database such as MongoDB and MySQL 

5. create its own web server
6. developing real times web applications just like chat applications 
7. Building authentication systems 
8. Handling a file uploads or run times file handling systems 
9. Developing application with React , Angular , Vue framework connect with node js 


# How to install node js and create its server to run app in broswers ? 

step 1: download and install node js 
step 2: check node js version 
step 3: npm or npx package manage 
step 4: D:\mernstack-development-app\node-js\module-3-nodejs-introduction>node -v
v26.15.0

# what is NPM ? 

```
NPM stands for node package manager
NPM create or install all the packages in node js via 
npm install 
```

# what is NPX ? 

```
NPX stands for node package execute
NPX execute or install packages globally 
npx install packages globally

```


# create your first app in node js ? 

step 1: npm init -y 
step 2: after create app its generate package.json file 

# How to setup a server of node js 

**examples**

```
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

```
