import ProductModel from "app/DBconfig/models/addProduct";
import { connectMongoDB } from "app/DBconfig/mongoDB";
import { NextResponse } from "next/server";




export async function GET(request) {
    
    await connectMongoDB();
    // @ts-ignore
    const arrData = await ProductModel.find();
    


    return NextResponse.json(arrData);
   
}