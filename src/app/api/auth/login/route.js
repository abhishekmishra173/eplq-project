import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { User } from "@/models/User";
import { Admin } from "@/models/Admin";

export async function POST(req) {
  try {
    await dbConnect();
    const { username, password } = await req.json();

    // 1. First, check if the person logging in is an Admin
    let account = await Admin.findOne({ username, password });
    let assignedRole = "ADMIN";

    // 2. If not found in Admins, check if they are a User
    if (!account) {
      account = await User.findOne({ username, password });
      assignedRole = "USER";
    }

    // 3. If still not found, the credentials are wrong
    if (!account) {
      return NextResponse.json(
        { success: false, error: "Invalid username or password" },
        { status: 401 },
      );
    }

    // 4. Send the successful response back to the frontend
    return NextResponse.json(
      {
        success: true,
        user: {
          id: account._id,
          username: account.username,
          role: assignedRole,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Login failed." },
      { status: 500 },
    );
  }
}
