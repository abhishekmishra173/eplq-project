import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { Data } from "@/models/Data";
import { logger } from "@/lib/logger";
import { encryptLocation } from "@/lib/eplqCrypto";

export async function POST(req) {
  try {
    await dbConnect();
    const { userId, latitude, longitude, locationTag } = await req.json();

    // Encrypt data before saving to cloud to ensure privacy [cite: 7, 11]
    const encryptedPayload = encryptLocation(latitude, longitude);

    const newData = await Data.create({
      owner: userId,
      encryptedPayload,
      locationTag,
    });

    logger.info("User uploaded encrypted spatial data", {
      userId,
      dataId: newData._id,
    });

    return NextResponse.json(
      { success: true, message: "Data uploaded and encrypted successfully" },
      { status: 201 },
    );
  } catch (error) {
    logger.error("Data upload failed", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
