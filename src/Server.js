const mongodb = require('mongodb')
const mongoClient = mongodb.MongoClient

const hostURL = "mongodb://127.0.0.1:27017"

const dbname = "proj-1"

mongoClient.connect(hostURL ,(err , res) => {
    if(err){
        return console.log(`found err ${err}`)
    }
console.log(`All pref ${res}`)

 const db = res.db(dbname)

const users = [
        {name : "Mostafa" , age : 25,city: "Mansoura", skills: ["Nodejs", "MongoDB", "express"], tasks: [1, 2, 3]},
        {name : "Ahmed" , age : 20,city: "Cairo", skills: ["React", "CSS", "html"], tasks: [1, 2, 3]},
        {name : "Aya" ,  age : 23,city: "Mansoura", skills: ["Design", "Figma"], tasks: [1, 2, 3]},
        {name : "Noor" , age : 30,city: "Cairo", skills: ["JS", "css", "html"], tasks: [1, 2, 3]},
        {name : "Amr" , age : 26,city: "Alx", skills: ["Python", "C#"], tasks: [1, 2, 3]},
        {name : "Yara" , age : 32,city: "Mansoura", skills: ["React", "CSS", "Html"], tasks: [1, 2, 3]},
        {name : "Arwa" , age : 30,city: "Giza",skills: ["Nodejs", "MongoDB", "express"], tasks: [1, 2, 3]},
        {name : "Mohamed" , age : 29,city: "Mansoura",skills: ["JS", "css", "html"], tasks: [1, 2, 3]},
        {name : "Ali" , age : 21,city: "cairo",skills: ["Python", "C#"], tasks: [1, 2, 3]},
        {name : "Sara" , age : 27,city: "Alx", skills: ["Design", "Figma"], tasks: [1, 2, 3]},
    ]
    
db.collection("users").deleteMany({})
.then(res => console.log(`Deleted ${res.deletedCount}`))
.catch(err => console.log(err))

db.collection("users").countDocuments()
    .then(count => {
        if(count === 0){
            return db.collection("users").insertMany(users)

        }else{
            console.log(`this data already exit!`)
        }

    }).then(res => {
        if(res) console.log(res.insertedCount)
    }).catch(err => console.log(err))

db.collection("users").updateOne({_id:mongodb.ObjectId("68f3dbd595b02615e05aa403")},{
  $set: {
            name : "khaled",
            city : "cairo"
        },
        
     $inc: {
            age : 50
        },
        $push: {
            skills : "drawing"
        },
       $pop: {
            tasks : -1
        }
}).then(res => console.log(res.modifiedCount))
  .catch(err => console.log(err))
          
db.collection("users").find({age : {$gte : 25}}).toArray()
.then(res => console.log(res))
.catch(err => console.log(err))

db.collection("users").updateMany({},{
        $set :{age :60}
    })
.then(res => console.log(res.modifiedCount))
.catch(err => console.log(err))

   
db.collection("users").deleteOne({_id:mongodb.ObjectId("68f3dbd595b02615e05aa403")})
.then(res => console.log(res.deletedCount))
.catch(err => console.log(err))

db.collection("users").deleteMany({})
.then(res => console.log(res.deletedCount))
.catch(err => console.log(err))

db.collection("users").updateOne({_id:mongodb.ObjectId("68f3dbd595b02615e05aa403")},{
        $unset : {city : ""},
        $pull :  {
                 skills : 'Nodejs'
        }
    ,
}
    )
.then(res => {console.log(res.modifiedCount)})
.catch(err => {console.log(err)})

});