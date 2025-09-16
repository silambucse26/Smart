import mongoose from 'mongoose'

const orderShema = new mongoose.Schema({
    userId:{type:String,require:true},
})