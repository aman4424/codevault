const mongoose =require('mongoose')


const fsrsCardSchema=new mongoose.Schema({
    stability:{
        type:Number,
        required:true
    },
    stabilityFast:{
        type:Number,
        required:true
    },
    difficulty:{
        type:Number,
        required:true
    },
    state:{
        type:Number,
        required:true
    },
    scheduleStatus:{
        type:String,
        required:true,
         enum: ['new', 'learning', 'review'],
    },
    dueAt:{
        type:Date,
        required:true
    },
    lastReviewAt:{
        type:Date,
        default:null
    },
    cardId:{
        type:String,
        required:true
    },
    reps:{
        type:Number,
        required:true
    },
    lapses:{
        type:Number,
        required:true
    },
    scheduledDays:{
        type:Number,
        required:true
    },
    learningStep:{
        type:Number,
       
    }
},
{
    _id:false
})

const ReviewItemSchema = new mongoose.Schema({
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true
        },
        notebook:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Notebook",
            required:true
        },
        entry:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"entry",
            required:true
        },
        prompt:{
            type:String,
            required:true,
            trim:true,
            
        },
        ans:{
            type:String,
            required:true,
            trim:true
        },
         scheduling:{
        type: fsrsCardSchema,
        required: true
        }
        
},
    {
        timestamps:true
    }
);

ReviewItemSchema.index({ user: 1, 'scheduling.dueAt': 1 });

const ReviewItem= mongoose.model("ReviewItem",ReviewItemSchema);
module.exports=ReviewItem;