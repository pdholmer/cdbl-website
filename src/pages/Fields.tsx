import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ExternalMark from "@/components/brand/ExternalMark";
import PageHero from "@/components/brand/PageHero";
import { useVenues } from "@/hooks/useVenues";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const FIELD_STATUS_URL = "https://leagues.bluesombrero.com/Default.aspx?tabid=2224586";
const STATUS_LABELS: Record<string, string> = { open: "Open", closed: "Closed", maintenance: "Maintenance" };

export default function Fields() {
  const { data: venues = [], isLoading } = useVenues({ status: "active" });

  const { data: allFields = [] } = useQuery({
    queryKey: ["all-venue-fields"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("venue_fields")
        .select("*, venues!inner(name, status)")
        .eq("venues.status", "active")
        .order("field_number", { ascending: true });
      if (error) throw error;
      return data;
    },
  });

  const getFieldsByVenue = (venueId: string) => allFields.filter((field) => field.venue_id === venueId);
  const hasClosedFields = allFields.some((field) => field.status !== "open");

  return (
    <div className="on-ink min-h-screen">
      <Header />
      <main className="v1">
        <PageHero heading="Fields & Facilities">
          <p className="v1-dek">Find directions to all CDBL baseball fields and check current field conditions.</p>
          <a href={FIELD_STATUS_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
            Check Field Status <ExternalMark />
          </a>
        </PageHero>

        {hasClosedFields && (
          <section aria-label="Field Status Alert" className="pb-6">
            <div className="v1-wrap">
              <div className="v1-tile" role="status">
                <h2 className="v1-display v1-d4">Field Status Alert</h2>
                <p className="mt-1">Some fields are currently closed or under maintenance. Check individual field status below.</p>
              </div>
            </div>
          </section>
        )}

        <div className="on-paper bg-muted">
          {isLoading && (
            <div className="v1-wrap py-10 text-muted-foreground">Loading facility information...</div>
          )}

          {venues.map((venue, index) => {
            const venueFields = getFieldsByVenue(venue.id);
            const place = `${venue.address}, ${venue.city}, ${venue.state} ${venue.zip_code}`;
            const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

            return (
              <section key={venue.id} className={`py-8 lg:py-12 ${index > 0 ? "border-t border-border" : ""}`} aria-labelledby={`venue-${venue.id}`}>
                <div className="v1-wrap">
                  <h2 id={`venue-${venue.id}`} className="v1-display v1-d3">{venue.name}</h2>

                  <div className="mt-5 grid gap-5 lg:grid-cols-2 lg:gap-8">
                    <div className="aspect-[16/10] overflow-hidden rounded-[10px] bg-card" style={{ boxShadow: "var(--v1-shadow-card)" }}>
                      <iframe
                        src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(place)}`}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={`${venue.name} Location`}
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="font-semibold">{venue.name}</p>
                      <p className="text-muted-foreground">{venue.address}</p>
                      <p className="text-muted-foreground">
                        {venue.city}, {venue.state} {venue.zip_code}
                      </p>

                      {(venue.has_lights || venue.has_restrooms || venue.has_concessions) && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {venue.has_lights && <span className="v1-chip" data-status="plain">Lights</span>}
                          {venue.has_restrooms && <span className="v1-chip" data-status="plain">Restrooms</span>}
                          {venue.has_concessions && <span className="v1-chip" data-status="plain">Concessions</span>}
                        </div>
                      )}

                      <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4">
                        Get Directions <ExternalMark />
                      </a>

                      {venueFields.length > 0 && (
                        <div className="mt-6">
                          <h3 className="v1-label text-muted-foreground">Fields</h3>
                          <ul className="mt-2 overflow-hidden rounded-[10px] bg-card" style={{ boxShadow: "var(--v1-shadow-card)" }}>
                            {venueFields.map((field, i) => (
                              <li key={field.id} className={`flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3 ${i > 0 ? "border-t border-border" : ""}`}>
                                <span className="font-semibold">{field.field_name || `Field ${field.field_number}`}</span>
                                {field.divisions && field.divisions.length > 0 && (
                                  <span className="v1-small text-muted-foreground">{field.divisions.join(" / ")}</span>
                                )}
                                <span className="ml-auto flex items-center gap-2">
                                  {field.notes && field.status !== "open" && <span className="v1-small">{field.notes}</span>}
                                  <span className="v1-chip" data-status={STATUS_LABELS[field.status] ? field.status : "open"}>
                                    {STATUS_LABELS[field.status] ?? STATUS_LABELS.open}
                                  </span>
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <section aria-label="Visitor and coach information" className="py-10 lg:py-16">
          <div className="v1-wrap grid gap-2.5 lg:grid-cols-2 lg:gap-6">
            <div className="v1-tile">
              <h2 className="v1-display v1-d4">Visitor Information</h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5">
                <li>Arrive 30 minutes before game time for parking and warmups</li>
                <li><strong>No pets at Plato Fields</strong> (per facility rules)</li>
                <li>Pets allowed at Stonecrest and Burlington Central — must be leashed at all times</li>
                <li><strong>No pets at any facility during tournaments</strong>, regardless of location</li>
                <li><strong>No tents, canopies, or similar structures in parking areas</strong> — these must be set up in designated spectator areas only and may not block vehicle or pedestrian traffic</li>
                <li><strong>Personal grills and open flames prohibited</strong> on all CDBL facility grounds</li>
                <li>Only CDBL-approved concessions may use commercial cooking equipment in designated areas</li>
                <li>No glass containers permitted on field grounds</li>
                <li>Follow all posted speed limits within field complexes</li>
                <li>Designated areas for team warmups - check with coaches</li>
              </ul>
            </div>

            <div className="v1-tile">
              <h2 className="v1-display v1-d4">For Coaches</h2>
              <p className="mt-4 font-semibold !text-white">Field Maintenance Issues</p>
              <p className="mt-1">Contact the grounds committee through your division coordinator</p>
              <p className="mt-1">Include: Field location, issue description, date/time, your name</p>
              <p className="mt-5 font-semibold !text-white">Weather-Related Cancellations</p>
              <p className="mt-1">Check field status updates 2 hours before game time</p>
              <a href={FIELD_STATUS_URL} target="_blank" rel="noopener noreferrer" className="btn-outline mt-4 !whitespace-normal py-2 text-center">
                View Field Status on Sports Connect <ExternalMark />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
