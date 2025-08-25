import { NextResponse } from "next/server";
import webpush from "web-push";
import fs from "fs/promises";
import path from "path";

const file = path.join(process.cwd(), "subscription.json");

webpush.setVapidDetails(
  "mailto:mdsaif3223@gmail.com",
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
);

export async function POST(req: Request) {
  const sub = await req.json();
  await fs.writeFile(file, JSON.stringify(sub, null, 2));
  return NextResponse.json({ success: true });
}

export async function DELETE() {
  await fs.unlink(file).catch(() => {});
  return NextResponse.json({ success: true });
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const message = searchParams.get("message") || "Hello World!";

  try {
    const data = await fs.readFile(file, "utf-8");
    const subscription = JSON.parse(data);

    await webpush.sendNotification(
      subscription,
      JSON.stringify({
        title: "DoorVi",
        body: message,
        icon: "/favicon.png",
      })
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Push send error", err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
