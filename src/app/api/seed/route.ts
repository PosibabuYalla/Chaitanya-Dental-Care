import getClientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await getClientPromise();
    const db = client.db("chaithanya_dental");

    const dummies = [
      {
        name: "Ravi Kumar",
        village: "Tadigadapa",
        phone: "9876543210",
        treatmentSlug: "teeth-cleaning",
        doctorSlug: "any",
        preferredDate: "Today",
        preferredTime: "10:00 AM",
        status: "pending",
        createdAt: new Date(),
      },
      {
        name: "Sita Devi",
        village: "Krishnalanka",
        phone: "9123456789",
        treatmentSlug: "dental-filling",
        doctorSlug: "any",
        preferredDate: "Today",
        preferredTime: "11:30 AM",
        status: "pending",
        createdAt: new Date(),
      },
    ];

    await db.collection("appointments").insertMany(dummies);

    return Response.json({ success: true, inserted: dummies.length });
  } catch (err) {
    console.error("Seed error:", err);
    return Response.json({ error: String(err) }, { status: 500 });
  }
}
