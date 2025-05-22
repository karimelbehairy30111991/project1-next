
import ProductModel from "app/DBconfig/models/addProduct";
import { connectMongoDB } from "app/DBconfig/mongoDB";
import { NextResponse } from "next/server";




export async function PUT(request) {
    // 1 recieve datat from frontend
    const objFromFrontEnd = await request.json();
    console.log(objFromFrontEnd)
    // 2 conect to db
    await connectMongoDB();
    
    // @ts-ignore
    await ProductModel.updateOne(
      { _id: objFromFrontEnd.productId },
      {
        title: objFromFrontEnd.title,
        price: objFromFrontEnd.price,
        description: objFromFrontEnd.description,
      }
    );
  
  
  
 
    return NextResponse.json({});
}