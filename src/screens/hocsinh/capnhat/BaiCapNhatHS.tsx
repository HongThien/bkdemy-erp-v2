// ============================================================================
// BaiCapNhatHS — bài viết giới thiệu cập nhật (Thùy 19/12): ảnh bìa, rồi từng tính năng một đoạn chữ + ảnh chụp. Tầng CUỐI để đọc ⇒ khung màn đọc ManDocHS (STYLE-HS §2).
// Nội dung ở noiDungCapNhat.ts. Tự mở một lần khi vào app + xem lại ở Trò chơi / Thư viện: HocSinhApp lo. Component chỉ VẼ.
// `onDong(daHet)`: daHet = em đã kéo tới cuối bài (ghi 'xem'), chưa tới thì ghi 'bo_qua'. Trang soi: hs.html?xem=cap_nhat (&gd=<skin>).
// ============================================================================
import { useEffect, useRef } from 'react'
import { ChipDocHS, ManDocHS, NutHS, useMonHS } from '../skin/KhungHS'
import { mauDocMon } from '../skin/registry'
import type { AnhCapNhat, BaiCapNhat } from './noiDungCapNhat'

function Anh({ a, ngay }: { a: AnhCapNhat; ngay?: boolean }) {
  return (
    <figure className="flex flex-col gap-1.5">
      <img src={a.src} alt={a.mo} width={a.rong} height={a.cao} loading={ngay ? 'eager' : 'lazy'} decoding="async" draggable={false}
        className="h-auto w-full rounded-[16px]" style={{ background: 'var(--sk-doc-vd)', boxShadow: '0 0 0 1px var(--sk-doc-line)' }} />
      {a.chu && <figcaption className="text-center text-[14px] leading-snug" style={{ color: 'var(--sk-doc-muted)' }}>{a.chu}</figcaption>}
    </figure>
  )
}

export default function BaiCapNhatHS({ bai, onDong }: { bai: BaiCapNhat; onDong: (daHet: boolean) => void }) {
  const mon = useMonHS()
  const cuoi = useRef<HTMLDivElement>(null), daHet = useRef(false)
  useEffect(() => {
    window.scrollTo(0, 0)
    if (!cuoi.current || typeof IntersectionObserver === 'undefined') return
    const m = new IntersectionObserver((ds) => { if (ds.some((d) => d.isIntersecting)) daHet.current = true })
    m.observe(cuoi.current)
    return () => m.disconnect()
  }, [bai.id])
  return (
    <ManDocHS onBack={() => onDong(daHet.current)} duong="Có gì mới trong app" mau={mauDocMon(mon)}>
      <article className="flex flex-col gap-9 pb-2">
        <header className="flex flex-col gap-3.5">
          <Anh a={bai.bia} ngay />
          <div className="flex"><ChipDocHS dac>{bai.nhan}</ChipDocHS></div>
          <h1 className="-mt-1 text-[30px] font-extrabold leading-[1.2] [text-wrap:balance] md:text-[38px]">{bai.tieuDe}</h1>
          <p className="text-[17.5px] leading-[1.65]">{bai.moDau}</p>
        </header>
        {bai.muc.map((m) => {
          const [dau, ...con] = m.anh ?? []
          return (
            <section key={m.tieuDe} className="flex flex-col gap-3">
              <h2 className="text-[22px] font-extrabold leading-tight [text-wrap:balance] md:text-[25px]">{m.tieuDe}</h2>
              {m.doan.map((d) => <p key={d} className="text-[17px] leading-[1.65]">{d}</p>)}
              {dau && <Anh a={dau} />}
              {con.length > 0 && <div className="grid grid-cols-2 gap-3">{con.map((a) => <Anh key={a.src} a={a} />)}</div>}
            </section>
          )
        })}
        <div ref={cuoi}><NutHS onClick={() => onDong(true)} className="w-full">Em xem xong rồi</NutHS></div>
      </article>
    </ManDocHS>
  )
}
