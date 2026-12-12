import { NextRequest, NextResponse } from "next/server";

type SupplierId = "affilo_ma" | "pyjama_chamal" | "rosans";

const SUPPLIER_CONFIG: Record<SupplierId, { url: string; envKey: string }> = {
  affilo_ma: {
    url: "https://api.affilo.ma/v1/orders/cart",
    envKey: "AFFILO_API_KEY",
  },
  pyjama_chamal: {
    url: "https://api.pyjamachamal.com/v1/orders",
    envKey: "PYJAMA_CHAMAL_TOKEN",
  },
  rosans: {
    url: "https://api.rosans.net/v1/orders",
    envKey: "ROSANS_TOKEN",
  },
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customer, product_id, variant_sku, supplier_id, final_retail_price } = body ?? {};

    // Basic payload validation
    if (!customer?.name || !customer?.phone || !customer?.city || !customer?.address || !product_id || !variant_sku || !supplier_id) {
      return NextResponse.json({ success: false, message: "Missing mandatory payload data fields" }, { status: 400 });
    }

    const phone = String(customer.phone).replace(/\s+/g, "");
    if (!/^(?:\+212|0)(?:6|7)\d{8}$/.test(phone)) {
      return NextResponse.json({ success: false, message: "Invalid Moroccan phone number format" }, { status: 400 });
    }

    const quantity = Math.max(1, Number(customer.quantity || 1));

    // Dynamic routing logic based on source metadata
    const supplier = SUPPLIER_CONFIG[supplier_id as SupplierId];
    if (!supplier) {
      return NextResponse.json({ success: false, message: "Unknown supplier" }, { status: 400 });
    }

    const targetAuthToken = process.env[supplier.envKey];
    if (!targetAuthToken) {
      console.error(`[orders] Missing token for ${supplier_id} (${supplier.envKey})`);
      return NextResponse.json({ success: false, message: "Order service is temporarily unavailable." }, { status: 500 });
    }

    const supplierResponse = await fetch(supplier.url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${targetAuthToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        product_id,
        variant_sku,
        quantity,
        customer_name: String(customer.name).trim(),
        customer_phone: phone,
        customer_city: String(customer.city).trim(),
        customer_address: String(customer.address).trim(),
        selling_price: final_retail_price,
      }),
      cache: "no-store",
    });

    if (supplierResponse.ok) {
      return NextResponse.json({ success: true });
    }

    const errText = await supplierResponse.text().catch(() => "");
    console.error("[orders] Supplier rejected payload", supplier_id, supplierResponse.status, errText);
    return NextResponse.json({ success: false, message: "Supplier rejected injection payload." }, { status: 502 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("[orders] secure-route error:", message);
    return NextResponse.json({ success: false, error: "Internal routing error" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ message: "Method Not Allowed" }, { status: 405 });
}
