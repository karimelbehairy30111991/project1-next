
import { faFantasyFlightGames } from "@fortawesome/free-brands-svg-icons";
import UserModel from "app/DBconfig/models/user";
import { connectMongoDB } from "app/DBconfig/mongoDB";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";


export async function POST(request) {
    // 1 recieve datat from frontend
    const objFromFrontEnd = await request.json();
    console.log(objFromFrontEnd)
    // 2 conect to db
  await connectMongoDB();
  
  const salt = await bcrypt.genSalt();
  // console.log(salt);
  const hashedPassword = await bcrypt.hash(objFromFrontEnd.password, salt);
  // console.log(hashedPassword);
    // 3 try to store obj to db
    // @ts-ignore
    await UserModel.create({
      name: objFromFrontEnd.name,
      email: objFromFrontEnd.email,
      password: hashedPassword,
    });


    return NextResponse.json({});
}