const express=require("express")
const app=express()
app.use(express.json())
let students=[{"id":1,"name":"akshitha","age":20,"grade":"A"}]
    //GET OPERATION
app.get("/",(req,res)=>{
    res.send(students)
})
app.get("/:id",(req,res)=>{
    const id=req.params.id;
    const student=students.find(s=>s.id==id);
    if(!student){
        return res.status(404).send("student not found");
    }
     return res.status(200).send(student)
});

 //POST OPERATION
app.post("/",(req,res)=>{
    let student=req.body;
    console.log(student)
    students.push(student)
    return res.send("Student added Successfully");
})

//PUT OPERATION
app.put("/:id",(req,res)=>{
    const id=req.params.id;
    const student=req.body;
    const index=students.findIndex(s=>s.id==id)
    if(index==-1){
        return res.status(404).send("student not found")
    }
    students[index]={...students[index],...student}
   return  res.json(students[index]);

})

//DELETE OPERATION
app.delete("/:id",(req,res)=>{
    const id=req.params.id;
     const student=students.find(s=>s.id==id)
    if(!student){
        return res.status(404).send("student not found")
    }
    students=students.filter(s=>s.id!=id)
    return res.send("student deleted successfully")
})
app.listen(2000,()=>{
    console.log("server started");
});