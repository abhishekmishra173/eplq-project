import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { User } from "@/models/User";

export async function POST(req) {
  try {
    await dbConnect();

    const body = await req.json();
    const { username, newPassword } = body;

    // 1. Find the user in the database
    const user = await User.findOne({ username });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Username not found in the system." },
        { status: 404 },
      );
    }

    // 2. Update the password
    // Note: In production, you would hash the newPassword with bcrypt before saving!
    user.password = newPassword;
    await user.save();

    return NextResponse.json(
      { success: true, message: "Password reset successfully!" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Reset Password API Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to reset password. Check terminal logs.",
      },
      { status: 500 },
    );
  }
}
