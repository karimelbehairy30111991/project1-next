
import ProductModel from "app/DBconfig/models/addProduct";
import { connectMongoDB } from "app/DBconfig/mongoDB";
import { NextResponse } from "next/server";
const cloudinary = require("cloudinary").v2;


// أضف هذا الجزء لتهيئة cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});



export async function DELETE(request) {
    // 1 recieve datat from frontend
    const objFromFrontEnd = await request.json();
    console.log(objFromFrontEnd)
    // 2 conect to db
    await connectMongoDB();
    
    await ProductModel.deleteOne({
      _id: objFromFrontEnd.productId,
    });
  
  await cloudinary.uploader.destroy(objFromFrontEnd.imgPublicId);
  
 
    return NextResponse.json({});
}