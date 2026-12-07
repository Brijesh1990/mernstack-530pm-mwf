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


# create database "college"

  ```
  college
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

