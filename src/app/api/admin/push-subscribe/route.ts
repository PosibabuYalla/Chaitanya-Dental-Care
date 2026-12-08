import { NextRequest } from "next/server";
import getClientPromise from "@/lib/mongodb";

export async function POST(req: NextRequest) {
  const auth = req.headers.get("x-admin-token");
  if (auth !== process.env.ADMIN_SECRET?.trim()) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const subscription = await req.json();
    const client = await getClientPromise();
    const db = client.db("chaithanya_dental");

    // Upsert by endpoint so the same device doesn't duplicate
    await db.collection("push_subscriptions").updateOne(
      { "subscription.endpoint": subscription.endpoint },
      { $set: { subscription, updatedAt: new Date() } },
      { upsert: true },
    );

    return Response.json({ success: true });
  } catch (err) {
    console.error("Push subscribe error:", err);
    return Response.json({ error: "Failed to save subscription" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = req.headers.get("x-admin-token");
  if (auth !== process.env.ADMIN_SECRET?.trim()) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { endpoint } = await req.json();
    const client = await getClientPromise();
    const db = client.db("chaithanya_dental");
    await db.collection("push_subscriptions").deleteOne({ "subscription.endpoint": endpoint });
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to remove subscription" }, { status: 500 });
  }
}
