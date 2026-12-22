import { NextRequest } from "next/server";
import { ObjectId } from "mongodb";
import getClientPromise from "@/lib/mongodb";
import { getBranchFromToken } from "@/lib/adminAuth";

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const branch = getBranchFromToken(req.headers.get("x-admin-token"));
  if (!branch) return Response.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { id } = await params;
    if (!ObjectId.isValid(id)) {
      return Response.json({ error: "Invalid id" }, { status: 400 });
    }
    const client = await getClientPromise();
    const db = client.db("chaithanya_dental");

    // Build branch filter: tadigadapa admin also owns legacy appointments with no branch
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const branchFilter: any =
      branch === "tadigadapa"
        ? { $or: [{ branch: "tadigadapa" }, { branch: { $exists: false } }] }
        : { branch };

    await db.collection("appointments").deleteOne({ _id: new ObjectId(id), ...branchFilter });
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to delete" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const branch = getBranchFromToken(req.headers.get("x-admin-token"));
  if (!branch) return Response.json({ error: "Unauthorized" }, { status: 401 });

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

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const branchFilter: any =
      branch === "tadigadapa"
        ? { $or: [{ branch: "tadigadapa" }, { branch: { $exists: false } }] }
        : { branch };

    await db.collection("appointments").updateOne(
      { _id: new ObjectId(id), ...branchFilter },
      { $set: { status, updatedAt: new Date() } },
    );
    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to update" }, { status: 500 });
  }
}
