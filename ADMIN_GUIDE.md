# VIPS India — Admin & Operations User Guide

Access the restricted operations console at **`/admin`**.

---

## 1. Staff Roles & Permissions (RBAC)

| Role | Accessible Modules |
| :--- | :--- |
| **Super Admin** | All 11 modules including Settings, Staff RBAC, and Audit Logs |
| **Manager** | Dashboard, Inventory, Pricing, Orders, Reports, Buyers, Quotes, CMS, Notifications, Audit Log |
| **Inventory Staff** | Dashboard, Inventory & SKUs, Stock Logs, Barcode Labels, Notifications |
| **Sales Staff** | Dashboard, Orders & LR Dispatch, Buyers, Enquiries & Quotes, Notifications |

Use the **RBAC Preview** dropdown in the top header of `/admin` to test permission boundaries per staff role.

---

## 2. Daily Operations Workflow

1. **Approve New Wholesale Buyers (`Buyers & Approvals`)**
   - Review newly submitted GSTINs, city/state, and shop details.
   - Click **Approve** to unlock wholesale pricing for that buyer, and set their **Credit Limit (₹)** and **Custom Discount %**.

2. **Manage Stock & Barcodes (`Inventory & SKUs`)**
   - Use **+ / -** steppers to adjust set quantities (automatically logged in **Stock Logs**).
   - Click **Add Kurti SKU** to generate a new SKU with size ratios, fabric grade, and media URLs.
   - Use **CSV Import / Export** for bulk catalog updates and the **Barcode icon** to print warehouse hangtag labels.

3. **Process Orders & Dispatch (`Orders & LR Dispatch`)**
   - Move orders through: `Pending → Confirmed → Packed → Dispatched → Delivered`.
   - Select the freight partner (`VRL Logistics`, `TCI Express`, `SafeExpress`, `Delhivery B2B`) and enter the **LR / Tracking Number**.
   - Generate **Packing Slips** for the warehouse floor and **GST Tax Invoices** (HSN 6204) for accounts.

4. **Convert Bulk Quotes (`Enquiries & Quotes`)**
   - Update custom bulk quoted amounts, click **Send Quote** to message the buyer on WhatsApp, or click **Convert to Order** to push the quote directly into active orders.

5. **No-Code Content Updates (`Content (CMS)`)**
   - Update the homepage Hero eyebrow, headline, subcopy, and primary CTA without editing code.

6. **Audit Trail (`Activity Audit Log`)**
   - Every stock adjustment, order status change, buyer approval, and setting update is recorded with actor, role, timestamp, and entity target.
