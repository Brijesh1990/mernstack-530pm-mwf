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
# create a database in mongoDB 

**create database with **college_db**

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

or 

db.employees.insertMany([
{
employee_id:1001,
employee_name:"brijesh",
employee_email:"brijesh@gmail.com",
employee_password:"b123",
employees_gender:"male",
}
])

or

db.employees.insertMany([
{
employee_id:1002,
employee_name:"meet",
employee_email:"meet007@gmail.com",
employee_password:"123",
employees_gender:"male",
},
{
employee_id:1003,
employee_name:"twinkle",
employee_email:"twinkle@gmail.com",
employee_password:"t123",
employees_gender:"female",
},

])

```

# insert document with array 

1. insert with insertMany() method add a multiple data in collection
2. using array we add multiple rows or document in a collection 

```
db.faculty.insertMany([
  {
    faculty_id:1001,
    faculty_name:"meet",
    faculty_email:"meet007@gmail.com",
    faculty_password:"123",
    faculty_gender:"male",
    skills:["python","mernstack","fullstack"],
    address:"150 feet ring road rajkot"
  },
  {
    faculty_id:1002,
    faculty_name:"mahipal",
    faculty_email:"mahi007@gmail.com",
    faculty_password:"123456",
    faculty_gender:"male",
    skills:["mernstack","fullstack"],
    address:"150 feet ring road rajkot"
  },
 {
    faculty_id:1003,
    faculty_name:"mansi",
    faculty_email:"mansi007@gmail.com",
    faculty_password:"1236789",
    faculty_gender:"female",
    skills:["python","mernstack","fullstack"],
    address:"150 feet ring road rajkot"
  },
  

])

```


# insert data in collection with date 

```
db.students.insertMany([
  {
    student_id:1001,
    student_name:"meet",
    student_email:"meet007@gmail.com",
    student_password:"123",
    students_gender:"male",
    added_date:new Date("2026-12-14")
  },
  {
    student_id:1002,
    student_name:"mahi",
    student_email:"mahi007@gmail.com",
    student_password:"12345",
    students_gender:"male",
    added_date:new Date("2026-12-14")
  },
  

])

```


# document in MongoDB for find

1. The find() is an method of mongoDB 
2. The find() retrieve data from collection
3. The find() are retrieve data from collection on condition based

**solutions or query**

**find()**

```
db.faculty.find()

```
**findone()**

```
db.faculty.find({

  employee_name:"mahipal"
})
```

**find condition based**

```
db.faculty.find({

  faculty_gender:"male"
})

```

# retrieve particular selected filed data from collection

```
db.faculty.find({
  {

  },
  {
    employee_id:1001
  }
})
```

# mongoDB comparision operator 

1. $eq : equal to 
2. $ne : not equal to
3. $gt : greater than
4. $gte: greater than or equal to
5. $lt : less than 
6. $lte: less than or equal to 
7. $in : matches any listed values 
8. $nin : matches none of listed values 

**examples of operators**
1. select those employee details who's salary greater than 30000
```
db.faculty.find({

  salary:{$gt:30000}
})

or

db.faculty.find({

  salary:{$gte:30000}
})

```

# mongoDB logical  operator 

1. $and : all condition must be true 
2. $or  : any condition must be true
3. $not : negates a condition 
4. $nor:  all condition is false 

# mongoDB update query ?
1. update or modify existing document 

- **updateOne()**: update a single data

```
db.teachers.updateOne(

  {teachers_name:"mitesh"},
  {$set:{teachers_name:"mukesh"}}
  
)
```


- **updateMany()**: update a Many data or document

```
db.faculty.updateMany(

  {faculty_name:"meet"},
  {$set:{faculty_name:"roshan", faculty_email:"roshan@gmail.com", faculty_gender:"female",skills:["cooking","dancing"]}}
  
)
```


- **Replace document**:  replace a  data or document from collection

```
db.faculty.replaceOne(

 db.faculty.replaceOne( 
  {faculty_id:1003},
  {
    faculty_name:"twinkle", faculty_email:"twinkle@gmail.com", 
    skills:["mernstack","node js","express js","rest api","react js"], 
    address:"near cg road ahemdabad"
  }
  
)
  
)

```

- **findOneAndUpdate()**: finds and update a document

```
db.faculty.findOneAndUpdate(
  {faculty_name:"mahipal"},
  {$set:{faculty_email:"mahipal007@gmail.com"}}
)

```

# delete document from collection ?
 
**deleteOne()** : delete one document

```
db.faculty.deleteOne(
  {faculty_name:"mahipal"}
)

```
 
**deleteMany()** : delete one or more than one document

```
db.employees.deleteMany(
  {employees_gender:"male"}
)

```
**deleteMany()** : delete all  document

```
db.employees.deleteMany({})
```

**findOneAndDelete()** : find one document and delete it 

```
db.employees.findOneAndDelete(
  {employees_name:"twinkle"}
)
```
# How to delete collection ? 

1. delete a collection
```
db.employees.drop()
```

# How to delete database ? 

1. delete a database
```
db.dropDatabase()
```
