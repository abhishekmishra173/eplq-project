import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { Data } from "@/models/Data";

export async function GET() {
  try {
    await dbConnect();

    // 1. Fetch the real encrypted documents from the cloud database
    // We limit to 50 just to keep the dashboard performing fast
    const encryptedDocs = await Data.find({}).sort({ createdAt: -1 }).limit(50);
    const totalCount = await Data.countDocuments();

    // 2. Format them for the Admin UI (showing ONLY ciphertexts to preserve privacy)
    const formattedData = encryptedDocs.map((doc) => {
      // Your payload looks like "IV:Ciphertext". We split it just for the UI display.
      const parts = doc.encryptedPayload
        ? doc.encryptedPayload.split(":")
        : ["Hidden", "Hidden"];

      return {
        id: `...${doc._id.toString().slice(-6)}`, // Show only the last 6 chars of the ID
        tag: doc.locationTag || "Unknown",
        // We show the raw hex strings to prove it's encrypted
        cipherLat: parts[0] ? `0x${parts[0].substring(0, 12)}...` : "Encrypted",
        cipherLng: parts[1] ? `0x${parts[1].substring(0, 12)}...` : "Encrypted",
      };
    });

    return NextResponse.json(
      { success: true, data: formattedData, totalCount },
      { status: 200 },
    );
  } catch (error) {
    console.error("Admin Fetch Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch secure datastore." },
      { status: 500 },
    );
  }
}
