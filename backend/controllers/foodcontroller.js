
import foodModel from "../models/foodModel.js";
import fs from 'fs'

//add fooditem

const addFood = async(req,res) => {
   let image_filename = req.file ? req.file.filename : "default-image.jpg";


        const food =new foodModel({
            name:req.body.name,
            Description:req.body.Description,
            price:req.body.price,
            category:req.body.category,
            image:image_filename
        })
        try {
            await food.save();
            res.json({success:true,message:"Food Added"})
        } catch (error) {
            console.log(error)
            res.json({success:false,message:"Error"})
        }
}
// add foodlist
const listFood = async (req,res)=>{
         try {
            const foods = await foodModel.find({});
            res.json({success:true,data:foods})
         } catch (error) {
            console.log(error);
            res.json({success:false,message:"Error"})
            
         }
}
//remove
const removeFood = async (req, res) => {
    try {
        const food = await foodModel.findById(req.body.id);
        if (food.image && food.image !== "default-image.jpg") {
            fs.unlink(`uploads/${food.image}`, (err) => {
                if (err) console.log("Error deleting image:", err);
            });
        }
        await foodModel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Food Removed" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
};

export{addFood,listFood,removeFood}