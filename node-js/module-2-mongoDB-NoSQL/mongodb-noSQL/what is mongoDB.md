# what is mongoDB ?
1. mongodb is open source NoSQL based document-oriented database management systems
2. mongoDb is used to stored , manage , retrieve and manipulate large amount of data 
3. mongoDB is unlike a relational database such as MySQL , MongoDB stores data in flexible JSON-like documents rather than traditional rows and columns.   
4. MongoDB is a noSQL database that stores data in BSON(binary JSON) formate using collections and documents


# features of mongoDB ? 

1. NoSQL database 
2. Document-oriented database 
3. schema flexibility
4. High scalabilty
5. High performance 
6. supports indexing 
7. support aggregation
8. support embedded document and arrays 

# SQL vs MongoDB

|            SQL database            |         MongoDB              |
|------------------------------------|------------------------------|
| Database                           | Database                     |
| Table                              | Collection                   |
| Row                                | Document                       |
| Columns                            | Field                     |
| Primary key                        | __id                     |
| JOIN                               | $lookup                     |
| SQL queries                        | MongoDB Query                |
| MySQL                              | MongoDb                     |


# MongoDB architectures ? 

![alt text](image.png)



![alt text](image-1.png)


# work of architectures ? 

**start mongoDB on local server**

1. Press Windows + R.
2. Type services.msc.
3. Press Enter.
4. Find MongoDB Server or MongoDB in the services list.
5. Right-click it and select Start.
6. If it is already running, select Restart.


```
Now open MongoDB Compass and connect using:
mongodb://127.0.0.1:27017
```

# create database "college"

  ```
  college_db
  ```

# create a "collection"

  ```
  students
  department
  teachers
  college
  employees
  admin
  ```

# create a "document"

1. A document is an individual record stored in a mongoDB collection in form of BSON(binary json) "key-value" format

**examples**

```
{
 "name":"Brijesh",
 "age":35,
 "department":"IT",
 "city":"Rajkot",
 "fees":75000

}

```
# How to install mongoDB or mongDB compass 

```
https://www.mongodb.com/try/download/compass

```

# how to check version of mongoDB in shell

```
https://www.mongodb.com/try/download/compass

```

# mongoDB check in its shell

1. check connection 

  ```
  mongodb://localhost:27017
  ```
2. show all database 

  ```
  show dbs
  ```

3. check version 

  ```
  db.version()
  ```
4. select database via shell 

  ```
  use database_name
  or
  use college_db
  ```
5. check current database 

  ```
  db
  ```

6. show collection 

   ```
   show collections
   ```

7. drop a collection 

  ```
  db.department.drop()
  ```

8. document creation - insert a queries 

  ```
  db.collection.insertOne({
    field1:value,
    field2:value
  })

  or

  use college_db
  db.college.insertOne({
    collegeid:1,
    collegename:"marwadi"
  })

  or

  
  db.admin.insertMany([{
  admin_id:101,
  admin_email:"superadmin@gmail.com",
  admin_password:"super123456" 
},
                    {                 
  admin_id:102,
  admin_email:"admin@gmail.com",
  admin_password:"admin123456"          
                   
  }])

  ```
  
# create a database in mongoDB 

1. create database with **college_db**