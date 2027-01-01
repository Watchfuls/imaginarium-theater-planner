import release from './data/season30-release.json' with {type:'json'};
import januaryRelease from './data/season31-release.json' with {type:'json'};
type SeasonDates = {startsAt:string;endsAt:string};

export function seasonStatus(season:SeasonDates,now=Date.now()):'Current'|'Upcoming'|'Past' {
  const januaryStart='2027-01-01T04:00:00.000Z';
  if(now>=Date.parse(januaryRelease.availableFrom)&&now<Date.parse(januaryStart)){
    if(season.startsAt===januaryStart)return 'Current';
    if(Date.parse(season.startsAt)<Date.parse(januaryStart)&&Date.parse(season.endsAt)>=Date.parse(januaryRelease.availableFrom))return 'Past';
  }
  // Publish the prepared December season early without changing its game dates.
  if(now>=Date.parse(release.availableFrom)&&now<Date.parse(release.season.startsAt)){
    if(season.startsAt===release.season.startsAt)return 'Current';
    if(Date.parse(season.startsAt)<Date.parse(release.season.startsAt)&&Date.parse(season.endsAt)>=Date.parse(release.availableFrom))return 'Past';
  }
  if(now<Date.parse(season.startsAt))return 'Upcoming';
  // The bundled end timestamps include the final second of the season.
  return now<Date.parse(season.endsAt)+1000?'Current':'Past';
}

export function currentSeason<T extends SeasonDates>(seasons:T[],now=Date.now()):T|null {
  return seasons.find(season=>seasonStatus(season,now)==='Current')??null;
}
