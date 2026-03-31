"use client";

export interface HoursEntry {
  label: string;
  hours: string;
}

export interface AddressData {
  lat: number;
  lng: number;
  address: string;
  name: string;
  phone?: string;
  email?: string;
  transport?: string;
  hours: {
    mar_sam: HoursEntry;
    dim: HoursEntry;
    lun: HoursEntry;
  };
}

export default function MapSection({ data }: { data: AddressData }) {
  return (
    <section className="py-16 bg-paper">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-sm uppercase tracking-widest opacity-60">Accès</p>
          <h2 className="font-heading text-h2 mb-4 text-primary mt-2">Nous trouver</h2>
          <p className="text-lg mb-2">{data.address}</p>
          {data.transport ? <p className="text-sm opacity-70 mb-4">{data.transport}</p> : null}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            <div className="rounded-2xl bg-white/70 border border-primary/10 p-5 shadow-soft">
              <p className="font-semibold text-primary">Horaires</p>
              <div className="space-y-2 text-sm opacity-85 mt-3">
                <p>
                  <strong>{data.hours.mar_sam.label} :</strong> {data.hours.mar_sam.hours}
                </p>
                <p>
                  <strong>{data.hours.dim.label} :</strong> {data.hours.dim.hours}
                </p>
                <p>
                  <strong>{data.hours.lun.label} :</strong> {data.hours.lun.hours}
                </p>
              </div>
            </div>
            <div className="rounded-2xl bg-white/70 border border-primary/10 p-5 shadow-soft">
              <p className="font-semibold text-primary">Contact</p>
              <div className="space-y-2 text-sm opacity-85 mt-3">
                {data.phone ? (
                  <p>
                    <strong>Tél :</strong>{" "}
                    <a className="underline decoration-primary/30 hover:decoration-primary" href={`tel:${data.phone}`}>
                      {data.phone}
                    </a>
                  </p>
                ) : null}
                {data.email ? (
                  <p>
                    <strong>Email :</strong>{" "}
                    <a className="underline decoration-primary/30 hover:decoration-primary" href={`mailto:${data.email}`}>
                      {data.email}
                    </a>
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden h-80 shadow-lg border border-primary/10">
          <iframe
            src={`https://maps.google.com/maps?q=${data.lat},${data.lng}&z=15&output=embed`}
            width="100%"
            height="100%"
            loading="lazy"
            title={`Localisation — ${data.name}`}
            className="border-0"
          />
        </div>
      </div>
    </section>
  );
}

