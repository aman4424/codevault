const mongoose =require('mongoose')

const TagSchema = new mongoose.Schema({
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        },
        name:{
            type:String,
            required:true,
            trim:true,
            minlength:1,
            maxlength:40
        },
        normalizedName:{
            type:String,
            required:true,
            trim:true
        }
},
    {
        timestamps:true
    }
);

TagSchema.index(
    { user: 1, normalizedName: 1 },
    { unique: true }
);

const Tag= mongoose.model("Tag",TagSchema);
module.exports=Tag;