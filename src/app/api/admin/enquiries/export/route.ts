import { NextResponse, type NextRequest } from "next/server";

import { getAdminSession } from "@/lib/auth/admin";
import { getAdminEnquiries } from "@/lib/data/admin";
import { sanitizeCsvCell } from "@/lib/security";

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (session.status !== "authenticated") {
    return NextResponse.json(
      { error: "Administrator authentication required." },
      { status: 401 },
    );
  }

  const status = request.nextUrl.searchParams.get("status") ?? "all";
  const search = request.nextUrl.searchParams.get("search") ?? "";
  const enquiries = await getAdminEnquiries({ status, search });

  const header = [
    "Enquiry ID",
    "Date",
    "Customer Name",
    "Phone",
    "Email",
    "Product",
    "Message",
    "Source",
    "Status",
    "Internal Notes",
  ]
    .map(sanitizeCsvCell)
    .join(",");

  const rows = enquiries.map((item) =>
    [
      item.id,
      item.created_at,
      item.name,
      item.phone ?? "",
      item.email ?? "",
      item.product?.name ?? "",
      item.message,
      item.source,
      item.status,
      item.admin_notes ?? "",
    ]
      .map(sanitizeCsvCell)
      .join(","),
  );

  const csvBody = [header, ...rows].join("\r\n");
  const dateStamp = new Date().toISOString().slice(0, 10);

  return new NextResponse(csvBody, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="omayurveda-enquiries-${dateStamp}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
