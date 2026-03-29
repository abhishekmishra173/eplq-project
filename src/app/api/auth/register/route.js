import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { User } from "@/models/User";
import { Admin } from "@/models/Admin";

export async function POST(req) {
  try {
    await dbConnect();
    const { username, password, role } = await req.json();

    let newUser;

    // Route the registration to the correct MongoDB Collection
    if (role === "ADMIN") {
      newUser = await Admin.create({ username, password });
    } else {
      newUser = await User.create({ username, password });
    }

    return NextResponse.json(
      { success: true, message: "Account created!" },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Registration failed." },
      { status: 500 },
    );
  }
}
