import { NextRequest } from "next/server";
import getClientPromise from "@/lib/mongodb";
import { getBranchFromToken } from "@/lib/adminAuth";
import { setVapidDetails, sendNotification } from "web-push";

setVapidDetails(
  process.env.VAPID_EMAIL ?? "mailto:admin@example.com",
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? "",
  process.env.VAPID_PRIVATE_KEY ?? "",
);

async function sendPushNotifications(payload: { title: string; body: string }, branch: string) {
  try {
    const client = await getClientPromise();
    const db = client.db("chaithanya_dental");
    // Only notify admins subscribed for this branch
    const subs = await db.collection("push_subscriptions").find({ branch }).toArray();
    await Promise.allSettled(
      subs.map((doc) =>
        sendNotification(doc.subscription, JSON.stringify(payload)).catch(() => {
          db.collection("push_subscriptions").deleteOne({ _id: doc._id });
        }),
      ),
    );
  } catch {
    // Push failure should never block appointment saving
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, village, phone, purpose, branch } = body;

    if (!name?.trim() || !village?.trim() || !phone?.trim()) {
      return Response.json({ error: "Name, village, and phone are required" }, { status: 400 });
    }
    if (
      typeof name !== "string" || typeof village !== "string" ||
      typeof phone !== "string" || typeof purpose !== "string" ||
      name.length > 100 || village.length > 100 ||
      phone.length > 20 || purpose.length > 500
    ) {
      return Response.json({ error: "Invalid input" }, { status: 400 });
    }
    if (branch !== "tadigadapa" && branch !== "gurunakcolony") {
      return Response.json({ error: "Branch selection is required" }, { status: 400 });
    }

    const client = await getClientPromise();
    const db = client.db("chaithanya_dental");

    await db.collection("appointments").insertOne({
      name: name.trim(),
      village: village.trim(),
      phone: phone.trim(),
      purpose: purpose?.trim() || "",
      branch,
      status: "pending",
      createdAt: new Date(),
    });

    sendPushNotifications({
      title: "New Appointment Booked",
      body: `${name.trim()} · ${village.trim()} · ${phone.trim()}`,
    }, branch);

    return Response.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("Appointment creation error:", err);
    return Response.json({ error: "Failed to save appointment" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const token = req.headers.get("x-admin-token");
  const branch = getBranchFromToken(token);

  if (!branch) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const client = await getClientPromise();
    const db = client.db("chaithanya_dental");

    const { searchParams } = new URL(req.url);
    const all = searchParams.get("all") === "true";
    const search = searchParams.get("search")?.trim() ?? "";
    const dateParam = searchParams.get("date"); // YYYY-MM-DD

    // Always scope to this branch; legacy appointments (no branch field) go to tadigadapa
    const branchClause =
      branch === "tadigadapa"
        ? { $or: [{ branch: "tadigadapa" }, { branch: { $exists: false } }] }
        : { branch };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const clauses: any[] = [branchClause];

    if (search) {
      clauses.push({
        $or: [
          { name: { $regex: search, $options: "i" } },
          { phone: { $regex: search, $options: "i" } },
          { village: { $regex: search, $options: "i" } },
        ],
      });
    } else if (dateParam) {
      const start = new Date(dateParam);
      start.setHours(0, 0, 0, 0);
      const end = new Date(start);
      end.setDate(end.getDate() + 1);
      clauses.push({ createdAt: { $gte: start, $lt: end } });
    } else if (!all) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      clauses.push({ createdAt: { $gte: today, $lt: tomorrow } });
    }

    const filter = clauses.length === 1 ? clauses[0] : { $and: clauses };

    const appointments = await db
      .collection("appointments")
      .find(filter)
      .sort({ createdAt: -1 })
      .limit(all || search ? 200 : 500)
      .toArray();

    return Response.json({ appointments });
  } catch (err) {
    console.error("Appointments fetch error:", err);
    return Response.json({ error: "Failed to fetch appointments" }, { status: 500 });
  }
}
