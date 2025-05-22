import ProductModel from "app/DBconfig/models/addProduct";
import { connectMongoDB } from "app/DBconfig/mongoDB";
import { NextResponse } from "next/server";




export async function GET(request) {
    
    await connectMongoDB();
    const id = request.nextUrl.searchParams.get("id");
    // @ts-ignore
    const objData = await ProductModel.findOne({
        _id: id,
     });
    
    
    


    return NextResponse.json(objData);
   
}