import { NextRequest } from "next/server";
import { ObjectId } from "mongodb";
import getClientPromise from "@/lib/mongodb";

function auth(req: NextRequest) {
  return req.headers.get("x-admin-token") === process.env.ADMIN_SECRET?.trim();
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!auth(req)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { id } = await params;
    if (!ObjectId.isValid(id)) {
      return Response.json({ error: "Invalid id" }, { status: 400 });
    }
    const client = await getClientPromise();
    const db = client.db("chaithanya_dental");
    await db.collection("appointments").deleteOne({ _id: new ObjectId(id) });
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to delete" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!auth(req)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { id } = await params;
    const { status } = await req.json();
    if (!["pending", "called"].includes(status)) {
      return Response.json({ error: "Invalid status" }, { status: 400 });
    }
    if (!ObjectId.isValid(id)) {
      return Response.json({ error: "Invalid id" }, { status: 400 });
    }
    const client = await getClientPromise();
    const db = client.db("chaithanya_dental");
    await db.collection("appointments").updateOne(
      { _id: new ObjectId(id) },
      { $set: { status, updatedAt: new Date() } },
    );
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to update" }, { status: 500 });
  }
}
