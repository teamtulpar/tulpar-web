'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';

const SINIF_OPTIONS = ['Hazırlık', '1', '2', '3', '4', 'Diğer'];

const ALANLAR_OPTIONS = [
  'Yazılım',
  'Yapay Zeka / Görüntü İşleme',
  'Elektronik',
  'Gömülü Sistemler',
  'Mekanik / CAD Tasarım',
  'Kontrol ve Otomasyon',
  'Tasarım / Sosyal Medya',
  'Teknik Raporlama',
  'Organizasyon / Sponsorluk',
  'Henüz bilmiyorum, keşfetmek istiyorum',
  'Diğer',
];

const AKTIF_GOREV_OPTIONS = [
  { id: 'yes', label: 'Evet' },
  { id: 'after_meeting', label: 'Ekipleri tanıdıktan sonra karar vermek istiyorum' },
  { id: 'updates_only', label: 'Şimdilik sadece etkinliklerden haberdar olmak istiyorum' },
];

interface FormData {
  adSoyad: string;
  bolum: string;
  sinif: string;
  telefon: string;
  eposta: string;
  alanlar: string[];
  digerAlan: string;
  deneyim: string;
  teknolojiler: string;
  aktifGorev: string;
  eklemekIstedikleriniz: string;
}

const INITIAL_FORM: FormData = {
  adSoyad: '',
  bolum: '',
  sinif: '',
  telefon: '',
  eposta: '',
  alanlar: [],
  digerAlan: '',
  deneyim: '',
  teknolojiler: '',
  aktifGorev: '',
  eklemekIstedikleriniz: '',
};

export default function ApplicationForm() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const toggleAlan = (alan: string) => {
    setFormData((prev) => {
      const exists = prev.alanlar.includes(alan);
      if (exists) {
        return {
          ...prev,
          alanlar: prev.alanlar.filter((a) => a !== alan),
          digerAlan: alan === 'Diğer' ? '' : prev.digerAlan,
        };
      } else {
        return {
          ...prev,
          alanlar: [...prev.alanlar, alan],
        };
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Validation
    if (!formData.adSoyad.trim()) {
      setErrorMessage('Lütfen Ad Soyad alanını doldurunuz.');
      return;
    }
    if (!formData.bolum.trim()) {
      setErrorMessage('Lütfen Bölümünüzü belirtiniz.');
      return;
    }
    if (!formData.sinif) {
      setErrorMessage('Lütfen Kaçıncı Sınıfta olduğunuzu seçiniz.');
      return;
    }
    if (!formData.telefon.trim()) {
      setErrorMessage('Lütfen Telefon numaranızı giriniz.');
      return;
    }
    if (!formData.eposta.trim()) {
      setErrorMessage('Lütfen E-posta adresinizi giriniz.');
      return;
    }
    if (formData.alanlar.length === 0) {
      setErrorMessage('Lütfen ilgilendiğiniz en az bir alanı seçiniz.');
      return;
    }
    if (formData.alanlar.includes('Diğer') && !formData.digerAlan.trim()) {
      setErrorMessage('Lütfen "Diğer" seçeneği için ilgilendiğiniz alanı yazınız.');
      return;
    }
    if (!formData.aktifGorev) {
      setErrorMessage('Lütfen takımda aktif görev alma durumunuzu seçiniz.');
      return;
    }

    setStatus('loading');

    try {
      const res = await fetch('/api/katil', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
      } else {
        const errorData = await res.json().catch(() => ({}));
        setErrorMessage(errorData.error || 'Başvuru gönderilirken bir hata oluştu. Lütfen tekrar deneyiniz.');
        setStatus('error');
      }
    } catch {
      setErrorMessage('Sunucuya ulaşılamadı. Lütfen internet bağlantınızı kontrol edip tekrar deneyiniz.');
      setStatus('error');
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setStatus('idle');
    setErrorMessage('');
  };

  if (status === 'success') {
    return (
      <div className="border-y border-border py-10">
        <CheckCircle2 className="mb-5 size-8 text-primary" aria-hidden="true" />
        <h1 className="section-title">Başvurun alındı</h1>
        <p className="mt-4 text-muted-foreground">Başvurunu değerlendirdikten sonra {formData.eposta} adresinden sana ulaşacağız.</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href="/#projeler" className="button-primary">Projeleri incele <ArrowRight size={17} aria-hidden="true" /></a>
          <button type="button" onClick={handleReset} className="editorial-link">Yeni başvuru yap</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <h1 className="section-title mt-6">2027 başvurusu</h1>
      <p className="mt-4 text-muted-foreground">TULPAR TEKNOFEST aday formu. Deneyim şartı yok.</p>

      <form onSubmit={handleSubmit} className="application-form mt-9">
        <fieldset className="application-section">
          <legend>Kişisel bilgiler</legend>
          <div className="grid gap-x-7 gap-y-4 sm:grid-cols-2">
            <label className="application-field sm:col-span-2">
              Ad soyad <span aria-hidden="true">*</span>
              <input type="text" autoComplete="name" required value={formData.adSoyad} onChange={(e) => setFormData({ ...formData, adSoyad: e.target.value })} />
            </label>
            <label className="application-field">
              Bölüm <span aria-hidden="true">*</span>
              <input type="text" required value={formData.bolum} onChange={(e) => setFormData({ ...formData, bolum: e.target.value })} />
            </label>
            <label className="application-field">
              Sınıf <span aria-hidden="true">*</span>
              <select required value={formData.sinif} onChange={(e) => setFormData({ ...formData, sinif: e.target.value })}>
                <option value="">Sınıfını seç</option>
                {SINIF_OPTIONS.map((sinif) => <option key={sinif} value={sinif}>{sinif}</option>)}
              </select>
            </label>
            <label className="application-field">
              Telefon <span aria-hidden="true">*</span>
              <input type="tel" autoComplete="tel" required value={formData.telefon} onChange={(e) => setFormData({ ...formData, telefon: e.target.value })} />
            </label>
            <label className="application-field">
              E-posta <span aria-hidden="true">*</span>
              <input type="email" autoComplete="email" required value={formData.eposta} onChange={(e) => setFormData({ ...formData, eposta: e.target.value })} />
            </label>
          </div>
        </fieldset>

        <fieldset className="application-section">
          <legend>İlgi alanları ve deneyim</legend>
          <fieldset aria-describedby="ilgi-aciklama">
            <legend className="text-sm font-semibold">Çalışmak istediğin alanlar <span aria-hidden="true">*</span></legend>
            <p id="ilgi-aciklama" className="mt-1 text-sm text-muted-foreground">Birden fazla alan seçebilirsin.</p>
            <div className="mt-3 grid sm:grid-cols-2 sm:gap-x-7">
              {ALANLAR_OPTIONS.map((alan) => (
                <label key={alan} className="application-choice">
                  <input type="checkbox" checked={formData.alanlar.includes(alan)} onChange={() => toggleAlan(alan)} />
                  {alan}
                </label>
              ))}
            </div>
          </fieldset>
          {formData.alanlar.includes('Diğer') && (
            <label className="application-field mt-4">
              Diğer çalışma alanı <span aria-hidden="true">*</span>
              <input type="text" required value={formData.digerAlan} onChange={(e) => setFormData({ ...formData, digerAlan: e.target.value })} />
            </label>
          )}
          <label className="application-field mt-5">
            Deneyimin <small>İsteğe bağlı</small>
            <textarea rows={3} value={formData.deneyim} onChange={(e) => setFormData({ ...formData, deneyim: e.target.value })} />
          </label>
          <label className="application-field mt-4">
            Kullandığın araçlar ve teknolojiler <small>İsteğe bağlı</small>
            <input type="text" placeholder="Python, SolidWorks, Arduino…" value={formData.teknolojiler} onChange={(e) => setFormData({ ...formData, teknolojiler: e.target.value })} />
          </label>
        </fieldset>

        <fieldset className="application-section">
          <legend>Katılım ve ek notlar</legend>
          <fieldset>
            <legend className="text-sm font-semibold">Takımda aktif görev almak ister misin? <span aria-hidden="true">*</span></legend>
            <div className="mt-3">
              {AKTIF_GOREV_OPTIONS.map((item) => (
                <label key={item.id} className="application-choice">
                  <input type="radio" name="aktif-gorev" required value={item.label} checked={formData.aktifGorev === item.label} onChange={() => setFormData({ ...formData, aktifGorev: item.label })} />
                  {item.label}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="application-field mt-5">
            Eklemek istediğin bir şey var mı? <small>İsteğe bağlı</small>
            <textarea rows={3} value={formData.eklemekIstedikleriniz} onChange={(e) => setFormData({ ...formData, eklemekIstedikleriniz: e.target.value })} />
          </label>
        </fieldset>

        {errorMessage && <p role="alert" className="border-y border-red-700/25 py-3 text-sm font-medium text-red-800">{errorMessage}</p>}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
          <p className="max-w-sm text-sm text-muted-foreground">Bilgilerin başvurunu değerlendirmek ve seninle iletişim kurmak için kullanılır.</p>
          <button type="submit" disabled={status === 'loading'} className="button-primary disabled:opacity-60">
            {status === 'loading' ? 'Gönderiliyor…' : 'Başvuruyu gönder'}
            {status === 'loading' ? <Loader2 size={17} className="motion-safe:animate-spin" aria-hidden="true" /> : <ArrowRight size={17} aria-hidden="true" />}
          </button>
        </div>
      </form>
    </>
  );
}
