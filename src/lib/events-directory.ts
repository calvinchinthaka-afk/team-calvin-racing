// Shared by the events directory and the "list your event" page.
export const eventTypes = ['Car meet', 'Coffee and cars', 'Modified and JDM', 'Classic', 'Supercar', 'Club meet', 'Track and drift', 'Show or festival', 'Autojumble'] as const;

/** Region -> the places people look for. Keep the region names in step with supabase/events.sql. */
export const places: Record<string, string[]> = {
  London: ['Central London', 'North London', 'East London', 'South London', 'West London', 'Barnet', 'Bromley', 'Croydon', 'Ealing', 'Enfield', 'Greenwich', 'Harrow', 'Hounslow', 'Kingston upon Thames', 'Richmond', 'Romford', 'Uxbridge', 'Wembley'],
  'South East': ['Ascot', 'Basingstoke', 'Brands Hatch', 'Brighton', 'Canterbury', 'Chichester', 'Crawley', 'Goodwood', 'Guildford', 'Maidstone', 'Milton Keynes', 'Oxford', 'Portsmouth', 'Reading', 'Southampton', 'Tunbridge Wells', 'Weybridge'],
  'East of England': ['Basildon', 'Battlesbridge', 'Bedford', 'Cambridge', 'Chelmsford', 'Colchester', 'Ipswich', 'Luton', 'Norwich', 'Peterborough', 'Southend-on-Sea', 'Stevenage', 'Watford'],
  'South West': ['Bath', 'Bournemouth', 'Bristol', 'Cheltenham', 'Exeter', 'Gloucester', 'Plymouth', 'Swindon', 'Taunton', 'Truro'],
  'East Midlands': ['Derby', 'Leicester', 'Lincoln', 'Loughborough', 'Mansfield', 'Northampton', 'Nottingham', 'Silverstone'],
  'West Midlands': ['Birmingham', 'Coventry', 'Hereford', 'Shrewsbury', 'Stoke-on-Trent', 'Stratford-upon-Avon', 'Telford', 'Wolverhampton', 'Worcester'],
  'North West': ['Blackpool', 'Bolton', 'Carlisle', 'Chester', 'Lancaster', 'Liverpool', 'Manchester', 'Preston', 'Warrington'],
  Yorkshire: ['Bradford', 'Doncaster', 'Harrogate', 'Huddersfield', 'Hull', 'Leeds', 'Sheffield', 'York'],
  'North East': ['Darlington', 'Durham', 'Middlesbrough', 'Newcastle', 'Sunderland'],
  Scotland: ['Aberdeen', 'Dundee', 'Edinburgh', 'Glasgow', 'Inverness', 'Perth', 'Stirling'],
  Wales: ['Bangor', 'Cardiff', 'Newport', 'Swansea', 'Wrexham'],
  'Northern Ireland': ['Belfast', 'Derry/Londonderry', 'Lisburn', 'Newry'],
};
export const regions = Object.keys(places);

export interface Listing {
  id: string;
  title: string;
  type: string;
  starts: string; // YYYY-MM-DD
  ends?: string | null;
  region: string;
  place: string;
  venue: string;
  host?: string | null;
  free_entry: boolean;
  link?: string | null;
  summary: string;
  status?: 'pending' | 'approved' | 'rejected';
}

const utc = (d: string, o: Intl.DateTimeFormatOptions) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });
export const monthOf = (l: Listing) => utc(l.starts, { month: 'long', year: 'numeric' });
/** "19–21 Mar", "30 Apr – 2 May" or "Sun 9 May" */
export const when = (l: Listing) => {
  if (!l.ends || l.ends === l.starts) return utc(l.starts, { weekday: 'short', day: 'numeric', month: 'short' });
  const same = l.starts.slice(0, 7) === l.ends.slice(0, 7);
  return same
    ? `${utc(l.starts, { day: 'numeric' })}–${utc(l.ends, { day: 'numeric', month: 'short' })}`
    : `${utc(l.starts, { day: 'numeric', month: 'short' })} – ${utc(l.ends, { day: 'numeric', month: 'short' })}`;
};
export const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' });
export const upcoming = (ls: Listing[]) => ls.filter((l) => (l.ends || l.starts) >= today()).sort((a, b) => a.starts.localeCompare(b.starts) || a.title.localeCompare(b.title));
