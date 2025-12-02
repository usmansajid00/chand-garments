import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function SizeGuidePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 py-16 container">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold uppercase tracking-tight mb-4">
            Size Guide
          </h1>
          <p className="text-lg text-muted-foreground">
            Find the perfect fit for your little ones and yourself.
          </p>
        </div>

        <div className="space-y-16 max-w-4xl mx-auto">
          {/* Kids Chart */}
          <section>
            <h2 className="text-2xl font-bold mb-6">Kids Size Chart</h2>
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Age</TableHead>
                    <TableHead>Chest</TableHead>
                    <TableHead>Length</TableHead>
                    <TableHead>Waist</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { age: "1–2 Years", chest: "—", length: "—", waist: "—" },
                    { age: "3–5 Years", chest: "—", length: "—", waist: "—" },
                    { age: "6–8 Years", chest: "—", length: "—", waist: "—" },
                    { age: "9–12 Years", chest: "—", length: "—", waist: "—" },
                  ].map((row) => (
                    <TableRow key={row.age}>
                      <TableCell className="font-medium">{row.age}</TableCell>
                      <TableCell>{row.chest}</TableCell>
                      <TableCell>{row.length}</TableCell>
                      <TableCell>{row.waist}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </section>

          {/* Teens Chart */}
          <section>
            <h2 className="text-2xl font-bold mb-6">Teens Size Chart</h2>
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Age</TableHead>
                    <TableHead>Chest</TableHead>
                    <TableHead>Length</TableHead>
                    <TableHead>Waist</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { age: "13–14 Years", chest: "—", length: "—", waist: "—" },
                    { age: "15–16 Years", chest: "—", length: "—", waist: "—" },
                  ].map((row) => (
                    <TableRow key={row.age}>
                      <TableCell className="font-medium">{row.age}</TableCell>
                      <TableCell>{row.chest}</TableCell>
                      <TableCell>{row.length}</TableCell>
                      <TableCell>{row.waist}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </section>

          {/* Ladies Chart */}
          <section>
            <h2 className="text-2xl font-bold mb-6">Ladies Size Chart</h2>
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Size</TableHead>
                    <TableHead>Chest</TableHead>
                    <TableHead>Length</TableHead>
                    <TableHead>Waist</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { size: "Small", chest: "—", length: "—", waist: "—" },
                    { size: "Medium", chest: "—", length: "—", waist: "—" },
                    { size: "Large", chest: "—", length: "—", waist: "—" },
                  ].map((row) => (
                    <TableRow key={row.size}>
                      <TableCell className="font-medium">{row.size}</TableCell>
                      <TableCell>{row.chest}</TableCell>
                      <TableCell>{row.length}</TableCell>
                      <TableCell>{row.waist}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
