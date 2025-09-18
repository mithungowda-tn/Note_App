//schema
let {Schema,model}=require('mongoose');

let noteSchema=new Schema(
    {
        username:{
        type:String,
        required:true
        },
        age:{
        type:Number,
        required:true
        },
        note_name:{
        type:String,
        required:true
        },
        note_desc:{
        type:String,
        required:true
        }
    }
)

module.exports=model('NoteApp',noteSchema,'NoteApp')