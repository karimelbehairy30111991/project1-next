import UserModel from "app/DBconfig/models/user";
import { connectMongoDB } from "app/DBconfig/mongoDB";
import { NextResponse } from "next/server";

export async function POST(request) {
  // 1 recieve datat from frontend
    const objFromFrontEnd = await request.json();
    console.log('********* is user exist***********')
  console.log(objFromFrontEnd);
  // 2 conect to db
  await connectMongoDB();
  // 3 try to store obj to db
  // @ts-ignore
  const user = await UserModel.findOne({ 
    email: objFromFrontEnd.email,
  });

  return NextResponse.json({ user });
}
