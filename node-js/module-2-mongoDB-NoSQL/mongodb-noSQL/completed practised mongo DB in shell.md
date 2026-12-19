# All examples of mongoDB in shell using mongoDB compass 


<!-- ==================
create a database 
================== -->

```
ecommerce_db
or
use ecommerce_db
```
<!-- 
===============================
create a collection in mongo DB
=============================== -->

```
db.createCollection("customers")

```

<!-- 
===============================
insert document in collection
=============================== -->

```
db.contacts.insertMany([{
contact_id:1,
name:"twinkle",
email:"twinkle@gmail.com",
phone:'9998003879',
message:"hey i just want to customer care numbers"
  
},
{
 contact_id:2,
name:"mayur",
email:"mayur@gmail.com",
phone:'9998003878',
message:"hey i just want to customer care numbers"                        
}
])
```


<!-- 
===============================
find documents or queries
=============================== -->

```
db.contacts.find()
or
db.contacts.findOne()
or
db.contacts.find({name:"mayur"})
or 
db.contacts.find({contact_id:{$gte:2}})
or
db.contacts.find().limit(2)
or
db.contacts.find().skip(1)
```

<!-- 
===============================
delete document from collection 

=============================== -->


```
db.contacts.deleteOne({
name:"mayur"
})
or

```