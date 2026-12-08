import { NextRequest } from "next/server";
import getClientPromise from "@/lib/mongodb";

export async function GET(req: NextRequest) {
  const auth = req.headers.get("x-admin-token");
  if (auth !== process.env.ADMIN_SECRET) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const year = parseInt(
    new URL(req.url).searchParams.get("year") ?? String(new Date().getFullYear()),
  );

  try {
    const client = await getClientPromise();
    const db = client.db("chaithanya_dental");

    const startOfYear = new Date(year, 0, 1);
    const endOfYear = new Date(year + 1, 0, 1);

    const result = await db
      .collection("appointments")
      .aggregate([
        { $match: { createdAt: { $gte: startOfYear, $lt: endOfYear } } },
        { $group: { _id: { $month: "$createdAt" }, count: { $sum: 1 } } },
        { $sort: { _id: 1 } },
      ])
      .toArray();

    // Fill all 12 months
    const months = Array.from({ length: 12 }, (_, i) => ({ month: i + 1, count: 0 }));
    result.forEach((r) => { months[r._id - 1].count = r.count; });

    const total = months.reduce((s, m) => s + m.count, 0);
    const now = new Date();
    const thisMonthCount =
      now.getFullYear() === year ? months[now.getMonth()].count : 0;
    const busiest = months.reduce((max, m) => (m.count > max.count ? m : max), months[0]);

    // Available years (from first appointment to current year)
    const first = await db.collection("appointments").findOne({}, { sort: { createdAt: 1 } });
    const firstYear = first ? new Date(first.createdAt).getFullYear() : year;
    const years = Array.from(
      { length: now.getFullYear() - firstYear + 1 },
      (_, i) => firstYear + i,
    );

    return Response.json({ months, total, thisMonthCount, busiest, years });
  } catch (err) {
    console.error("Reports error:", err);
    return Response.json({ error: "Failed to fetch reports" }, { status: 500 });
  }
}
