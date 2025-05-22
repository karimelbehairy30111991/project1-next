
import ProductModel from "app/DBconfig/models/addProduct";
import { connectMongoDB } from "app/DBconfig/mongoDB";
import { uploadStream } from "helper/uploadimgCloudinary";
import { NextResponse } from "next/server";



export async function POST(request) {
    // 1 recieve datat from frontend
    const objFromFrontEnd = await request.formData();
    // console.log(objFromFrontEnd)

    const productImg = objFromFrontEnd.get('productImg');
    // console.log('productImg')

    // convert img into buffer & upload img to cloadinary
   const bytes = await productImg.arrayBuffer();
   const buffer = Buffer.from(bytes);
    await uploadStream(buffer);
    const uploadedImg = await uploadStream(buffer);
    // console.log("======== done =======");
    const imgURL = uploadedImg.url;
    const publicId = uploadedImg.public_id
    // console.log('======== done =======')



//     // 2 conect to db
  await connectMongoDB();
  
  
//     // 3 try to store obj to db
   
    // @ts-ignore
    await ProductModel.create({
      title: objFromFrontEnd.get("title"),
      price: objFromFrontEnd.get("price"),
      description: objFromFrontEnd.get("description"),
      productImg: imgURL,
      imgPublicId: publicId,
    });


    return NextResponse.json({message:'product add successfuly'});
}