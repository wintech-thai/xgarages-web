# xgarages-web

เว็บไซต์เบื้องต้นสำหรับ x-garages.com (Xgarage — ศูนย์บริการซ่อมรถยนต์)

Next.js 14 + Tailwind, deploy ผ่าน `devhubs-webs-control-plane` (GitOps/ArgoCD), image push ขึ้น Docker Hub `xgarages-web` ผ่าน CI/CD ใน `.github/workflows/cicd.yml`

## Known placeholders (รอข้อมูลจริงจากลูกค้า)

- โลโก้จริงใช้แล้ว (`public/brand/logo.jpg`, ลูกค้าส่งมาให้ 2027-01-01) และปรับธีมสีเป็นเขียวมะนาว/เขียวโครเมียมให้ตรงกับโลโก้แล้ว — ยังไม่มีไฟล์โลโก้แบบพื้นหลังโปร่งใส (PNG/SVG) ถ้ามีจะอัปเดตใช้แทน .jpg ได้คมชัดขึ้น
- พิกัด Google Map — ใช้พิกัดจริงแล้ว (13.776203, 100.661228 — เสรีไทยซอย 4 แขวง/เขตบึงกุ่ม กรุงเทพฯ 10240) ดึงจากที่อยู่ที่ระบุใน Facebook page จริงของร้าน (facebook.com/xgarages)
- เบอร์โทร, LINE OA — ใช้ placeholder ใน `src/app/page.tsx` และ `src/components/SiteFooter.tsx`
- Contact Us — ต้องใส่ SMTP credentials + Cloudflare Turnstile site/secret key จริงใน `devhubs-webs-control-plane` ก่อนใช้งานจริง (ตอนนี้ใช้ Cloudflare test keypair ชั่วคราว)

## Local dev

```bash
npm install
npm run dev
```
