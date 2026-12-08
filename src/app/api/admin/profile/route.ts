import { NextRequest } from "next/server";
import getClientPromise from "@/lib/mongodb";

async function getAdminDoc() {
  const client = await getClientPromise();
  const db = client.db("chaithanya_dental");
  return db.collection("admin_config").findOne({ key: "credentials" });
}

function envCredentials() {
  return {
    username: (process.env.ADMIN_USERNAME ?? "").trim(),
    password: (process.env.ADMIN_PASSWORD ?? "").trim(),
  };
}

export async function GET(req: NextRequest) {
  const auth = req.headers.get("x-admin-token");
  if (auth !== process.env.ADMIN_SECRET?.trim()) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  const doc = await getAdminDoc();
  const username = doc?.username ?? envCredentials().username;
  return Response.json({ username });
}

export async function PUT(req: NextRequest) {
  const auth = req.headers.get("x-admin-token");
  if (auth !== process.env.ADMIN_SECRET?.trim()) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { currentPassword, newUsername, newPassword } = await req.json();

    // Verify current password
    const doc = await getAdminDoc();
    const stored = doc
      ? { username: doc.username as string, password: doc.password as string }
      : envCredentials();

    if (currentPassword.trim() !== stored.password) {
      return Response.json({ error: "Current password is incorrect" }, { status: 400 });
    }

    const client = await getClientPromise();
    const db = client.db("chaithanya_dental");

    await db.collection("admin_config").updateOne(
      { key: "credentials" },
      {
        $set: {
          key: "credentials",
          username: (newUsername || stored.username).trim(),
          password: (newPassword || stored.password).trim(),
          updatedAt: new Date(),
        },
      },
      { upsert: true },
    );

    return Response.json({ success: true });
  } catch (err) {
    console.error("Profile update error:", err);
    return Response.json({ error: "Failed to update profile" }, { status: 500 });
  }
}
