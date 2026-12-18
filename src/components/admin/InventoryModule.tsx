import { useState } from 'react'
import {
  AlertCircle,
  Barcode,
  Download,
  History,
  Minus,
  Plus,
  Search,
  Trash2,
  Upload,
} from 'lucide-react'
import { type FabricType, type KurtiProduct, type ProductCategory } from '@/data/products'
import { formatINR } from '@/lib/utils'
import { useAdminStore } from '@/store/useAdminStore'

export function InventoryModule() {
  const {
    products,
    inventoryLogs,
    adjustStock,
    upsertProduct,
    deleteProduct,
    bulkAddProducts,
  } = useAdminStore()

  const [view, setView] = useState<'list' | 'logs'>('list')
  const [search, setSearch] = useState('')
  const [lowStockOnly, setLowStockOnly] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [barcodeProduct, setBarcodeProduct] = useState<KurtiProduct | null>(null)

  // New Product Form State
  const [name, setName] = useState('')
  const [category, setCategory] = useState<ProductCategory>('Anarkali')
  const [fabric, setFabric] = useState<FabricType>('Pure Cotton')
  const [color, setColor] = useState('Deep Maroon')
  const [basePrice, setBasePrice] = useState(650)
  const [mrp, setMrp] = useState(1799)
  const [stockPacks, setStockPacks] = useState(40)
  const [imageUrl, setImageUrl] = useState('/images/editorial-ivory-kurti.jpg')
  const [videoUrl, setVideoUrl] = useState('')

  const filtered = products.filter((p) => {
    const q = search.toLowerCase()
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.fabric.toLowerCase().includes(q)
    const matchStock = !lowStockOnly || p.stockPacks < 35
    return matchSearch && matchStock
  })

  const handleCreateSku = (e: React.FormEvent) => {
    e.preventDefault()
    const code = Math.floor(200 + Math.random() * 799)
    const sku = `VIPS-${category.slice(0, 3).toUpperCase()}-${code}`
    const id = `vips-${code}`
    const newProd: KurtiProduct = {
      id,
      sku,
      slug: `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${id}`,
      name,
      category,
      collection: category === 'Plus Size' ? 'plus-size' : category === 'Co-ord Sets' ? 'coords' : 'festive',
      fabric,
      color,
      colorHex: '#4A0E1B',
      occasion: 'Festive',
      sizes: category === 'Plus Size' ? ['3XL', '4XL', '5XL', '6XL'] : ['S', 'M', 'L', 'XL', 'XXL'],
      packLabel: category === 'Plus Size' ? 'Set of 4 (3XL–6XL)' : 'Set of 5 (S–XXL)',
      pcsPerPack: category === 'Plus Size' ? 4 : 5,
      moqPacks: 1,
      moqPieces: category === 'Plus Size' ? 4 : 5,
      stockPacks,
      basePrice,
      mrp,
      tiers: [
        { minQty: 6, maxQty: 11, label: '6–11 pcs', price: basePrice },
        { minQty: 12, maxQty: 49, label: '12–49 pcs', price: Math.round(basePrice * 0.93) },
        { minQty: 50, maxQty: null, label: '50+ pcs', price: Math.round(basePrice * 0.87) },
      ],
      image: imageUrl || '/images/editorial-ivory-kurti.jpg',
      secondaryImage: '/images/fabric-craft.jpg',
      gallery: [imageUrl || '/images/editorial-ivory-kurti.jpg', '/images/fabric-craft.jpg'],
      hasVideo: Boolean(videoUrl),
      gsm: '130 GSM Standard',
      embroidery: 'Signature Ahmedabad Craft',
      lengthInches: '44"',
      care: 'Gentle Cold Wash',
      description: `${name} crafted in ${fabric} for wholesale retail partners.`,
      isNewArrival: true,
    }
    upsertProduct(newProd)
    setShowAddModal(false)
    setName('')
  }

  const exportCsv = () => {
    const header = 'SKU,Name,Category,Fabric,Color,WholesalePrice,MRP,StockSets\n'
    const rows = products
      .map(
        (p) =>
          `"${p.sku}","${p.name}","${p.category}","${p.fabric}","${p.color}",${p.basePrice},${p.mrp},${p.stockPacks}`,
      )
      .join('\n')
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'vips-india-inventory.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const text = String(reader.result || '')
      const lines = text.split(/\r?\n/).slice(1).filter(Boolean)
      const imported: KurtiProduct[] = lines.slice(0, 10).map((line, i) => {
        const [skuCol, nameCol] = line.split(',').map((s) => s.replace(/^"|"$/g, '').trim())
        const code = `CSV-${Date.now().toString().slice(-4)}-${i}`
        return {
          ...products[0],
          id: code.toLowerCase(),
          sku: skuCol || code,
          slug: `${(nameCol || 'imported-kurti').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${i}`,
          name: nameCol || `Imported Kurti ${i + 1}`,
          stockPacks: 30,
          isNewArrival: true,
        }
      })
      if (imported.length > 0) bulkAddProducts(imported)
    }
    reader.readAsText(file)
  }

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8E6D3F] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search SKU or name..."
              className="bg-[#FCF9F4] border border-[#C59B5F]/40 pl-9 pr-3 py-2 text-xs w-64 focus:outline-none focus:border-[#4A0E1B]"
            />
          </div>

          <button
            type="button"
            onClick={() => setLowStockOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 border text-xs cursor-pointer ${
              lowStockOnly
                ? 'bg-[#4A0E1B] border-[#4A0E1B] text-[#F9F5EF]'
                : 'bg-[#FCF9F4] border-[#C59B5F]/40'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5" /> Low Stock (&lt;35)
          </button>

          <button
            type="button"
            onClick={() => setView(view === 'list' ? 'logs' : 'list')}
            className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#C59B5F]/40 bg-[#FCF9F4] text-xs cursor-pointer"
          >
            <History className="w-3.5 h-3.5 text-[#4A0E1B]" />
            {view === 'list' ? `Stock Logs (${inventoryLogs.length})` : 'Back to Inventory'}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#C59B5F]/50 bg-[#FCF9F4] text-xs cursor-pointer hover:bg-[#EFE7DB]">
            <Upload className="w-3.5 h-3.5 text-[#4A0E1B]" /> CSV Import
            <input type="file" accept=".csv" className="hidden" onChange={handleCsvUpload} />
          </label>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#C59B5F]/50 bg-[#FCF9F4] text-xs cursor-pointer hover:bg-[#EFE7DB]"
          >
            <Download className="w-3.5 h-3.5 text-[#4A0E1B]" /> Export CSV
          </button>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.16em] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Kurti SKU
          </button>
        </div>
      </div>

      {view === 'logs' ? (
        <div className="bg-[#FCF9F4] border border-[#C59B5F]/35 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#1A1615] text-[#F9F5EF] uppercase tracking-[0.14em] text-[10px]">
              <tr>
                <th className="p-3.5">Timestamp</th>
                <th className="p-3.5">SKU</th>
                <th className="p-3.5">Adjustment</th>
                <th className="p-3.5">New Stock</th>
                <th className="p-3.5">Reason</th>
                <th className="p-3.5">Staff</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#C59B5F]/20">
              {inventoryLogs.map((log) => (
                <tr key={log.id}>
                  <td className="p-3.5 text-[#6E635E]">{log.timestamp}</td>
                  <td className="p-3.5 font-mono font-semibold">{log.sku}</td>
                  <td className={`p-3.5 font-semibold ${log.changeQty >= 0 ? 'text-[#1F5C42]' : 'text-[#4A0E1B]'}`}>
                    {log.changeQty >= 0 ? `+${log.changeQty}` : log.changeQty} sets
                  </td>
                  <td className="p-3.5">{log.newStockPacks} sets</td>
                  <td className="p-3.5">{log.reason}</td>
                  <td className="p-3.5">{log.actor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-[#FCF9F4] border border-[#C59B5F]/35 overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-[#1A1615] text-[#F9F5EF] uppercase tracking-[0.14em] text-[10px]">
              <tr>
                <th className="p-3.5">Product & SKU</th>
                <th className="p-3.5">Fabric & Sizes</th>
                <th className="p-3.5">Base / MRP</th>
                <th className="p-3.5">Stock (Sets)</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#C59B5F]/20">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-[#F9F5EF]">
                  <td className="p-3.5">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-10 h-12 object-cover shrink-0" />
                      <div>
                        <p className="font-medium text-[#1A1615]">{p.name}</p>
                        <p className="text-[10px] font-mono text-[#8E6D3F]">{p.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-3.5">
                    <p>{p.fabric}</p>
                    <p className="text-[10px] text-[#6E635E]">{p.packLabel}</p>
                  </td>
                  <td className="p-3.5">
                    <p className="font-semibold text-[#4A0E1B]">{formatINR(p.basePrice)}/pc</p>
                    <p className="text-[10px] text-[#6E635E]">MRP {formatINR(p.mrp)}</p>
                  </td>
                  <td className="p-3.5">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => adjustStock(p.id, -5, 'Manual dispatch deduction')}
                        className="p-1 border border-[#C59B5F]/40 hover:bg-[#EFE7DB] cursor-pointer"
                        aria-label="Decrease stock by 5 sets"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span
                        className={`font-semibold px-2 py-0.5 ${
                          p.stockPacks < 35
                            ? 'bg-[#4A0E1B]/10 text-[#4A0E1B]'
                            : 'text-[#1A1615]'
                        }`}
                      >
                        {p.stockPacks} sets
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustStock(p.id, 10, 'Factory lot restock')}
                        className="p-1 border border-[#C59B5F]/40 hover:bg-[#EFE7DB] cursor-pointer"
                        aria-label="Increase stock by 10 sets"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                  <td className="p-3.5 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => setBarcodeProduct(p)}
                      title="Print Barcode / QR Label"
                      className="p-1.5 border border-[#C59B5F]/40 hover:bg-[#EFE7DB] cursor-pointer"
                    >
                      <Barcode className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProduct(p.id)}
                      title="Delete SKU"
                      className="p-1.5 border border-[#C59B5F]/40 text-[#4A0E1B] hover:bg-[#4A0E1B] hover:text-white cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add SKU Modal */}
      {showAddModal && (
        <div
          onClick={() => setShowAddModal(false)}
          className="fixed inset-0 z-50 bg-[#1A0B0E]/65 flex items-center justify-center p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleCreateSku}
            className="w-full max-w-lg bg-[#F9F5EF] border border-[#C59B5F] p-6 space-y-4"
          >
            <h3 className="font-serif text-2xl font-medium">Add New Wholesale Kurti SKU</h3>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Product Title (e.g. Patola Maroon Silk Anarkali)"
              className="w-full bg-[#FCF9F4] border border-[#C59B5F]/40 px-3 py-2.5 text-sm"
            />
            <div className="grid grid-cols-2 gap-3 text-xs">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="bg-[#FCF9F4] border border-[#C59B5F]/40 px-3 py-2.5"
              >
                <option>Anarkali</option>
                <option>Straight-Cut</option>
                <option>Co-ord Sets</option>
                <option>A-Line</option>
                <option>Festive Sets</option>
                <option>Plus Size</option>
              </select>
              <select
                value={fabric}
                onChange={(e) => setFabric(e.target.value as FabricType)}
                className="bg-[#FCF9F4] border border-[#C59B5F]/40 px-3 py-2.5"
              >
                <option>Pure Cotton</option>
                <option>Modal Rayon</option>
                <option>Georgette</option>
                <option>Chanderi Silk</option>
                <option>Silk Blend</option>
                <option>Muslin</option>
              </select>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="Color"
                className="bg-[#FCF9F4] border border-[#C59B5F]/40 px-3 py-2.5"
              />
              <input
                type="number"
                value={stockPacks}
                onChange={(e) => setStockPacks(Number(e.target.value))}
                placeholder="Initial Stock Sets"
                className="bg-[#FCF9F4] border border-[#C59B5F]/40 px-3 py-2.5"
              />
              <input
                type="number"
                value={basePrice}
                onChange={(e) => setBasePrice(Number(e.target.value))}
                placeholder="Base Wholesale ₹"
                className="bg-[#FCF9F4] border border-[#C59B5F]/40 px-3 py-2.5"
              />
              <input
                type="number"
                value={mrp}
                onChange={(e) => setMrp(Number(e.target.value))}
                placeholder="MRP ₹"
                className="bg-[#FCF9F4] border border-[#C59B5F]/40 px-3 py-2.5"
              />
            </div>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Primary Image URL"
              className="w-full bg-[#FCF9F4] border border-[#C59B5F]/40 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="Optional Drape Video URL"
              className="w-full bg-[#FCF9F4] border border-[#C59B5F]/40 px-3 py-2 text-xs"
            />
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 border border-[#C59B5F]/40 text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.18em] cursor-pointer"
              >
                Generate SKU & Save
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Barcode / QR Label Modal */}
      {barcodeProduct && (
        <div
          onClick={() => setBarcodeProduct(null)}
          className="fixed inset-0 z-50 bg-[#1A0B0E]/65 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-white p-6 border border-[#C59B5F] text-center space-y-3"
          >
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#8E6D3F]">
              VIPS INDIA · WAREHOUSE TAG
            </p>
            <p className="font-serif text-xl font-bold">{barcodeProduct.name}</p>
            <p className="text-xs font-mono">
              {barcodeProduct.sku} · {barcodeProduct.packLabel}
            </p>
            {/* Visual Barcode Bars */}
            <div className="mx-auto w-56 h-16 flex items-stretch justify-center gap-[2px] py-2 border-y border-gray-300">
              {Array.from({ length: 34 }).map((_, i) => (
                <span
                  key={i}
                  className="bg-black inline-block"
                  style={{ width: i % 3 === 0 ? '3px' : '1.5px' }}
                />
              ))}
            </div>
            <p className="text-xs font-semibold">
              MRP {formatINR(barcodeProduct.mrp)} · {barcodeProduct.fabric}
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full py-2.5 bg-[#4A0E1B] text-[#F9F5EF] text-xs uppercase tracking-[0.2em] cursor-pointer"
            >
              Print Tag Label
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
