import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import mongoose from "mongoose";
import { decryptLocation } from "@/lib/eplqCrypto"; // Make sure your crypto file is here!

// Assuming your model is named Data. Adjust the import if it's named POI or Location.
import {Data} from "@/models/Data";

export async function POST(req) {
  try {
    await dbConnect();

    const body = await req.json();
    const { tag, currentLat, currentLng, radius } = body;

    // 1. Fetch the encrypted documents matching the Tree Index Tag
   const encryptedDocs = await Data.find({ locationTag: tag });

    if (!encryptedDocs || encryptedDocs.length === 0) {
      return NextResponse.json({ success: true, results: [] }, { status: 200 });
    }

    // 2. Decrypt the payloads
    const decryptedResults = [];

    for (const doc of encryptedDocs) {
      const decryptedString = decryptLocation(doc.encryptedPayload);

      if (decryptedString !== "DECRYPTION_FAILED") {
        try {
          // Assuming you stringified a JSON object before encrypting it
          // e.g., JSON.stringify({ name: "Cafe", category: "Food", lat: "40.71", lng: "-74.00" })
          const poiData = JSON.parse(decryptedString);

          // Add the decrypted POI to our results list
          decryptedResults.push({
            id: doc._id.toString(),
            name: poiData.name || "Unknown POI",
            category: poiData.category || "Uncategorized",
            lat: poiData.lat,
            lng: poiData.lng,
            // In a full implementation, you'd calculate actual distance here using currentLat/currentLng
            distance: "Calculated In-Range",
          });
        } catch (parseError) {
          console.error("Failed to parse decrypted JSON:", parseError);
        }
      }
    }

    // 3. Send the successfully decrypted data back to the user's dashboard
    return NextResponse.json(
      { success: true, results: decryptedResults },
      { status: 200 },
    );
  } catch (error) {
    console.error("Query API Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to execute spatial query." },
      { status: 500 },
    );
  }
}
