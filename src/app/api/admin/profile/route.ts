import { NextRequest } from "next/server";
import getClientPromise from "@/lib/mongodb";
import { getBranchFromToken } from "@/lib/adminAuth";

function envCredentials(branch: string) {
  if (branch === "tadigadapa") {
    return {
      username: (process.env.BRANCH1_USERNAME ?? "").trim(),
      password: (process.env.BRANCH1_PASSWORD ?? "").trim(),
    };
  }
  return {
    username: (process.env.BRANCH2_USERNAME ?? "").trim(),
    password: (process.env.BRANCH2_PASSWORD ?? "").trim(),
  };
}

async function getAdminDoc(branch: string) {
  const client = await getClientPromise();
  const db = client.db("chaithanya_dental");
  return db.collection("admin_config").findOne({ key: `credentials_${branch}` });
}

export async function GET(req: NextRequest) {
  const branch = getBranchFromToken(req.headers.get("x-admin-token"));
  if (!branch) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const doc = await getAdminDoc(branch);
  const username = doc?.username ?? envCredentials(branch).username;
  return Response.json({ username });
}

export async function PUT(req: NextRequest) {
  const branch = getBranchFromToken(req.headers.get("x-admin-token"));
  if (!branch) return Response.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const { currentPassword, newUsername, newPassword } = await req.json();

    const doc = await getAdminDoc(branch);
    const env = envCredentials(branch);
    const stored = doc
      ? { username: doc.username as string, password: doc.password as string }
      : env;

    if (currentPassword.trim() !== stored.password) {
      return Response.json({ error: "Current password is incorrect" }, { status: 400 });
    }

    const client = await getClientPromise();
    const db = client.db("chaithanya_dental");

    await db.collection("admin_config").updateOne(
      { key: `credentials_${branch}` },
      {
        $set: {
          key: `credentials_${branch}`,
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
